**简体中文**　·　[English](./README.en.md)

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/"><img src="assets/mark.svg" width="64" alt="VibeCue 工厂标志"></a>
</p>

<h1 align="center">VibeCue</h1>

<p align="center"><strong>Vibe Coding 提示词工厂</strong></p>
<p align="center">把一句需求拆成可以逐步验证的任务。</p>

<p align="center">
  <a href="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml"><img alt="双语内容与逻辑测试" src="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest"><img alt="最新版本" src="https://img.shields.io/github/v/release/Iphsiibl/vibecue?color=ff561e"></a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/#start"><strong>新手起步</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/">浏览提示词库</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest">离线下载</a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/#start"><img src="docs/images/overview.svg" alt="写下目标，选择提示词，交给 AI 开发，检查结果后继续迭代"></a>
</p>

## 第一次使用

1. 打开[新手起步](https://iphsiibl.github.io/vibecue/#start)，写需求或点 **填入示例**。

2. 点 **打开第一步** → **复制当前步骤**，发给你的 AI 编程助手。

3. 检查结果，符合预期后点 **完成并继续**。

日常使用免登录、无需密钥。搜索推荐在本地完成，进度保存在浏览器。

## 用自己的需求试一次

- 在[首页](https://iphsiibl.github.io/vibecue/)输入「给我的书架加一个只看收藏的开关，保留搜索」。点 **现有项目新增功能**，这句话会自动填入「想让 AI 做什么？」。
- 想先试试效果？在推荐结果点 **查看案例**，试着切换「只看收藏」。点 **用我的需求** 保留原话，或点 **带入案例** 使用示例任务、约束和验收方法。也可以点 **自己选模板** 浏览其他工作流。
- 下次点 **继续任务**，回到最近编辑或推进的未完成轮次和步骤。浏览其他模板或预览案例不会改变这个位置。

## 三个示例，做一个小书架

点开标题，把示例粘贴到工作流顶部的输入框。也可以直接复制给助手。

### 01　[从零做一个书架](https://iphsiibl.github.io/vibecue/#mvp)

```text
做一个能按书名搜索的网页书架。
点星标收藏，再点一次取消。
刷新后保留收藏。
```

### 02　[修复同名书的收藏错误](https://iphsiibl.github.io/vibecue/#debug)

```text
书架有两本《小王子》，编号 17 和 42。
点 17 的星标，两本都亮了。
只应收藏 17，换序和刷新后也要保持。
```

**v1.7 · 怎样确认真的修好了？**

1. 在 **补充线索** 回答当前追问，例如「按书名搜索后才会出现」。点 **记下并继续** 加入本轮提示词，不确定可以跳过。
2. 在 **分析回复** 粘贴已脱敏的助手回复，点 **本地分析**。如果只收到「已修好，测试都过了」，检查还缺什么证据，点 **复制追问** 发给助手。
3. 在 **实际验收** 核对三项操作和预期，在自己的项目里逐项试，填写实测结果再判定。只收藏 17，交换排序后若星标跑到 42，标为 **失败** 并点 **复制失败追问**。没试过的保留 **未验证**。

拿到新版后点 **新版本重测**。已判定的记录可在 **此前实测** 查看。也可以先用同名书练习比较两种修复，练习结果不计入项目验收。

<details>
<summary>本地分析与可选的 DeepSeek 复核</summary>

GitHub Pages 静态站的追问、回复分析和验收都在浏览器里完成。粘贴的回复原文只在当前步骤临时显示。问答、分析结果、引用片段和验收记录会保存在当前浏览器，粘贴前请移除敏感内容。

如需 DeepSeek 复核，请[启动本机 Node 服务](CONTRIBUTING.md#本地运行)。单独填写可公开的脱敏摘要并点 **同意并发送摘要** 后，才会将该摘要、语言和步骤编号发给 DeepSeek，可能产生费用。

</details>

### 03　[加一个「只看收藏」开关](https://iphsiibl.github.io/vibecue/#feature)

```text
加一个「只看收藏」开关。
保留原来的搜索和排序。
打开后，只显示搜到的收藏书籍。
```

<p align="center">
  <img src="docs/images/iteration.svg" alt="第一轮只收藏两本同名书中的第一本，第二轮打开筛选后只显示它">
</p>

[查看完整书架教程](docs/playbook.md)　·　[换个对话继续](https://iphsiibl.github.io/vibecue/#single-handoff)

## 按需查找

[提示词全集](docs/prompts.md)　·　[开发工具箱](https://iphsiibl.github.io/vibecue/#tools)　·　[前端设计](https://iphsiibl.github.io/vibecue/#design)

<details>
<summary><strong>常用工具</strong>　遇到问题时从这里开始</summary>

- 需求说不清 → [提示词增强器](https://iphsiibl.github.io/vibecue/#enhance)
- AI 反复修不好 → [卡死急救箱](https://iphsiibl.github.io/vibecue/#rescue)
- 只想改一个地方 → [精准修改助手](https://iphsiibl.github.io/vibecue/#scope)
- 想固定协作方式 → [Agent 行为预设](https://iphsiibl.github.io/vibecue/#presets)

[15 个工具的用法](docs/tools.md) · [书架排障示例](docs/toolkit.md) · [前端设计指南](docs/frontend.md)

</details>

<details>
<summary><strong>项目实战</strong>　规划、开发、开源与复盘</summary>

**规划**

- [给项目起名](https://iphsiibl.github.io/vibecue/#single-name)
- [从用户困难里找下一个功能](https://iphsiibl.github.io/vibecue/#single-pain-points)
- [把零散想法存成 Markdown](https://iphsiibl.github.io/vibecue/#single-roadmap)

**开发**

- [从用户痛点到分批交付](https://iphsiibl.github.io/vibecue/#roadmap)
- [每做完一小步就提交](https://iphsiibl.github.io/vibecue/#single-checkpoints)
- [整理越来越多的功能入口](https://iphsiibl.github.io/vibecue/#single-navigation)
- [精简网页，保留原有功能](https://iphsiibl.github.io/vibecue/#single-ui-minimal)
- [网站与文档中英文适配](https://iphsiibl.github.io/vibecue/#bilingual)

**开源**

- [把本地项目首次放上 GitHub](https://iphsiibl.github.io/vibecue/#single-github-start)
- [精简 GitHub README](https://iphsiibl.github.io/vibecue/#single-readme-minimal)
- [把模糊截图换成清晰流程图](https://iphsiibl.github.io/vibecue/#single-diagram)
- [让 GitHub 仓库更容易上手](https://iphsiibl.github.io/vibecue/#showcase)

**复盘**

- [像新手一样试用整个网站](https://iphsiibl.github.io/vibecue/#single-first-visit)
- [把刚才的需求变成常用提示词](https://iphsiibl.github.io/vibecue/#single-extract)
- [从开发记录提炼提示词](https://iphsiibl.github.io/vibecue/#prompt-lab)

</details>

<details>
<summary><strong>提示词库与进度</strong>　复制、保存与分享</summary>

- 目前有 16 套工作流、65 个步骤和 43 条独立提示词。
- **复制原文** 只取模板。编辑后用 **预览全文** 核对内容再复制。
- 切换语言会保留进度和已保存的输入。中英文正文的修改分别保存。
- [项目空间](https://iphsiibl.github.io/vibecue/#projects)可以恢复已保存的快照。换设备前请导出 JSON。
- 工具草稿仅留在当前标签页。分享链接不含输入，导出文件可能包含私密内容。

</details>

## 本地运行与贡献

[本地运行](CONTRIBUTING.md#本地运行)　·　[贡献指南](CONTRIBUTING.md)　·　[路线图](ROADMAP.md)

[提议新场景](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)　·　[报告问题](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)
