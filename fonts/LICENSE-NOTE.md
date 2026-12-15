# 字体许可说明

## 结论：MiSans 不能用于本站的自托管网页字体，最终改用 Noto Sans SC

### MiSans（已评估，未使用）

- 来源：小米官方字体页 <https://hyperos.mi.com/font/>，下载包 `MiSans.zip`（官方站点 2025-07-11 打包，含 ttf / otf / woff / woff2）。
- 许可：《MiSans 字体知识产权许可协议》。协议授予不可转让、非独占、免版税、可撤销的全球版权许可，允许免费商用，但附有以下条件：
  1. 应在软件中注明使用了 MiSans 字体；
  2. 不得对 MiSans 字体或其任何单独组件进行改编或二次开发；
  3. 不得单独将字体软件或其副本对外再许可、出借、进一步分发或重新分发/售卖。
- 与网页嵌入相关的判断：协议全文没有授予网页嵌入（web embedding）或自托管分发的权利。把字体转成 woff2 并做子集化属于对字体组件的改编，把 woff2 放在站点 `fonts/` 下对外提供属于再分发字体软件副本，分别触碰第 2、3 条限制。
- 因此：**不将 MiSans 用于本站**，项目内不包含任何 MiSans 字体文件。

### Noto Sans SC（最终使用）

- 来源：Google Fonts 官方 GitHub 仓库 `google/fonts`，路径 `ofl/notosanssc/`：
  - 字体：`NotoSansSC[wght].ttf`（可变字体）
  - 许可：`OFL.txt`（SIL Open Font License 1.1）
- 许可结论：OFL 1.1 允许免费商用、网页嵌入、自托管、修改与再分发，要求保留版权与许可声明，且不得单独售卖字体。本项目在 `fonts/OFL.txt` 中保留完整许可文本。
- 使用方式：用 fontTools 的 `instancer` 从可变字体生成 400 / 500 / 700 三个静态字重，再用 `pyftsubset` 按本站实际字符集裁剪并输出 woff2。属于 OFL 允许的修改与再分发；未使用 OFL 保留字体名 “Source”。

### 子集与文件

- 字符集：扫描 `index.html` 与 `app.js` 的全部中英文内容，加入 ASCII 可见字符与常用中英文标点（共 421 个字符，其中汉字 296 个）。
- 命令要点：
  - `fonttools varLib.instancer NotoSansSC[wght].ttf wght=400|500|700`
  - `pyftsubset ... --text-file=chars.txt --flavor=woff2 --layout-features='kern,liga,ccmp,locl,mark,mkmk'`
- 输出：`NotoSansSC-400.woff2`、`-500`、`-700`，每个约 51 KB，合计约 152 KB。页面只使用 400 / 500 / 700 三个字重。
- 站点通过 `@font-face` + `font-display: swap` 本地加载，不请求任何第三方字体 CDN。

### Inter（本轮新增，用于英文与数字）

- 来源：本机已有项目 `Lumen-Launch-Video/opening-2d/fonts/Inter.ttf`（Inter 可变字体，含 `opsz` / `wght` 轴）。
- 许可：SIL Open Font License 1.1，允许网页嵌入、自托管、修改与再分发；不得单独售卖字体。
- 使用方式：用 `pyftsubset` 保留 ASCII 与常用标点，输出可变字体 `InterVariable.woff2`（约 75 KB）。页面通过 `@font-face` 设置 `font-weight: 100 900` 加载，英文与数字使用 Inter，中文回落到 PingFang SC / Noto Sans SC。
- 说明：原字体目录未附许可文件；此处按 Inter 官方 OFL 1.1 记录。`Inter` 为 Rasmus Andersson 的保留字体名，本文件未重命名或单独售卖。
