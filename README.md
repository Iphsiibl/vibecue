**简体中文** · [English](./README.en.md)

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/"><img src="assets/mark.svg" width="68" alt="VibeCue 工厂标志"></a>
</p>

<h1 align="center">VibeCue</h1>
<p align="center"><strong>Vibe Coding 提示词工厂 · 让 AI 按步骤开发，每一步都能验收</strong></p>
<p align="center">
  <a href="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml"><img alt="双语内容与逻辑测试" src="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest"><img alt="最新版本" src="https://img.shields.io/github/v/release/Iphsiibl/vibecue?color=ff561e"></a>
</p>
<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/#start"><strong>新手起步 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/"><strong>打开提示词工厂 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/#tools"><strong>工具箱 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/#design"><strong>前端设计 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="docs/prompts.md">在 GitHub 复制提示词</a>
  &nbsp; · &nbsp;
  <a href="docs/playbook.md">实战指南</a>
</p>

VibeCue 把你想做的事整理成可以复制给 AI 编程助手的提示词。网页免登录、无需 API Key，提供 **15 个开发工具、16 套工作流、65 个步骤和 41 条独立提示词**。

## [第一次用？从一句话开始 ↗](https://iphsiibl.github.io/vibecue/#start)

> 我想做个家务打卡网页。勾选「倒垃圾」后刷新，勾号还在。再点一次就能取消。

1. 打开[新手起步](https://iphsiibl.github.io/vibecue/#start)，选 **从零开始**，写下上面这句话或点 **填入示例**。已有项目也能选「加个功能」或「修个问题」。
2. 点 **打开第一步**，用 **预览全文** 核对要发送的内容。点 **复制当前步骤**，粘贴到 Codex、Claude Code 或 Cursor 的对话框里发送。默认勾选的新手选项会请 AI 用日常语言解释，告诉你怎样检查结果。
3. 先看 AI 列出的第一版功能是否符合预期，再点 **完成并继续**，把下一步发到同一个对话。从零开始的第 3 步才写代码。拿到预览地址后，试试「勾选 → 刷新 → 取消」。

[![明确任务和验收例子，选择提示词，交给 AI 逐步开发，验证新旧行为，再按反馈迭代](docs/images/overview.svg)](https://iphsiibl.github.io/vibecue/#start)

**已经有网站了？** [新手视角全站体验与改进](https://iphsiibl.github.io/vibecue/#single-first-visit)会请 AI 像新用户一样试用网站、修复卡点并复测。只想先听建议，可选[界面评审](https://iphsiibl.github.io/vibecue/#single-ui-review)。

默认简体中文，可切换至 [English](https://iphsiibl.github.io/vibecue/?lang=en#start)。进度和手写内容保留，中英文正文修改分别保存。偏好离线使用？[下载双语 Markdown 提示词包](https://github.com/Iphsiibl/vibecue/releases/latest)。

## 把一次开发经验用到下一个项目

VibeCue 最初在 README 里放了整页截图。缩小后，读者很难看清要点。后来我们用两本同名书画出「收藏一本 → 只看收藏」的变化。这段经历变成了[把模糊截图换成清晰流程图](https://iphsiibl.github.io/vibecue/#single-diagram)。

只有一句好用的要求？用[把刚才的需求变成常用提示词](https://iphsiibl.github.io/vibecue/#single-extract)。想从多轮开发里找出哪些要求值得留下？打开[从开发记录提炼提示词](https://iphsiibl.github.io/vibecue/#prompt-lab)，点 **填入示例**，按步骤找证据、写初稿、换个项目试用，最后再收录。

| 项目里遇到的事 | 先做一件事 | 分步做完 |
| --- | --- | --- |
| 想开源，访客还不知道怎么试 | [给项目起名](https://iphsiibl.github.io/vibecue/#single-name) · [首次放上 GitHub](https://iphsiibl.github.io/vibecue/#single-github-start) | [让 GitHub 仓库更容易上手](https://iphsiibl.github.io/vibecue/#showcase) |
| 点子太多，担心换会话就忘了 | [找出用户痛点](https://iphsiibl.github.io/vibecue/#single-pain-points) · [只存成 Markdown](https://iphsiibl.github.io/vibecue/#single-roadmap) | [从用户痛点到分批交付](https://iphsiibl.github.io/vibecue/#roadmap) |
| 网站功能多了，还要服务两种语言的用户 | [整理功能入口](https://iphsiibl.github.io/vibecue/#single-navigation) · [调整文字留白](https://iphsiibl.github.io/vibecue/#single-spacing) | [网站与文档中英文适配](https://iphsiibl.github.io/vibecue/#bilingual) |

开发周期比较长时，把[每做完一小步就提交](https://iphsiibl.github.io/vibecue/#single-checkpoints)放在任务前面，注明哪些改动只保存在本机、哪个分支可以推送。VibeCue 负责整理指令，实际操作由你选择的编程助手执行。

## 现在遇到了什么问题？

在[首页](https://iphsiibl.github.io/vibecue/)按 <kbd>/</kbd>，直接搜「网页不好看」「修不好」或「看不懂」就能找到相关工具。也可以点 **按问题找**，挑一个最接近的场景。

<table>
<tr><td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#rescue"><img src="assets/tools/rescue.svg" alt="AI 卡死急救箱" width="96"><br><strong>AI 卡死急救箱 ↗</strong></a><p>同一个 Bug 修了三次？换一种方法验证根因。</p></td>
<td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#enhance"><img src="assets/tools/enhance.svg" alt="提示词增强器" width="96"><br><strong>提示词增强器 ↗</strong></a><p>从一句需求出发，补齐目标、步骤和验收。</p></td></tr>
<tr><td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#scope"><img src="assets/tools/scope.svg" alt="精准修改助手" width="96"><br><strong>精准修改助手 ↗</strong></a><p>只改指定部分，保护已有功能和数据。</p></td>
<td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#presets"><img src="assets/tools/presets.svg" alt="Agent 行为预设" width="96"><br><strong>Agent 行为预设 ↗</strong></a><p>八种协作偏好，可设为默认或单次关闭。</p></td></tr>
</table>

[打开开发工具箱](https://iphsiibl.github.io/vibecue/#tools) · [看一个收藏功能如何从需求走到排障](docs/toolkit.md) · [产品路线图](ROADMAP.md)

### 按场景找更多工具

| 想做什么 | 点开就能用 |
| --- | --- |
| 规划产品、改善设计 | [需求访谈](https://iphsiibl.github.io/vibecue/#interview) · [技术决策](https://iphsiibl.github.io/vibecue/#decision) · [去 AI 味](https://iphsiibl.github.io/vibecue/#polish) · [开发成本规划](https://iphsiibl.github.io/vibecue/#cost) |
| 换会话、协作开发 | [项目长期记忆](https://iphsiibl.github.io/vibecue/#memory) · [Token 优化](https://iphsiibl.github.io/vibecue/#tokens) · [多 Agent 编排](https://iphsiibl.github.io/vibecue/#team) · [开发存档](https://iphsiibl.github.io/vibecue/#checkpoint) |
| 检查和上线 | [项目体检](https://iphsiibl.github.io/vibecue/#audit) · [产品验收](https://iphsiibl.github.io/vibecue/#acceptance) · [上线与运维](https://iphsiibl.github.io/vibecue/#deploy) |

**隔几天想接着做？** 打开[项目空间](https://iphsiibl.github.io/vibecue/#projects)，载入一轮历史任务或主动存入浏览器的快照。换设备时可导出 JSON，交接给 Agent 时则可生成一份精简的 Markdown。查看 [15 个工具的场景指南](docs/tools.md)，试一试日志折叠、跨会话交接和三种用量下的预算估算。

工具箱为编程助手准备指令。网页不会替你执行 Git 操作、改动项目或发起部署。费用按自行填写的单价计算，示例采用虚构数据。

## 想让页面更好看，又说不清怎么改？

打开[前端设计](https://iphsiibl.github.io/vibecue/#design)，选择 **美化现有页面、从零建站、只做评审** 或 **继续精修**。从 6 种风格样例中挑一个喜欢的方向，或让助手根据项目判断。改版时可以保留现有品牌风格。

从 7 个常见问题中勾选你看到的现象，例如「字和内容太挤」「看不出重点」。补充页面用途和必须保留的行为，预览提示词，再复制给 Agent。

```text
请改善阅读弹窗。四条指令现在挤成一段，用户很难找到下一步。
按原有换行分段，拉开段落间距，保留当前配色和复制功能。
在 1440px 和 390px 宽度下用同一篇长文验证。滚到底时末行应完整可见，复制内容应与原文一致。
```

查看[前端设计入门指南](docs/frontend.md)，学会用截图描述问题、设计官网首屏，或只针对上一版没改好的地方继续精修。

## 选工作流还是独立提示词？

如果下一步取决于上一步的结果，例如先复现故障，再定位、修复并回归测试，选**工作流**。只想检查一份改动或补几个用例，选**独立提示词**。

![下一步要看上一步的结果吗？需要就用工作流，否则用独立提示词](docs/images/choose.svg)

### 按开发目标选择工作流

| 你的任务 | 点开即可用 | 先准备一个具体例子 |
| --- | --- | --- |
| 把想法做成第一版 | [从零到一开发 MVP](https://iphsiibl.github.io/vibecue/#mvp) | 第一位用户希望完成的动作 |
| 给现有项目加功能 | [现有项目新增功能](https://iphsiibl.github.io/vibecue/#feature) | 新行为和一个必须保留的旧行为 |
| 修复反复出现的错误 | [Bug 定位与修复](https://iphsiibl.github.io/vibecue/#debug) | 最短复现路径、预期和实测 |
| 把设计稿做成页面 | [从草图到响应式页面](https://iphsiibl.github.io/vibecue/#ui) | 参考图、真实文案和目标屏宽 |
| 没有设计稿，想做官网 | [从零设计产品落地页](https://iphsiibl.github.io/vibecue/#web-design) | 产品照片和访客最应该完成的一件事 |
| 现有页面显得杂乱 | [让现有网页更好看](https://iphsiibl.github.io/vibecue/#ui-redesign) | 现状截图、最难用的地方和要保留的操作 |
| 不同页面像几个网站 | [统一多页产品的视觉风格](https://iphsiibl.github.io/vibecue/#ui-system) | 用作基准的页面和其他页面上的同类组件 |
| 清理技术债 | [小步重构旧代码](https://iphsiibl.github.io/vibecue/#refactor) | 一处重复逻辑和不能变的外部行为 |
| 发布静态应用 | [静态网站上线](https://iphsiibl.github.io/vibecue/#release) | 部署目标、访问路径和可用的构建命令 |
| 在产品里使用大模型 | [接入 AI 功能](https://iphsiibl.github.io/vibecue/#api) | 脱敏输入、合格输出和调用预算 |
| 解决卡顿 | [性能瓶颈排查与优化](https://iphsiibl.github.io/vibecue/#performance) | 数据量、复现操作和可接受的延迟 |
| 试一试创意交互 | [创意互动原型](https://iphsiibl.github.io/vibecue/#creative) | 用户做一个动作后，应看到什么反馈 |

### 用一条提示词解决眼前的问题

卡片上的 **复制原文** 只取原始模板。想定制时，打开卡片填写任务和约束，点 **编辑** 修改正文，再点 **完成编辑**。用 **预览全文** 核对合并后的内容，再点 **复制提示词**。

| 常见时刻 | 试试这条 |
| --- | --- |
| 网站已经能用，想知道新用户会卡在哪一步 | [新手视角全站体验与改进](https://iphsiibl.github.io/vibecue/#single-first-visit) |
| 代码库太大，AI 读了许多无关文件 | [缩小代码阅读范围](https://iphsiibl.github.io/vibecue/#single-context) |
| 修改一个函数，想知道会影响谁 | [读懂陌生模块](https://iphsiibl.github.io/vibecue/#single-trace) |
| 主路径跑通了，担心遗漏边界 | [补齐边界用例](https://iphsiibl.github.io/vibecue/#single-tests) |
| 对话太长，需要换一个会话 | [压缩上下文交接](https://iphsiibl.github.io/vibecue/#single-handoff) |
| 准备提交，想检查改动范围 | [审查本次改动](https://iphsiibl.github.io/vibecue/#single-review) |

## 跟着一个例子走一轮

### 1 · 写下验收方式

打开 [MVP 工作流](https://iphsiibl.github.io/vibecue/#mvp)，在「想让 AI 做什么？」里试试这段话。

```text
书架 · 收藏后刷新仍保留
读者可以收藏一本书，再点一次取消。刷新后应保持最后一次选择。
用两本同名但 ID 不同的书验收。收藏其中一本，另一本的状态必须保持不变。
沿用本地存储，第一版不做账号与跨设备同步。
```

点 **预览全文** 核对任务、约束、正文和选用的行为预设。使用说明和未填入的示例会留在页面上。复制当前步骤发给 AI，核对结果后点 **完成并继续**。误点时可用 **撤销完成** 返回刚才那一步，手写修改会保留。要一次复制全部步骤，点 **复制整套**。

### 2 · 换个会话继续验证

同一个会话里，直接复制下一步即可。换助手或换会话前，用 [压缩上下文交接](https://iphsiibl.github.io/vibecue/#single-handoff) 提炼关键信息，再将摘要填入下一步的「交接摘要」。

![从旧对话中去掉重复日志，保留目标、约束、相关文件、关键决定、验证结果和下一步](docs/images/handoff.svg)

假设同名书的单元测试已通过，浏览器刷新还没验证，交接时可以这样写。

```text
按书籍 ID 保存收藏，沿用本地存储。入口在 src/books/favorites.ts。
同名书独立切换的单元测试已通过。请在浏览器里试一次「收藏 → 刷新 → 取消 → 刷新」，
确认两次刷新后都能保留最后的选择。
```

### 3 · 用上一轮结果启动新需求

收藏功能验收后，读者想要「只看收藏」开关。点 **追加需求**，写下新增行为和需要保留的搜索、排序规则。新一轮会切换到功能迭代工作流，原轮次仍能打开。

![第一轮只收藏两本同名书中的第一本，第二轮打开只看收藏开关，书架只显示第一本](docs/images/iteration.svg)

再用两本书名不同的书验收搜索与筛选的组合。收藏 A、B，搜索 A，再打开开关。此时应只看到 A。取消收藏 A 后应显示空状态，清空搜索后应只看到 B。

## 随时回来继续

- **本轮任务和约束** 随本轮各步一起复制。
- **交接摘要** 仅加入对应步骤。新一轮可编辑上轮目标，避免反复带入全部历史。
- **分享链接** 打开当前语言的模板。对方看不到你的项目内容。
- **导出 Markdown** 包含这张卡片的全部轮次、当前语言的正文修改和完成进度。转发文件前请检查其中的项目信息。
- **当前标签页** 暂存新手起步的输入、工具箱与前端设计草稿。要长期保留项目记录，请在[项目长期记忆](https://iphsiibl.github.io/vibecue/#memory)里点 **存入项目空间** 或导出 JSON。
- **当前浏览器** 保存已打开的任务与进度、收藏、历史、默认预设和主动保存的快照。可从 **最近使用** 继续，记录不会自动同步到其他设备。

清除站点数据会丢失记录。可通过 **使用指南 → 清除本地记录** 主动清空。请勿填写密钥、生产凭据或真实用户资料。

## 本地运行与贡献

欢迎[带一个真实的开发难题来提议新场景](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)，也可以[报告问题](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)或阅读[贡献指南](CONTRIBUTING.md)。如果某一步帮你少返工了，可以给仓库点个 Star，或把那一步的模板链接分享给同事。

网页使用原生 HTML、CSS 和 JavaScript 模块，无需构建或安装前端依赖。用 Python 3 在仓库根目录启动静态服务器。

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
python -m http.server 5173 --bind 127.0.0.1
```

访问本地[中文版](http://127.0.0.1:5173/)或[英文版](http://127.0.0.1:5173/?lang=en)。本仓库使用 GitHub Pages 发布 `main` 分支根目录。

| 想修改的内容 | 入口 |
| --- | --- |
| 工作流 | [中文版](data/flows.js) · [英文版](data/flows.en.js) |
| 独立提示词 | [中文版](data/singles.js) · [英文版](data/singles.en.js) |
| 语言切换和分类名称 | [i18n.js](i18n.js) |
| 新手起步与工具推荐 | [start.js](start.js) · [finder.js](finder.js) · [jump.js](jump.js) |
| 搜索、拼接、进度和导出 | [library.js](library.js) |
| 目录、工作区和本地存储 | [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js) |
| 工具箱与预设 | [toolkit.js](toolkit.js) · [toolkit.css](toolkit.css) · [presets.js](data/presets.js) |
| 设计与插画 | [styles.css](styles.css) · [workspace.css](workspace.css) · [工厂插画生成提示词](docs/illustration.md) |

新增条目时，请在中英文数据文件中成对添加，用同一个稳定、唯一的英文 `id` 关联两种语言。保持工作流步骤顺序一致，方便切换语言时延续进度。用 `example` 示范一个具体任务，用 `tip` 解释何时使用，把可直接交给 AI 的正文放在 `prompt`。每一步都应给出可验证的结果。

用 Node.js 22 或更新版本运行内容、组合逻辑和存储测试。

```sh
node scripts/catalog.js --check
node --test
```

可选的浏览器测试使用 Python Playwright。Windows 默认使用已安装的 Edge，其他平台默认使用 Playwright Chromium。可以通过 `BROWSER_CHANNEL` 选择浏览器，通过 `VIBECUE_URL` 指向以斜杠结尾的已部署站点。

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
python tests/toolkit_browser.py
python tests/roadmap_browser.py
python tests/newcomer_browser.py
python tests/lessons_browser.py
```

浏览器测试使用独立会话及模拟剪贴板，检查中英文切换、草稿保留、复制内容、跨轮交接、刷新恢复、导出和清除记录。更多设计依据与示例见[实战指南](docs/playbook.md)。
