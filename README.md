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
  <a href="https://iphsiibl.github.io/vibecue/"><strong>打开提示词工厂 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/#tools"><strong>工具箱 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/#design"><strong>前端设计 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="docs/prompts.md">在 GitHub 复制提示词</a>
  &nbsp; · &nbsp;
  <a href="docs/playbook.md">实战指南</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml">提个新场景</a>
</p>

[![明确任务和验收例子，选择提示词，交给 AI 逐步开发，验证新旧行为，再按反馈迭代](docs/images/overview.svg)](https://iphsiibl.github.io/vibecue/)

**先试一个真实任务**　[做出第一版](https://iphsiibl.github.io/vibecue/#mvp) · [修复 Bug](https://iphsiibl.github.io/vibecue/#debug) · [给旧项目加功能](https://iphsiibl.github.io/vibecue/#feature) · [换会话交接](https://iphsiibl.github.io/vibecue/#single-handoff)

VibeCue 提供 **15 个开发工具、12 套工作流、49 个步骤和 32 条独立提示词**。选一个场景，点「填入示例」试读，再把当前步骤复制到 Codex、Claude Code、Cursor 或其他编程助手里。网页无需登录或配置 API Key。

默认语言是简体中文，也可直接进入 [English](https://iphsiibl.github.io/vibecue/?lang=en)。在顶栏或提示词详情里切换语言，进度和手写内容都会保留。中英文正文修改分别保存。偏好离线使用？[下载双语 Markdown 提示词包](https://github.com/Iphsiibl/vibecue/releases/latest)。

## 现在遇到了什么问题？

<table>
<tr><td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#rescue"><img src="assets/tools/rescue.svg" alt="AI 卡死急救箱" width="96"><br><strong>AI 卡死急救箱 ↗</strong></a><p>同一个 Bug 修了三次？换一种方法验证根因。</p></td>
<td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#enhance"><img src="assets/tools/enhance.svg" alt="提示词增强器" width="96"><br><strong>提示词增强器 ↗</strong></a><p>从一句需求出发，补齐目标、步骤和验收。</p></td></tr>
<tr><td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#scope"><img src="assets/tools/scope.svg" alt="精准修改助手" width="96"><br><strong>精准修改助手 ↗</strong></a><p>只改指定部分，保护已有功能和数据。</p></td>
<td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/#presets"><img src="assets/tools/presets.svg" alt="Agent 行为预设" width="96"><br><strong>Agent 行为预设 ↗</strong></a><p>八种协作偏好，可设为默认或单次关闭。</p></td></tr>
</table>

[打开开发工具箱](https://iphsiibl.github.io/vibecue/#tools) · [看一个收藏功能如何从需求走到排障](docs/toolkit.md) · [产品路线图](ROADMAP.md)

点击「填入示例」或写下自己的任务。工具箱在本地组装提示词，草稿只留在当前标签页。行为预设可用于工具、前端设计和提示词详情。「复制原文」始终保留原始模板。

### 继续探索 15 个开发工具

| 想做什么 | 点开就能用 |
| --- | --- |
| 规划产品、改善设计 | [需求访谈](https://iphsiibl.github.io/vibecue/#interview) · [技术决策](https://iphsiibl.github.io/vibecue/#decision) · [去 AI 味](https://iphsiibl.github.io/vibecue/#polish) · [开发成本规划](https://iphsiibl.github.io/vibecue/#cost) |
| 换会话、协作开发 | [项目长期记忆](https://iphsiibl.github.io/vibecue/#memory) · [Token 优化](https://iphsiibl.github.io/vibecue/#tokens) · [多 Agent 编排](https://iphsiibl.github.io/vibecue/#team) · [开发存档](https://iphsiibl.github.io/vibecue/#checkpoint) |
| 检查和上线 | [项目体检](https://iphsiibl.github.io/vibecue/#audit) · [产品验收](https://iphsiibl.github.io/vibecue/#acceptance) · [上线与运维](https://iphsiibl.github.io/vibecue/#deploy) |

**隔几天想接着做？** 打开[项目空间](https://iphsiibl.github.io/vibecue/#projects)，载入一轮历史任务或主动存入浏览器的快照。换设备时可导出 JSON，交接给 Agent 时则可生成一份精简的 Markdown。查看 [15 个工具的场景指南](docs/tools.md)，试一试日志折叠、跨会话交接和三种用量下的预算估算。

工具箱为编程助手准备指令。网页不会替你执行 Git 操作、改动项目或发起部署。费用按自行填写的单价计算，示例采用虚构数据。

## 想让页面更好看，又说不清怎么改？

打开[前端设计](https://iphsiibl.github.io/vibecue/#design)，选择 **美化现有页面、从零建站、只做评审** 或 **继续精修**。从 6 种风格样例中挑一个喜欢的方向，或让助手根据项目判断。改版时可以保留现有品牌风格。

从 7 个常见问题中勾选你看到的现象，例如「字和内容太挤」「看不出重点」。补充页面用途和必须保留的行为，预览提示词，再复制给 Agent。表单内容保存在当前标签页。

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

按 <kbd>/</kbd> 搜索关键词。卡片上的 **复制原文** 只取原始模板。想定制时，打开卡片填写任务和约束，点 **编辑** 修改正文，再点 **完成编辑** 返回阅读模式。点 **复制提示词** 即可带上填写的内容。

| 常见时刻 | 试试这条 |
| --- | --- |
| 代码库太大，AI 读了许多无关文件 | [缩小代码阅读范围](https://iphsiibl.github.io/vibecue/#single-context) |
| 修改一个函数，想知道会影响谁 | [读懂陌生模块](https://iphsiibl.github.io/vibecue/#single-trace) |
| 主路径跑通了，担心遗漏边界 | [补齐边界用例](https://iphsiibl.github.io/vibecue/#single-tests) |
| 对话太长，需要换一个会话 | [压缩上下文交接](https://iphsiibl.github.io/vibecue/#single-handoff) |
| 准备提交，想检查改动范围 | [审查本次改动](https://iphsiibl.github.io/vibecue/#single-review) |

## 跟着一个例子走一轮

### 1 · 写下验收方式

打开 [MVP 工作流](https://iphsiibl.github.io/vibecue/#mvp)，在「本轮任务」里试试这段话。

```text
书架 · 收藏后刷新仍保留
读者可以收藏一本书，再点一次取消。刷新后应保持最后一次选择。
用两本同名但 ID 不同的书验收。收藏其中一本，另一本的状态必须保持不变。
沿用本地存储，第一版不做账号与跨设备同步。
```

点 **复制当前步骤**，把提示词发给 AI。使用说明和未填入的示例会留在页面上。核对结果后，点 **完成并继续**。需要先通读完整计划时，点 **复制整套**。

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

用书签保存常用条目，或从 **最近使用** 找回上次进度。记录保存在当前浏览器的本地存储中，没有账户同步。清除站点数据会丢失记录。可通过 **使用指南 → 清除本地记录** 主动清空。请勿在任务中填写密钥、生产凭据或真实用户资料。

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
```

浏览器测试使用独立会话及模拟剪贴板，检查中英文切换、草稿保留、复制内容、跨轮交接、刷新恢复、导出和清除记录。更多设计依据与示例见[实战指南](docs/playbook.md)。
