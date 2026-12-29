**简体中文**　·　[English](./README.en.md)

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/"><img src="assets/mark.svg" width="64" alt="VibeCue 工厂标志"></a>
</p>

<h1 align="center">VibeCue</h1>

<p align="center"><strong>Vibe Coding 提示词工厂</strong></p>
<p align="center">找到你遇到的问题，复制提示词，带回原来的 AI 编程对话。</p>

<p align="center">
  <a href="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml"><img alt="双语内容与逻辑测试" src="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest"><img alt="最新版本" src="https://img.shields.io/github/v/release/Iphsiibl/vibecue?color=ff561e"></a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/"><strong>浏览提示词库</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/#start">新手起步</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest">离线下载</a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/#start"><img src="docs/images/overview.svg" alt="写下目标，选择提示词，交给 AI 开发，检查结果后继续迭代"></a>
</p>

## 第一次使用

打开[提示词库](https://iphsiibl.github.io/vibecue/)，找到符合当前问题的独立提示词，点 **复制原文**，粘贴到正在讨论这个问题的 AI 对话中。

也可以输入「点一次保存，列表多了两条记录」，在推荐中点 **带上需求复制**。这会把你的原话和模板正文一起复制，不会混入以前的草稿。想先看全文或编辑，点标题。

想先核对 AI 有没有修好，用[只读复查](https://iphsiibl.github.io/vibecue/#single-review)。需要逐步操作时，切换到 **工作流** 或打开[新手起步](https://iphsiibl.github.io/vibecue/#start)。

免登录，无需密钥。搜索推荐在本地完成，进度保存在浏览器。

## 用自己的需求试一次

- 在[首页](https://iphsiibl.github.io/vibecue/)输入「给我的书架加一个只看收藏的开关，保留搜索」。点 **现有项目新增功能**，这句话会自动填入「想让 AI 做什么？」。
- 想先试试效果？在推荐结果点 **查看案例**，试着切换「只看收藏」。点 **用我的需求** 保留原话，或点 **带入案例** 使用示例任务、约束和验收方法。也可以点 **自己选模板** 浏览其他工作流。
- 下次点 **继续任务**，回到最近编辑或推进的未完成轮次和步骤。浏览其他模板或预览案例不会改变这个位置。

## 三个示例，做一个小书架

点开标题，把示例填进「想让 AI 做什么？」。也可以直接复制给助手。

### 01　[从零做一个书架](https://iphsiibl.github.io/vibecue/#mvp)

```text
做一个能按书名搜索的网页书架。
点星标收藏，再点一次取消。
刷新后保留收藏。
```

### 02　[修复同名书的收藏错误](https://iphsiibl.github.io/vibecue/#debug)

```text
两本书同名，编号不同。
点第一本的星标，两本都亮了。
请修好它，确认只有第一本亮。
```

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
<summary><strong>角色代入</strong>　让 AI 用 Computer Use 先体验，后优化</summary>

在首页点 **按问题找 → 角色代入**，或搜索 **computer-use**。选一个角色，复制到能实际操作项目界面的编程助手中。助手会用测试数据走完任务，途中只记问题，结束后再修复，按原路径复测。

| 选择角色 | 看哪一步 |
| --- | --- |
| [前端设计师](https://iphsiibl.github.io/vibecue/#single-design-tour) | 逐页试用桌面和窄屏界面，换页后还能一眼找到主操作吗？ |
| [业务负责人](https://iphsiibl.github.io/vibecue/#single-business-demo) | 向全公司演示一笔业务，交接后双方都看得到结果吗？ |
| [一线运营](https://iphsiibl.github.io/vibecue/#single-ops-shift) | 连续处理五条待办，哪一步总要重复做？ |
| [客服专员](https://iphsiibl.github.io/vibecue/#single-support-recovery) | 提交后关了页面，怎样查结果、避免重复提交？ |
| [键盘用户](https://iphsiibl.github.io/vibecue/#single-keyboard) | 不用鼠标能纠正错误、关闭弹窗并继续吗？ |
| [数据分析师](https://iphsiibl.github.io/vibecue/#single-data-check) | 总数和明细不一致，究竟多算或漏算了哪条？ |

换个角色时，把职责、具体任务和能证明完成的结果一起写进提示词。例如「你是图书管理员，试着把两本同名书中的第二本借出去。刷新后，第一本仍可借，第二本显示已借出。」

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

- 目前有 16 套工作流、65 个步骤和 49 条独立提示词。
- **复制原文** 只取模板。编辑后用 **预览全文** 核对内容再复制。
- 切换语言会保留进度和输入。中英文正文的修改分别保存。
- [项目空间](https://iphsiibl.github.io/vibecue/#projects)可以恢复已保存的快照。换设备前请导出 JSON。
- 工具草稿仅留在当前标签页。分享链接不含输入，导出文件可能包含私密内容。

</details>

## 本地运行与贡献

[本地运行](CONTRIBUTING.md#本地运行)　·　[贡献指南](CONTRIBUTING.md)　·　[路线图](ROADMAP.md)

[提议新场景](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)　·　[报告问题](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)
