<a href="https://liwang2013.github.io/pelican-bicycle/?lang=zh"><img src="banner.zh-CN.svg" width="100%" alt="点击进入在线画廊，观看 27 个鹈鹕骑车动画" title="打开在线画廊"></a>

# 鹈鹕骑自行车

[English](README.md) · **简体中文**

一个看得见的**大模型评测**。GPT、Claude、Gemini、DeepSeek、Muse 和 Grok 拿到同一条提示词：用一个 HTML 文件，做一段鹈鹕骑自行车的动画。这里收录了全部 27 个作品，以及每个作品的生成用时和文件大小。

### [▶ 打开在线画廊，看它们骑起来](https://liwang2013.github.io/pelican-bicycle/?lang=zh)

在画廊里，鼠标停在作品上就能看到动画。你还可以让所有模型按生成用时赛一场，或者任选两个并排对比。

[提示词](#prompt) · [动画画廊](#gallery) · [用时与文件大小](#time-and-size) · [模型对比](#model-comparison) · [本地运行](#run-locally)

| 🐇 最快 | 🐢 最久 | 🪶 最小 | 🐘 最大 |
| :---: | :---: | :---: | :---: |
| **1 分 41 秒** | **45 分钟** | **11.1 KB** | **98.7 KB** |
| Gemini Helium | Claude Opus 5.6 (max) | GPT-5.6 Terra | Claude Opus 5.6 (max) |

<a name="prompt"></a>

## 提示词

以下是所有模型收到的英文原文。

> Create a fun, interactive HTML animation of a pelican riding a bicycle. Add smooth cycling motion, spinning wheels, and a cheerful outdoor background. Make it colorful, playful, and visually appealing. Use pure HTML, CSS, and JavaScript in a single self-contained file.

**中文译文**

> 请制作一段活泼有趣的交互式 HTML 动画，主角是一只骑自行车的鹈鹕。让骑行动作流畅自然，车轮随之转动，背景是一片明快的户外风景。画面要色彩丰富，充满童趣，吸引眼球。只使用原生 HTML、CSS 和 JavaScript，把所有内容放在一个可独立运行的文件里。

**看点：** 车轮转起来时，鹈鹕的脚能一直踩在踏板上吗？

<a name="gallery"></a>

## 动画画廊

点击截图即可在线体验动画。

[GPT](#gpt-openai) · [Claude](#claude-anthropic) · [Gemini](#gemini-google) · [DeepSeek](#deepseek) · [Muse](#muse-meta) · [Grok](#grok-xai)

### GPT (OpenAI)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra.png" alt="GPT-6.3 Astra 动画预览"></a><br>
      <b>GPT-6.3 Astra</b><br>
      7 分 24 秒 · 28.2 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.3-astra.html">▶ 播放</a> · <a href="gpt-6.3-astra.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.2-astra.html"><img src="screenshots/gpt-6.2-astra.png" alt="GPT-6.2 Astra 动画预览"></a><br>
      <b>GPT-6.2 Astra</b><br>
      3 分 12 秒 · 16.9 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.2-astra.html">▶ 播放</a> · <a href="gpt-6.2-astra.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol.png" alt="GPT-6.2 Sol 动画预览"></a><br>
      <b>GPT-6.2 Sol</b><br>
      4 分 47 秒 · 24.2 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.2-sol.html">▶ 播放</a> · <a href="gpt-6.2-sol.html">源码</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.1-sol.html"><img src="screenshots/gpt-6.1-sol.png" alt="GPT-6.1 Sol 动画预览"></a><br>
      <b>GPT-6.1 Sol</b><br>
      5 分 3 秒 · 25.0 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.1-sol.html">▶ 播放</a> · <a href="gpt-6.1-sol.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.1-terra.html"><img src="screenshots/gpt-6.1-terra.png" alt="GPT-6.1 Terra 动画预览"></a><br>
      <b>GPT-6.1 Terra</b><br>
      1 分 42 秒 · 12.9 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6.1-terra.html">▶ 播放</a> · <a href="gpt-6.1-terra.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-astra.html"><img src="screenshots/gpt-6-astra.png" alt="GPT-6 Astra 动画预览"></a><br>
      <b>GPT-6 Astra</b><br>
      4 分 9 秒 · 24.0 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-astra.html">▶ 播放</a> · <a href="gpt-6-astra.html">源码</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-sol.html"><img src="screenshots/gpt-6-sol.png" alt="GPT-6 Sol 动画预览"></a><br>
      <b>GPT-6 Sol</b><br>
      4 分 11 秒 · 23.7 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-sol.html">▶ 播放</a> · <a href="gpt-6-sol.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-luna.html"><img src="screenshots/gpt-6-luna.png" alt="GPT-6 Luna 动画预览"></a><br>
      <b>GPT-6 Luna</b><br>
      2 分 9 秒 · 15.2 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-6-luna.html">▶ 播放</a> · <a href="gpt-6-luna.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-sol.html"><img src="screenshots/gpt-5.6-sol.png" alt="GPT-5.6 Sol 动画预览"></a><br>
      <b>GPT-5.6 Sol</b><br>
      4 分 4 秒 · 27.4 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-sol.html">▶ 播放</a> · <a href="gpt-5.6-sol.html">源码</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-terra.html"><img src="screenshots/gpt-5.6-terra.png" alt="GPT-5.6 Terra 动画预览"></a><br>
      <b>GPT-5.6 Terra</b><br>
      2 分 12 秒 · 11.1 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-terra.html">▶ 播放</a> · <a href="gpt-5.6-terra.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-luna.html"><img src="screenshots/gpt-5.6-luna.png" alt="GPT-5.6 Luna 动画预览"></a><br>
      <b>GPT-5.6 Luna</b><br>
      3 分 19 秒 · 18.6 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gpt-5.6-luna.html">▶ 播放</a> · <a href="gpt-5.6-luna.html">源码</a>
    </td>
  </tr>
</table>

### Claude (Anthropic)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-opus-5.6-max.html"><img src="screenshots/claude-opus-5.6-max.png" alt="Claude Opus 5.6 (max) 动画预览"></a><br>
      <b>Claude Opus 5.6 (max)</b><br>
      45 分钟 · 98.7 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-opus-5.6-max.html">▶ 播放</a> · <a href="claude-opus-5.6-max.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6.png" alt="Claude Sonnet 5.6 动画预览"></a><br>
      <b>Claude Sonnet 5.6</b><br>
      4 分 6 秒 · 52.0 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.6.html">▶ 播放</a> · <a href="claude-sonnet-5.6.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-opus-5.5.html"><img src="screenshots/claude-opus-5.5.png" alt="Claude Opus 5.5 动画预览"></a><br>
      <b>Claude Opus 5.5</b><br>
      11 分 49 秒 · 54.0 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-opus-5.5.html">▶ 播放</a> · <a href="claude-opus-5.5.html">源码</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.5.html"><img src="screenshots/claude-sonnet-5.5.png" alt="Claude Sonnet 5.5 动画预览"></a><br>
      <b>Claude Sonnet 5.5</b><br>
      5 分 43 秒 · 21.4 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.5.html">▶ 播放</a> · <a href="claude-sonnet-5.5.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-haiku-5.5.html"><img src="screenshots/claude-haiku-5.5.png" alt="Claude Haiku 5.5 动画预览"></a><br>
      <b>Claude Haiku 5.5</b><br>
      4 分 10 秒 · 17.2 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-haiku-5.5.html">▶ 播放</a> · <a href="claude-haiku-5.5.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.html"><img src="screenshots/claude-sonnet-5.png" alt="Claude Sonnet 5 动画预览"></a><br>
      <b>Claude Sonnet 5</b><br>
      4 分 5 秒 · 14.9 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/claude-sonnet-5.html">▶ 播放</a> · <a href="claude-sonnet-5.html">源码</a>
    </td>
  </tr>
</table>

### Gemini (Google)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-helium.html"><img src="screenshots/gemini-4-helium.png" alt="Gemini Helium 动画预览"></a><br>
      <b>Gemini Helium</b><br>
      1 分 41 秒 · 75.3 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-helium.html">▶ 播放</a> · <a href="gemini-4-helium.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon.png" alt="Gemini 4 Neon 动画预览"></a><br>
      <b>Gemini 4 Neon</b><br>
      2 分 23 秒 · 61.8 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-neon.html">▶ 播放</a> · <a href="gemini-4-neon.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-hydrogen.html"><img src="screenshots/gemini-4-hydrogen.png" alt="Gemini 4 Hydrogen 动画预览"></a><br>
      <b>Gemini 4 Hydrogen</b><br>
      2 分 14 秒 · 74.8 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-hydrogen.html">▶ 播放</a> · <a href="gemini-4-hydrogen.html">源码</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-argon.html"><img src="screenshots/gemini-4-argon.png" alt="Gemini 4 Argon 动画预览"></a><br>
      <b>Gemini 4 Argon</b><br>
      2 分 58 秒 · 43.2 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-4-argon.html">▶ 播放</a> · <a href="gemini-4-argon.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-3.8-flash.html"><img src="screenshots/gemini-3.8-flash.png" alt="Gemini 3.8 Flash 动画预览"></a><br>
      <b>Gemini 3.8 Flash</b><br>
      2 分 21 秒 · 56.4 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/gemini-3.8-flash.html">▶ 播放</a> · <a href="gemini-3.8-flash.html">源码</a>
    </td>
  </tr>
</table>

### DeepSeek

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1214-max.html"><img src="screenshots/deepseek-v4.1-flash-1214-max.png" alt="DeepSeek V4.1 Flash 1214 (max) 动画预览"></a><br>
      <b>DeepSeek V4.1 Flash 1214 (max)</b><br>
      29 分 27 秒 · 83.1 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1214-max.html">▶ 播放</a> · <a href="deepseek-v4.1-flash-1214-max.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1017-search-off.html"><img src="screenshots/deepseek-v4.1-flash-1017-search-off.png" alt="DeepSeek V4.1 Flash 1017 (关闭搜索) 动画预览"></a><br>
      <b>DeepSeek V4.1 Flash 1017 (关闭搜索)</b><br>
      3 分 19 秒 · 30.5 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1017-search-off.html">▶ 播放</a> · <a href="deepseek-v4.1-flash-1017-search-off.html">源码</a>
    </td>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1017-search-on.html"><img src="screenshots/deepseek-v4.1-flash-1017-search-on.png" alt="DeepSeek V4.1 Flash 1017 (开启搜索) 动画预览"></a><br>
      <b>DeepSeek V4.1 Flash 1017 (开启搜索)</b><br>
      2 分 40 秒 · 31.1 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/deepseek-v4.1-flash-1017-search-on.html">▶ 播放</a> · <a href="deepseek-v4.1-flash-1017-search-on.html">源码</a>
    </td>
  </tr>
</table>

### Muse (Meta)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3.png" alt="Muse Spark 1.3 动画预览"></a><br>
      <b>Muse Spark 1.3</b><br>
      4 分 13 秒 · 36.7 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/muse-spark-1.3.html">▶ 播放</a> · <a href="muse-spark-1.3.html">源码</a>
    </td>
    <td width="33%"></td>
    <td width="33%"></td>
  </tr>
</table>

### Grok (xAI)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://liwang2013.github.io/pelican-bicycle/grok-bot.html"><img src="screenshots/grok-bot.png" alt="Grok Bot 动画预览"></a><br>
      <b>Grok Bot</b><br>
      5 分钟 · 57.2 KB<br>
      <a href="https://liwang2013.github.io/pelican-bicycle/grok-bot.html">▶ 播放</a> · <a href="grok-bot.html">源码</a>
    </td>
    <td width="33%"></td>
    <td width="33%"></td>
  </tr>
</table>

<a name="time-and-size"></a>

## 生成用时与 HTML 文件大小

![27 个作品的散点图。横轴表示生成用时（分钟），在 12 到 25 分钟之间截断；纵轴表示 HTML 文件大小（KB），颜色区分模型系列。](task-time-vs-size.zh-CN.svg)

GPT-6 Astra 和 GPT-6 Sol 的两个点几乎重合。它们的生成用时只差 2 秒，文件大小相差 338 字节。横轴在 12 到 25 分钟之间截断，以便完整显示 DeepSeek V4.1 Flash 1214 (max) 和 Claude Opus 5.6 (max)，同时避免压缩其余作品的间距。

<a name="model-comparison"></a>

## 模型对比

每个模型只运行一次。点击发布日期可查看官方公告。Grok Bot 是智能体产品，这里用的是 1.0 版的发布日期。文件大小只计算 HTML 文件，不含截图。1 KB 等于 1,000 字节。

| 模型 | 发布日期 | 生成用时 | HTML 大小（KB） | 渲染方式 |
| :--- | :--- | ---: | ---: | :--- |
| [GPT-6.3 Astra](gpt-6.3-astra.html) | [2026-12-11][models] | 7 分 24 秒 | 28.2 | Canvas |
| [GPT-6.2 Astra](gpt-6.2-astra.html) | [2026-11-17][models] | 3 分 12 秒 | 16.9 | Canvas |
| [GPT-6.2 Sol](gpt-6.2-sol.html) | [2026-11-17][models] | 4 分 47 秒 | 24.2 | Canvas |
| [GPT-6.1 Sol](gpt-6.1-sol.html) | [2026-09-29][sol61] | 5 分 3 秒 | 25.0 | SVG |
| [GPT-6.1 Terra](gpt-6.1-terra.html) | [2026-10-26][models] | 1 分 42 秒 | 12.9 | SVG |
| [GPT-6 Astra](gpt-6-astra.html) | [2026-09-03][astra] | 4 分 9 秒 | 24.0 | SVG |
| [GPT-6 Sol](gpt-6-sol.html) | [2026-09-22][sol-luna] | 4 分 11 秒 | 23.7 | SVG |
| [GPT-6 Luna](gpt-6-luna.html) | [2026-09-22][sol-luna] | 2 分 9 秒 | 15.2 | SVG |
| [GPT-5.6 Sol](gpt-5.6-sol.html) | [2026-07-09][api] | 4 分 4 秒 | 27.4 | SVG |
| [GPT-5.6 Terra](gpt-5.6-terra.html) | [2026-07-09][api] | 2 分 12 秒 | 11.1 | HTML/CSS |
| [GPT-5.6 Luna](gpt-5.6-luna.html) | [2026-07-09][api] | 3 分 19 秒 | 18.6 | SVG |
| [Claude Opus 5.6 (max)](claude-opus-5.6-max.html) | [2026-12-21][claude56] | 45 分钟 | 98.7 | Canvas |
| [Claude Sonnet 5.6](claude-sonnet-5.6.html) | [2026-12-21][claude56] | 4 分 6 秒 | 52.0 | Canvas |
| [Claude Opus 5.5](claude-opus-5.5.html) | [2026-09-22][opus55] | 11 分 49 秒 | 54.0 | SVG + Canvas |
| [Claude Sonnet 5.5](claude-sonnet-5.5.html) | [2026-09-28][sonnet55] | 5 分 43 秒 | 21.4 | SVG |
| [Claude Haiku 5.5](claude-haiku-5.5.html) | [2026-10-07][haiku55] | 4 分 10 秒 | 17.2 | SVG |
| [Claude Sonnet 5](claude-sonnet-5.html) | [2026-06-30][sonnet5] | 4 分 5 秒 | 14.9 | SVG |
| [Gemini Helium](gemini-4-helium.html) | [2026-12-18][helium] | 1 分 41 秒 | 75.3 | SVG |
| [Gemini 4 Neon](gemini-4-neon.html) | [2026-11-18][neon] | 2 分 23 秒 | 61.8 | Canvas |
| [Gemini 4 Hydrogen](gemini-4-hydrogen.html) | [2026-11-12][hydrogen] | 2 分 14 秒 | 74.8 | SVG |
| [Gemini 4 Argon](gemini-4-argon.html) | [2026-09-30][argon] | 2 分 58 秒 | 43.2 | SVG |
| [Gemini 3.8 Flash](gemini-3.8-flash.html) | [2026-09-02][flash38] | 2 分 21 秒 | 56.4 | SVG |
| [DeepSeek V4.1 Flash 1214 (max)](deepseek-v4.1-flash-1214-max.html) | [2026-12-14][flash1214] | 29 分 27 秒 | 83.1 | SVG |
| [DeepSeek V4.1 Flash 1017 (关闭搜索)](deepseek-v4.1-flash-1017-search-off.html) | [2026-10-17][flash] | 3 分 19 秒 | 30.5 | Canvas |
| [DeepSeek V4.1 Flash 1017 (开启搜索)](deepseek-v4.1-flash-1017-search-on.html) | [2026-10-17][flash] | 2 分 40 秒 | 31.1 | Canvas |
| [Muse Spark 1.3](muse-spark-1.3.html) | [2026-09-02][muse] | 4 分 13 秒 | 36.7 | SVG |
| [Grok Bot](grok-bot.html) | [2026-11-11][grok] | 5 分钟 | 57.2 | Canvas |

<a name="run-locally"></a>

## 本地运行

下载或克隆本仓库后，用浏览器打开 `index.html` 或任意一个模型的 `.html` 文件即可。无需构建项目或启动本地服务器。

截图均使用 Chrome 在离线状态下拍摄，浏览器视口为 960 × 860，截图时间约为页面加载后 2 秒。Claude Sonnet 5.5 的作品在离线时会使用备用字体。装好 Node 22+ 和 Chrome 后，可以重新生成这些图片：

```bash
node scripts/screenshot.mjs grok-bot   # 单个模型的截图
node scripts/banner.mjs                # 顶部的动画横幅
```

[models]: https://help.openai.com/en/articles/9624314-model-release-notes
[sol61]: https://openai.com/index/introducing-gpt-6-1-sol/
[astra]: https://openai.com/index/gpt-6-astra/
[sol-luna]: https://openai.com/index/introducing-gpt-6-sol-and-luna/
[api]: https://developers.openai.com/api/docs/changelog
[flash1214]: https://api-docs.deepseek.com/news/news261214/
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
[grok]: https://grok.com/news/grok-bot-1-0
