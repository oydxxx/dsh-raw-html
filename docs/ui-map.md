# UI 地图

本仓库是 DeepSeek Harness 的插件 `dsh-raw-html`，不是独立站点。它没有自己的页面路由。聊天里的 HTML 能变成界面，靠的是注入到 DSH 前端包里的渲染器，加上插件在输入框旁挂的开关。

## 技术栈

- 宿主：DeepSeek Harness（`dsh`）的 Cordis 插件。入口 `lib/index.js`，`package.json` 的 `dsh.client` 指向浏览器半侧。
- 浏览器半侧：`lib/client.js`。手工维护的 `__ModuleLoader__` 包，不用 JSX。刷新即生效。
- 渲染器：`patch/v6-inject.js`。无 import/export，由 `patch/install-v6.cjs` 整段注入前端 bundle。挂出 `window.__vcpStable.render` 与 `window.__vcpMath`。
- 样式：插件自己不带页面级设计系统。控件颜色跟 DSH 皮肤令牌 `--dsw-alias-*`（见 `lib/client.js` 里按钮和设置面板）。卡片的颜色、字级、四色系写在 `DESIGN.md`、`EDITORIAL.md`、`styles/*.md`，由 agent 写进每张卡的 HTML，不由插件 CSS 统一套用。
- 依赖：`react` 与 `@deepseek-ai/cordis` 是 peer。本仓库不打包它们。字体与 KaTeX / Mermaid 在 `assets/`。

## 入口

| 入口 | 作用 |
|---|---|
| `lib/index.js` | 开关状态、系统提示词、`/fonts` 与 `/vendor` 静态路由 |
| `lib/client.js` | 输入框旁「`</>`」按钮、设置面板、`window.__dshInput`、可信模式徽章、卡片「⤓ 下载 HTML」 |
| `cordis.patch.yml` | 把插件登记进 web 插件名单 |
| `patch/install-all.cjs` | 一键把渲染能力打进 DSH 前端包 |
| `patch/v6-inject.js` | 真正把 HTML 画出来的渲染器 |
| `examples/*.html` | 成品存档。给人打开看，也给 agent 读。**不注入提示词** |
| `examples/showcase.html` | 开发预览。四则示例经 `__vcpStable.render` 画成界面 |

没有生产页面可挂功能开关。预览放在 `examples/`，宿主不注册这条路由，提示词也不引用它。关掉方式：打开时加 `?showcase=0`，或删掉 `examples/showcase.html` 与同目录的 `showcase-host.js`、`showcase-app.js`。

## 已有界面

浏览器侧全是命令式 DOM，没有组件目录。

- 「`</>`」按钮三态：`</> OFF` / `</> 渲染` / `</> ON`。样式常量 `STYLE_OFF`、`STYLE_PURE`、`STYLE_ON`。
- 设置面板标题「VCP 渲染设置」。两行开关：「渲染 HTML」「美学注入」。另有「⟳ 强制刷新页面」「美学系统 ▸」。
- 卡片悬停：「⤓ 下载 HTML」。
- 右下角：可信模式盾锁徽章。
- 消息里的卡片：agent 输出的 `#vcp-root` HTML。渲染器把它改成唯一 id `vcp-msg-N`，并做安全过滤、样式隔离和结构兜底。

## 本地怎么看预览

预览不依赖 DSH。在仓库根目录起一个静态服务（相对路径要能读到 `patch/v6-inject.js`）：

```bash
python3 -m http.server 8765
```

浏览器打开 `http://127.0.0.1:8765/examples/showcase.html`。

完整插件（开关、字体服务、提示词）仍要装进 DSH：`node patch/install-all.cjs`，再 `dsh plugin --profile web add` 本目录，重启后刷新。这一步预览用不到。

## 预览里什么是真的，什么是替身

- 真的：`patch/v6-inject.js` 的 `render(html, false)`。作用域改名、文字声明 `!important`、根容器兜底、表格与 SVG 自愈、`onclick="input('...')"` 的过滤，都走这段代码。
- 替身：DSH bundle 里的 `vc()` / `hp()` / React `f.jsx` 不在本仓库。`examples/showcase-host.js` 按 `tests/smoke.test.mjs` 的同一套过滤，把渲染器返回的描述挂进 DOM。没有聊天输入框，`window.__dshInput` 只在页面上提示「已交到输入框」，不发送。这四则示例没有公式，页面放了一个空的 `renderMathInElement`，好让渲染器的公式钩子立刻结束，不空等 KaTeX。
- 数据：四段 HTML 写死在 `examples/showcase-app.js`，标注为示例。
