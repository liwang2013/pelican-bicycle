// Builds the animated README banners from the rider and scenery in index.html.
//
//   node scripts/banner.mjs
//
// GitHub shows README images without running scripts, so the pedalling is baked into SVG animation.
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const page = await readFile(new URL('index.html', root), 'utf8');
const pick = re => { const m = page.match(re); if (!m) throw new Error(`index.html no longer matches ${re}`); return m[1]; };

const leg = new Function(`${pick(/(const BB = [\s\S]*?\n}\n)/)} return leg;`)();
const total = pick(/data-i="h1b">(\d+)/);
const W = 1200, H = 440, SCALE = .94, WHEEL = 1.1, CRANK_TURN = WHEEL * 2.2, STEPS = 24;
const pace = 2 * Math.PI * 59 * SCALE / WHEEL; // road speed that matches the wheels, px per second

let rider = pick(/<!-- rider:start[^\n]*-->([\s\S]*?)<!-- rider:end -->/);
for (const [side, hip, turn] of [['Near', 188, 0], ['Far', 196, Math.PI]]) {
  const f = Array.from({ length: STEPS + 1 }, (_, i) => leg(hip, 165, turn + i / STEPS * 2 * Math.PI));
  const loop = `dur="${CRANK_TURN}s" repeatCount="indefinite"`;
  const add = (id, anim) => { rider = rider.replace(new RegExp(`(<path id="${id}"[^>]*?)/>`), (_, tag) => `${tag}>${anim}</path>`); };
  const d = key => `<animate attributeName="d" ${loop} values="${f.map(p => p[key]).join(';')}"/>`;
  add(`leg${side}O`, d('leg')); add(`leg${side}`, d('leg')); add(`crank${side}`, d('crank'));
  add(`foot${side}`, `<animateTransform attributeName="transform" type="translate" ${loop} values="${f.map(p => p.foot.slice(10, -1)).join(';')}"/>`);
}
rider = rider
  .replaceAll('<g class="w">', `<g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${WHEEL}s" repeatCount="indefinite"/>`)
  .replace('<g id="scarf">', '<g><animateTransform attributeName="transform" type="rotate" values="-5 226 70;5 226 70;-5 226 70" dur=".8s" repeatCount="indefinite"/>')
  .replaceAll('var(--c,#e5433a)', '#e5433a');

// A strip of landing-page scenery, repeated and scrolled by one tile.
function strip(name, width, y, speed) {
  const svg = decodeURIComponent(pick(new RegExp(`\\.${name}\\{[^}]*url\\("data:image/svg\\+xml,([^"]*)"\\)`)));
  const art = svg.replace(/^<svg[^>]*>|<\/svg>$/g, '');
  return `<g><animateTransform attributeName="transform" type="translate" from="0 0" to="${-width} 0" dur="${(width / pace / speed).toFixed(1)}s" repeatCount="indefinite"/>`
    + `<g transform="translate(0 ${y})">${art}</g><g transform="translate(${width} ${y})">${art}</g></g>`;
}

// The README links the whole image. Keep the gallery cue visible even in a static preview.
const galleryButton = (action, width) => `<g transform="translate(56 214)" fill="#12304a">
  <g stroke="#12304a" stroke-width="5">
    <rect y="7" width="${width}" height="82" rx="41"/>
    <rect width="${width}" height="82" rx="41" fill="#ffb42e"/>
  </g>
  <path d="M22 23Q30 13 44 13H${width - 44}" fill="none" stroke="#ffe19a" stroke-width="5" stroke-linecap="round"/>
  <path d="M33 27Q33 23 37 25L62 39Q66 41 62 44L37 58Q33 60 33 56Z"/>
  <text x="80" y="55" font-size="40" font-weight="800">${action}</text>
  <g transform="translate(${width - 20} 54)" stroke="#12304a" stroke-linejoin="round" stroke-linecap="round">
    <g>
      <animateTransform attributeName="transform" type="translate" values="11 12;0 0;11 12;11 12" keyTimes="0;.14;.24;1" dur="3s" repeatCount="indefinite"/>
      <path d="M0 0L12 49L23 36L37 55L47 48L33 30L50 26Z" fill="#fffdf6" stroke-width="5"/>
    </g>
    <path d="M-13 -6L-22 -10M-4 -14L-7 -24M8 -12L14 -21" fill="none" stroke-width="4">
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.12;.14;.19;.25;1" dur="3s" repeatCount="indefinite"/>
    </path>
  </g>
</g>`;

const banner = ({ label, a, b, size, action, width }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#6fcaf0"/><stop offset="1" stop-color="#d3f2fb"/></linearGradient><clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath></defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${strip('clouds', 1000, -24, .06)}
${strip('isle', 1600, 152, .1)}
<rect y="280" width="${W}" height="160" fill="#1a93bd"/><path d="M0 280H${W}" stroke="#0d7398" stroke-width="3"/>
${strip('boats', 1600, 226, .22)}
<rect y="336" width="${W}" height="104" fill="#f8dfa8"/><path d="M0 336H${W}" stroke="#fff" stroke-width="6"/>
${strip('props', 1600, 178, .62)}
<rect y="376" width="${W}" height="64" fill="#51667a"/><path d="M0 376H${W}" stroke="#12304a" stroke-width="4"/>
<path d="M0 426H${W + 160}" stroke="#ffe9a8" stroke-width="7" stroke-dasharray="84 76"><animateTransform attributeName="transform" type="translate" from="0 0" to="-160 0" dur="${(160 / pace).toFixed(3)}s" repeatCount="indefinite"/></path>
<g font-family="ui-rounded,'SF Pro Rounded','Arial Rounded MT Bold','Yuanti SC',Nunito,'Trebuchet MS','PingFang SC','Microsoft YaHei',sans-serif" fill="#12304a">
<g font-weight="900" font-size="${size}" letter-spacing="-1.500"><text x="56" y="104">${a}</text><text x="56" y="${104 + size * 1.06}">${b}</text></g>
${galleryButton(action, width)}
</g>
<g transform="translate(730 102) scale(${SCALE})"><ellipse cx="212" cy="328" rx="176" ry="7" fill="#12304a" opacity=".3"/>${rider}</g>
</g>
</svg>
`;

await writeFile(new URL('banner.svg', root), banner({ label: `One prompt, ${total} pelicans. Open gallery.`, a: 'One prompt.', b: `${total} pelicans.`, size: 80, action: 'Open gallery', width: 404 }));
await writeFile(new URL('banner.zh-CN.svg', root), banner({ label: `一句提示词，${total} 只鹈鹕。点击看动画。`, a: '一句提示词，', b: `${total} 只鹈鹕。`, size: 76, action: '点击看动画', width: 342 }));
console.log('banner.svg and banner.zh-CN.svg written');
