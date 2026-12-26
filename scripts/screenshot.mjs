// Re-creates the gallery screenshots in screenshots/. No npm packages needed.
//
//   node scripts/screenshot.mjs grok-bot     # one or more pages, by file name
//   node scripts/screenshot.mjs --all        # every model page
//   node scripts/screenshot.mjs --social     # the link-preview card
//
// Needs Node 22+ and a local Chrome. Set CHROME_PATH if it is not in the macOS default location.
import { spawn } from 'node:child_process';
import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Loads a page offline in a fresh Chrome, waits, and returns a PNG.
async function shoot(url, { width, height, wait }) {
  const profile = await mkdtemp(join(tmpdir(), 'pelican-'));
  const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', '--hide-scrollbars',
    '--no-first-run', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  try {
    const port = await new Promise((resolve, reject) => {
      let log = '';
      proc.on('error', reject);
      proc.on('exit', () => reject(new Error('Chrome exited early')));
      proc.stderr.on('data', d => { const m = (log += d).match(/127\.0\.0\.1:(\d+)/); if (m) resolve(m[1]); });
    });
    const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
    await new Promise(r => { ws.onopen = r; });
    let id = 0;
    const calls = new Map(), errors = [];
    let loaded;
    const load = new Promise(r => { loaded = r; });
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id) calls.get(m.id)(m);
      else if (m.method === 'Page.loadEventFired') loaded();
      else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      calls.set(++id, m => m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result));
      ws.send(JSON.stringify({ id, method, params }));
    });
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url });
    await load;
    await sleep(wait);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    ws.close();
    return { png: Buffer.from(data, 'base64'), errors };
  } finally {
    const gone = new Promise(r => proc.once('exit', r));
    if (proc.exitCode === null && proc.kill()) await gone;
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

const args = process.argv.slice(2);
if (!args.length) {
  console.log('Usage: node scripts/screenshot.mjs <page>... | --all | --social');
  process.exit(1);
}
const pages = args.includes('--all')
  ? (await readdir(root)).filter(f => f.endsWith('.html') && f !== 'index.html').map(f => f.slice(0, -5))
  : args.filter(a => !a.startsWith('--')).map(a => a.replace(/\.html$/, ''));

for (const page of pages) {
  const { png, errors } = await shoot(pathToFileURL(join(root, `${page}.html`)).href, { width: 960, height: 860, wait: 2000 });
  await writeFile(join(root, 'screenshots', `${page}.png`), png);
  console.log(page, errors.length ? `page errors: ${errors.join(' | ')}` : 'ok');
}

// The card is the landing page's own hero, without its navigation.
if (args.includes('--social')) {
  const { png } = await shoot(`${pathToFileURL(join(root, 'index.html')).href}?lang=en&card`, { width: 1200, height: 630, wait: 1500 });
  await writeFile(join(root, 'screenshots', 'social-preview.png'), png);
  console.log('social-preview ok');
}
