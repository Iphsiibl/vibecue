# 参与 VibeCue

[English](#contributing-to-vibecue)

有新场景可以[提议提示词或工作流](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)。发现异常可以[报告问题](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)。中英文任选其一。请先从示例、日志和截图中移除密钥、项目私密信息和个人资料。

## 修改提示词

| 类型 | 中文与英文源文件 | 内容结构 |
| --- | --- | --- |
| 独立提示词 | [中文](data/singles.js) · [英文](data/singles.en.js) | 在条目上直接写 `tip` 和 `prompt` |
| 工作流 | [中文](data/flows.js) · [英文](data/flows.en.js) | 在 `steps` 数组中逐步写 `title`、`tip` 和 `prompt` |

- 在两种语言的相同位置添加条目，保持字段、标签数量和步骤顺序一致。两版共用相同的 `id` 和中文 `category`，分类显示名称由 [i18n.js](i18n.js) 处理。
- 新 `id` 用小写英文字母、数字和连字符，例如 `single-handoff`。保留已有标识、条目类型和步骤顺序，让旧链接、收藏和进度继续有效。
- 在 `example` 中给出具体任务，在 `tip` 中说明适用时机。`prompt` 会直接复制给编程助手，请写清要做的事和可验证的结果。工作流每一步都要说明下一步能沿用什么。

## 同步与验证

在仓库根目录使用 Node.js 22 或更新版本。改动内容后运行第一条命令同步目录，提交时带上生成的文档。第二条命令运行测试。

```sh
node scripts/catalog.js
node --test
```

提交 PR 时简述用途、验证结果和未覆盖的情况。页面改动可参照 [README 的本地运行说明](README.md#本地运行与贡献)检查中英文显示和复制内容。

---

# Contributing to VibeCue

[Suggest a prompt or workflow](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml) or [report a bug](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml) in English or Chinese. Remove secrets, private project details, and personal data from examples, logs, and screenshots.

## Editing prompts

| Type | Paired source files | Structure |
| --- | --- | --- |
| Standalone prompt | [Chinese](data/singles.js) · [English](data/singles.en.js) | Put `tip` and `prompt` directly on the entry |
| Workflow | [Chinese](data/flows.js) · [English](data/flows.en.js) | Each item in `steps` has a `title`, `tip`, and `prompt` |

- Add entries at the same position in both languages. Match the fields, tag count, and step order. Both versions share an `id` and a Chinese `category` key. [i18n.js](i18n.js) handles the category labels.
- Choose a unique `id` using lowercase letters, numbers, and hyphens, such as `single-handoff`. Keep existing IDs, entry types, and step order stable so links, bookmarks, and saved progress still work.
- Use `example` for a realistic task and `tip` for when to use it. The user copies `prompt` directly into a coding assistant. Specify the action and a result they can verify. Each workflow step should leave the next one something useful to build on.

## Syncing and testing

Use Node.js 22 or later from the repository root. After content changes, run the first command to sync the catalog and include the generated docs in your change. The second command runs the tests.

```sh
node scripts/catalog.js
node --test
```

In your pull request, describe the use case, checks you ran, and anything still unverified. For UI changes, follow the [local setup instructions](README.en.md#run-locally-and-contribute) to check both languages and the copied text.
