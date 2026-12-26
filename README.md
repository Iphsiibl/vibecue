<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/"><img src="assets/mark.svg" width="68" alt="VibeCue 工厂标志"></a>
</p>

<h1 align="center">VibeCue</h1>
<p align="center"><strong>Vibe Coding 提示词工厂</strong></p>
<p align="center">9 套工作流 · 37 个开发步骤 · 24 条独立提示词</p>
<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/"><strong>打开提示词工厂 ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="docs/playbook.md">从第一条提示词到下一次迭代</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Iphsiibl/vibecue/issues/new">提个新场景</a>
</p>

[![VibeCue 白色主题首页，提供工作流、独立提示词、搜索、分类和收藏](docs/images/catalog.png)](https://iphsiibl.github.io/vibecue/)

想用 AI 做一个新项目、给旧项目加功能，或接手一段出错的代码？选好场景，把当前步骤复制到你正在使用的编程助手里。每一步都说明该给哪些信息、要得到什么结果，以及怎样检查结果。

网页无需登录或配置 API Key。你可以把提示词粘贴到 Codex、Claude Code、Cursor 或其他工具里使用。

## 现在要做什么？

| 你的任务 | 点开即可用 | 先准备一个具体例子 |
| --- | --- | --- |
| 把想法做成第一版 | [从零到一开发 MVP](https://iphsiibl.github.io/vibecue/#mvp) | 第一位用户希望完成的动作 |
| 给现有项目加功能 | [现有项目新增功能](https://iphsiibl.github.io/vibecue/#feature) | 新行为和一个必须保留的旧行为 |
| 修复反复出现的错误 | [Bug 定位与修复](https://iphsiibl.github.io/vibecue/#debug) | 最短复现路径、预期和实测 |
| 把设计稿做成页面 | [从草图到响应式页面](https://iphsiibl.github.io/vibecue/#ui) | 参考图、真实文案和目标屏宽 |
| 清理技术债 | [小步重构旧代码](https://iphsiibl.github.io/vibecue/#refactor) | 一处重复逻辑和不能变的外部行为 |
| 发布静态应用 | [静态网站上线](https://iphsiibl.github.io/vibecue/#release) | 部署目标、访问路径和可用的构建命令 |
| 在产品里使用大模型 | [接入 AI 功能](https://iphsiibl.github.io/vibecue/#api) | 脱敏输入、合格输出和调用预算 |
| 解决卡顿 | [性能瓶颈排查与优化](https://iphsiibl.github.io/vibecue/#performance) | 数据量、复现操作和可接受的延迟 |
| 试一试创意交互 | [创意互动原型](https://iphsiibl.github.io/vibecue/#creative) | 用户做一个动作后，应看到什么反馈 |

## 跟着一个例子走一轮

### 1 · 写下验收方式

打开 [MVP 工作流](https://iphsiibl.github.io/vibecue/#mvp)，在「本轮任务」里试试这段话。

```text
书架 · 收藏后刷新仍保留
读者可以收藏一本书，再点一次取消。刷新后应保持最后一次选择。
用两本同名但 ID 不同的书验收。收藏其中一本，另一本的状态必须保持不变。
沿用本地存储，第一版不做账号与跨设备同步。
```

点 **复制当前步骤**，把提示词发给 AI。橙色说明和输入框中的灰色示例不会跟着复制。确认当前产出符合预期，再点 **完成并继续**。需要先通读完整计划时，点 **复制整套**。

![已完成需求梳理，第二步要求选定实现方案并注明检查方式](docs/images/steps.png)

### 2 · 用一条提示词解决眼前的问题

按 <kbd>/</kbd> 搜索关键词。卡片上的 **复制原文** 只取原始模板。点开卡片可加入任务、约束和改写后的正文，再复制定制版。

| 常见时刻 | 试试这条 |
| --- | --- |
| 代码库太大，AI 读了许多无关文件 | [缩小代码阅读范围](https://iphsiibl.github.io/vibecue/#single-context) |
| 修改一个函数，想知道会影响谁 | [读懂陌生模块](https://iphsiibl.github.io/vibecue/#single-trace) |
| 主路径跑通了，担心遗漏边界 | [补齐边界用例](https://iphsiibl.github.io/vibecue/#single-tests) |
| 对话太长，需要换一个会话 | [压缩上下文交接](https://iphsiibl.github.io/vibecue/#single-handoff) |
| 准备提交，想检查改动范围 | [审查本次改动](https://iphsiibl.github.io/vibecue/#single-review) |

<p align="center">
  <img src="docs/images/single.png" width="630" alt="独立提示词编辑界面，示例为压缩上下文交接">
</p>

### 3 · 用上一轮结果启动新需求

收藏功能验收后，用户想要「只看收藏」。点 **追加需求**，写下新行为和一个组合测试。新一轮会切换到功能迭代工作流，原轮次仍能打开。

<p align="center">
  <img src="docs/images/iteration.png" width="480" alt="追加只看收藏开关，保留排序和搜索，把实测结果带入首步">
</p>

- **本轮任务和约束** 随本轮各步一起复制。
- **交接摘要** 仅加入对应步骤。新一轮可编辑上轮目标，避免反复带入全部历史。
- **分享链接** 只包含模板编号。对方看不到你的项目内容。
- **导出 Markdown** 会包含这张卡片的全部轮次、编辑内容和完成进度。转发文件前请检查其中的项目信息。

## 随时回来继续

<p align="center">
  <img src="docs/images/mobile.png" width="39%" alt="手机端分类和工作流进度">
  &nbsp;&nbsp;
  <img src="docs/images/mobile-editor.png" width="39%" alt="手机端提示词编辑和复制按钮">
</p>

用书签保存常用条目，或从 **最近使用** 找回上次进度。记录保存在当前浏览器的本地存储中，没有账户同步。清除站点数据会丢失记录。可通过 **使用指南 → 清除本地记录** 主动清空。请勿在任务中填写密钥、生产凭据或真实用户资料。

## 本地运行与贡献

网页使用原生 HTML、CSS 和 JavaScript 模块，无需构建或安装前端依赖。用 Python 3 在仓库根目录启动静态服务器。

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
python -m http.server 5173 --bind 127.0.0.1
```

访问 [本地网页](http://127.0.0.1:5173/)。本仓库使用 GitHub Pages 发布 `main` 分支根目录。

| 想修改的内容 | 入口 |
| --- | --- |
| 工作流和独立提示词 | [data/flows.js](data/flows.js) · [data/singles.js](data/singles.js) |
| 搜索、拼接、进度和导出 | [library.js](library.js) |
| 目录、工作区和本地存储 | [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js) |
| 设计与插画 | [styles.css](styles.css) · [workspace.css](workspace.css) · [工厂插画生成提示词](docs/illustration.md) |

新增条目时，请保留稳定、唯一的英文 `id`。用 `example` 示范一个具体任务，用 `tip` 解释何时使用，把可直接交给 AI 的正文放在 `prompt`。工作流的每一步都要能判断是否完成。

用 Node.js 22 或更新版本运行内容、组合逻辑和存储测试。

```sh
node --test
```

可选的浏览器测试使用 Python Playwright。Windows 默认使用已安装的 Edge，其他平台默认使用 Playwright Chromium。可以通过 `BROWSER_CHANNEL` 选择浏览器，通过 `VIBECUE_URL` 指向以斜杠结尾的已部署站点。

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

浏览器测试使用独立会话及剪贴板替身，检查复制内容、跨轮交接、刷新恢复、导出和清除记录。更多设计依据与示例见[实战指南](docs/playbook.md)。
