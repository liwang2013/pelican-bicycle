# Pelican Riding a Bicycle

**English** · [简体中文](README.zh-CN.md)

This visual **LLM benchmark** compares front-end code generation across OpenAI GPT, Anthropic Claude, Google Gemini, DeepSeek, and Meta Muse Spark. Each model gets the same prompt to create an interactive HTML animation of a pelican riding a bicycle.

Explore 25 single-file animations built with HTML, CSS, and JavaScript. Compare generation times and file sizes, then open the SVG, HTML5 Canvas, and CSS animations to see which ones keep the pelican’s feet on the pedals as the wheels spin.

[Time vs. size](#generation-time-vs-html-size) · [Compare models](#model-comparison) · [Run locally](#run-locally)

## Prompt

> Create a fun, interactive HTML animation of a pelican riding a bicycle. Add smooth cycling motion, spinning wheels, and a cheerful outdoor background. Make it colorful, playful, and visually appealing. Use pure HTML, CSS, and JavaScript in a single self-contained file.

## Gallery

Click a screenshot to play the animation in your browser. On GitHub, click the model name to view its HTML source.

[GPT](#gpt-openai) · [Claude](#claude-anthropic) · [Gemini](#gemini-google) · [DeepSeek](#deepseek) · [Muse](#muse-meta)

### GPT (OpenAI)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra.png" alt="GPT-6.3 Astra preview"></a><br>
      <a href="gpt-6.3-astra.html">GPT-6.3 Astra</a> (2026-12-11)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.2-astra.html"><img src="screenshots/gpt-6.2-astra.png" alt="GPT-6.2 Astra preview"></a><br>
      <a href="gpt-6.2-astra.html">GPT-6.2 Astra</a> (2026-11-17)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol.png" alt="GPT-6.2 Sol preview"></a><br>
      <a href="gpt-6.2-sol.html">GPT-6.2 Sol</a> (2026-11-17)
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.1-sol.html"><img src="screenshots/gpt-6.1-sol.png" alt="GPT-6.1 Sol preview"></a><br>
      <a href="gpt-6.1-sol.html">GPT-6.1 Sol</a> (2026-09-29)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.1-terra.html"><img src="screenshots/gpt-6.1-terra.png" alt="GPT-6.1 Terra preview"></a><br>
      <a href="gpt-6.1-terra.html">GPT-6.1 Terra</a> (2026-10-26)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-astra.html"><img src="screenshots/gpt-6-astra.png" alt="GPT-6 Astra preview"></a><br>
      <a href="gpt-6-astra.html">GPT-6 Astra</a> (2026-09-03)
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-sol.html"><img src="screenshots/gpt-6-sol.png" alt="GPT-6 Sol preview"></a><br>
      <a href="gpt-6-sol.html">GPT-6 Sol</a> (2026-09-22)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-luna.html"><img src="screenshots/gpt-6-luna.png" alt="GPT-6 Luna preview"></a><br>
      <a href="gpt-6-luna.html">GPT-6 Luna</a> (2026-09-22)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-sol.html"><img src="screenshots/gpt-5.6-sol.png" alt="GPT-5.6 Sol preview"></a><br>
      <a href="gpt-5.6-sol.html">GPT-5.6 Sol</a> (2026-07-09)
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-terra.html"><img src="screenshots/gpt-5.6-terra.png" alt="GPT-5.6 Terra preview"></a><br>
      <a href="gpt-5.6-terra.html">GPT-5.6 Terra</a> (2026-07-09)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-luna.html"><img src="screenshots/gpt-5.6-luna.png" alt="GPT-5.6 Luna preview"></a><br>
      <a href="gpt-5.6-luna.html">GPT-5.6 Luna</a> (2026-07-09)
    </td>
  </tr>
</table>

### Claude (Anthropic)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-opus-5.6-max.html"><img src="screenshots/claude-opus-5.6-max.png" alt="Claude Opus 5.6 (max) preview"></a><br>
      <a href="claude-opus-5.6-max.html">Claude Opus 5.6 (max)</a> (2026-12-21)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6.png" alt="Claude Sonnet 5.6 preview"></a><br>
      <a href="claude-sonnet-5.6.html">Claude Sonnet 5.6</a> (2026-12-21)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-opus-5.5.html"><img src="screenshots/claude-opus-5.5.png" alt="Claude Opus 5.5 preview"></a><br>
      <a href="claude-opus-5.5.html">Claude Opus 5.5</a> (2026-09-22)
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.5.html"><img src="screenshots/claude-sonnet-5.5.png" alt="Claude Sonnet 5.5 preview"></a><br>
      <a href="claude-sonnet-5.5.html">Claude Sonnet 5.5</a> (2026-09-28)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-haiku-5.5.html"><img src="screenshots/claude-haiku-5.5.png" alt="Claude Haiku 5.5 preview"></a><br>
      <a href="claude-haiku-5.5.html">Claude Haiku 5.5</a> (2026-10-07)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.html"><img src="screenshots/claude-sonnet-5.png" alt="Claude Sonnet 5 preview"></a><br>
      <a href="claude-sonnet-5.html">Claude Sonnet 5</a> (2026-06-30)
    </td>
  </tr>
</table>

### Gemini (Google)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-helium.html"><img src="screenshots/gemini-4-helium.png" alt="Gemini Helium preview"></a><br>
      <a href="gemini-4-helium.html">Gemini Helium</a> (2026-12-18)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon.png" alt="Gemini 4 Neon preview"></a><br>
      <a href="gemini-4-neon.html">Gemini 4 Neon</a> (2026-11-18)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-hydrogen.html"><img src="screenshots/gemini-4-hydrogen.png" alt="Gemini 4 Hydrogen preview"></a><br>
      <a href="gemini-4-hydrogen.html">Gemini 4 Hydrogen</a> (2026-11-12)
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-argon.html"><img src="screenshots/gemini-4-argon.png" alt="Gemini 4 Argon preview"></a><br>
      <a href="gemini-4-argon.html">Gemini 4 Argon</a> (2026-09-30)
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-3.8-flash.html"><img src="screenshots/gemini-3.8-flash.png" alt="Gemini 3.8 Flash preview"></a><br>
      <a href="gemini-3.8-flash.html">Gemini 3.8 Flash</a> (2026-09-02)
    </td>
  </tr>
</table>

### DeepSeek

<table>
  <tr>
    <td align="center">
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1017-search-off.html"><img width="280" src="screenshots/deepseek-v4.1-flash-1017-search-off.png" alt="DeepSeek V4.1 Flash 1017 (search off) preview"></a><br>
      <a href="deepseek-v4.1-flash-1017-search-off.html">DeepSeek V4.1 Flash · search off</a> (2026-10-17)
    </td>
    <td align="center">
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1017-search-on.html"><img width="280" src="screenshots/deepseek-v4.1-flash-1017-search-on.png" alt="DeepSeek V4.1 Flash 1017 (search on) preview"></a><br>
      <a href="deepseek-v4.1-flash-1017-search-on.html">DeepSeek V4.1 Flash · search on</a> (2026-10-17)
    </td>
  </tr>
</table>

### Muse (Meta)

<table>
  <tr>
    <td align="center">
      <a href="https://liwang2013.github.io/pelican-bicycle/muse-spark-1.3.html"><img width="280" src="screenshots/muse-spark-1.3.png" alt="Muse Spark 1.3 preview"></a><br>
      <a href="muse-spark-1.3.html">Muse Spark 1.3</a> (2026-09-02)
    </td>
  </tr>
</table>

## Generation time vs. HTML size

![Scatter plot of generation time in minutes and HTML size in KB for all 25 runs, grouped by model family, with a break in the horizontal axis between 12 and 45 minutes.](task-time-vs-size.svg)

GPT-6 Astra and GPT-6 Sol nearly overlap. Their runs finished two seconds apart and produced files that differ by 338 bytes. The horizontal axis breaks between 12 and 45 minutes so the Claude Opus 5.6 (max) outlier fits without compressing the other runs.

## Model comparison

Release dates link to official announcements. HTML size excludes screenshots (1 KB = 1,000 bytes).

| Model | Release date | Generation time | HTML size (KB) | Renderer |
| :--- | :--- | ---: | ---: | :--- |
| [GPT-6.3 Astra](gpt-6.3-astra.html) | [2026-12-11][models] | 7m 24s | 28.2 | Canvas |
| [GPT-6.2 Astra](gpt-6.2-astra.html) | [2026-11-17][models] | 3m 12s | 16.9 | Canvas |
| [GPT-6.2 Sol](gpt-6.2-sol.html) | [2026-11-17][models] | 4m 47s | 24.2 | Canvas |
| [GPT-6.1 Sol](gpt-6.1-sol.html) | [2026-09-29][sol61] | 5m 3s | 25.0 | SVG |
| [GPT-6.1 Terra](gpt-6.1-terra.html) | [2026-10-26][models] | 1m 42s | 12.9 | SVG |
| [GPT-6 Astra](gpt-6-astra.html) | [2026-09-03][astra] | 4m 9s | 24.0 | SVG |
| [GPT-6 Sol](gpt-6-sol.html) | [2026-09-22][sol-luna] | 4m 11s | 23.7 | SVG |
| [GPT-6 Luna](gpt-6-luna.html) | [2026-09-22][sol-luna] | 2m 9s | 15.2 | SVG |
| [GPT-5.6 Sol](gpt-5.6-sol.html) | [2026-07-09][api] | 4m 4s | 27.4 | SVG |
| [GPT-5.6 Terra](gpt-5.6-terra.html) | [2026-07-09][api] | 2m 12s | 11.1 | HTML/CSS |
| [GPT-5.6 Luna](gpt-5.6-luna.html) | [2026-07-09][api] | 3m 19s | 18.6 | SVG |
| [Claude Opus 5.6 (max)](claude-opus-5.6-max.html) | [2026-12-21][claude56] | 45m | 98.7 | Canvas |
| [Claude Sonnet 5.6](claude-sonnet-5.6.html) | [2026-12-21][claude56] | 49s | 11.2 | SVG |
| [Claude Opus 5.5](claude-opus-5.5.html) | [2026-09-22][opus55] | 11m 49s | 54.0 | SVG + Canvas |
| [Claude Sonnet 5.5](claude-sonnet-5.5.html) | [2026-09-28][sonnet55] | 5m 43s | 21.4 | SVG |
| [Claude Haiku 5.5](claude-haiku-5.5.html) | [2026-10-07][haiku55] | 4m 10s | 17.2 | SVG |
| [Claude Sonnet 5](claude-sonnet-5.html) | [2026-06-30][sonnet5] | 4m 5s | 14.9 | SVG |
| [Gemini Helium](gemini-4-helium.html) | [2026-12-18][helium] | 1m 41s | 75.3 | SVG |
| [Gemini 4 Neon](gemini-4-neon.html) | [2026-11-18][neon] | 2m 23s | 61.8 | Canvas |
| [Gemini 4 Hydrogen](gemini-4-hydrogen.html) | [2026-11-12][hydrogen] | 2m 14s | 74.8 | SVG |
| [Gemini 4 Argon](gemini-4-argon.html) | [2026-09-30][argon] | 2m 58s | 43.2 | SVG |
| [Gemini 3.8 Flash](gemini-3.8-flash.html) | [2026-09-02][flash38] | 2m 21s | 56.4 | SVG |
| [DeepSeek V4.1 Flash 1017 (search off)](deepseek-v4.1-flash-1017-search-off.html) | [2026-10-17][flash] | 3m 19s | 30.5 | Canvas |
| [DeepSeek V4.1 Flash 1017 (search on)](deepseek-v4.1-flash-1017-search-on.html) | [2026-10-17][flash] | 2m 40s | 31.1 | Canvas |
| [Muse Spark 1.3](muse-spark-1.3.html) | [2026-09-02][muse] | 4m 13s | 36.7 | SVG |

<!-- Excluded run, retained for reference because the HTML was removed
GPT-5.6, 2026-07-09, 1m 28s, 25.3 KB, HTML/CSS
-->

## Run locally

Download or clone this repository and open any `.html` file in a browser. No build step or local server is needed. Try the controls on each page to see how the ride changes.

The gallery shows the animations in Chrome at 960 × 860, about two seconds after loading, with network access disabled. Claude Sonnet 5.5 uses a fallback font when offline.

[models]: https://help.openai.com/en/articles/9624314-model-release-notes
[sol61]: https://openai.com/index/introducing-gpt-6-1-sol/
[astra]: https://openai.com/index/gpt-6-astra/
[sol-luna]: https://openai.com/index/introducing-gpt-6-sol-and-luna/
[api]: https://developers.openai.com/api/docs/changelog
[flash]: https://api-docs.deepseek.com/news/news261017/
[helium]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
[neon]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
[hydrogen]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-Hydrogen/
[argon]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/
[flash38]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/
[claude56]: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
[haiku55]: https://www.anthropic.com/claude-haiku-5-5
[opus55]: https://www.anthropic.com/claude-opus-5-5
[sonnet55]: https://www.anthropic.com/claude-sonnet-5-5
[sonnet5]: https://www.anthropic.com/news/claude-sonnet-5
[muse]: https://research.meta.ai/blog/introducing-muse-spark-1-3
