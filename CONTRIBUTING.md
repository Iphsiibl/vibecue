# 参与 VibeCue

[English](#contributing-to-vibecue) · [本地运行](#本地运行) · [修改提示词](#修改提示词) · [同步与验证](#同步与验证)

有新场景可以[提议提示词或工作流](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)。发现异常可以[报告问题](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)。中英文任选其一。请先从示例、日志和截图中移除密钥、项目私密信息和个人资料。

## 本地运行

安装 Git 和 Node.js 24.2 或更高版本。网页使用原生 HTML、CSS 和 JavaScript 模块，无需构建或安装依赖。

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
npm start
```

也可在仓库根目录运行 `node server/index.mjs`。打开本地[中文版](http://127.0.0.1:5173/)或[英文版](http://127.0.0.1:5173/?lang=en)，或直接进入 [Bug 定位与修复](http://127.0.0.1:5173/#debug)。GitHub Pages 从 `main` 分支根目录发布静态站点。追问、回复分析和验收默认在浏览器中运行，无需密钥。

### 可选的 DeepSeek 复核

1. 在仓库根目录的 `.env` 设置 `DEEPSEEK_API_KEY` 和 `DEEPSEEK_MODEL`，然后重启服务。密钥仅供本机服务读取，请勿提交 `.env` 或将密钥写进前端。
2. 在本机 Bug 工作流的 **分析回复** 中展开 **用 DeepSeek 复核脱敏摘要**。单独填写可公开的摘要，移除个人信息、密钥、链接、私有路径和代码。
3. 点 **同意并发送摘要** 后，本机服务才会把这段摘要、语言和步骤编号发给 DeepSeek，可能产生费用。GitHub Pages 版只提供本地规则。

粘贴的助手回复原文只在当前步骤临时显示。本轮问答、分析结果、引用片段和验收记录会保存在当前浏览器。清空原文后，已保存的分析仍在，可点 **清除分析**。导出或分享前请检查内容。

## 修改提示词

1. **选文件。** 独立提示词写在 [singles.js](data/singles.js) 和 [singles.en.js](data/singles.en.js)。工作流写在 [flows.js](data/flows.js) 和 [flows.en.js](data/flows.en.js)。

2. **对齐两种语言。** 在相同位置添加条目，共用同一 `id` 和中文 `category`。两版的字段、标签数量和步骤顺序应一致。新 `id` 仅用小写英文字母、数字和连字符，例如 `single-handoff`。保留已有标识、条目类型和步骤顺序，避免影响旧链接、收藏和进度。

3. **写一个能验证的例子。** 用 `example` 示范任务，用 `tip` 说明何时使用，在 `prompt` 里写清动作和可检查的结果。独立提示词直接写在条目中。工作流在 `steps` 中为每一步填写 `title`、`tip` 和 `prompt`，说明下一步要用到的结果。

4. **给新工作流配图。** 将插画保存为 `assets/flows/<id>.svg`，使用 `viewBox="0 0 144 108"`。中英文共用一张图。可以参考[定位 Bug 的插画](assets/flows/debug.svg)，用一两个物件表现任务。

5. **配一份可试用的案例。** 在 [cases.js](data/cases.js) 按工作流 `id` 填写中英文任务、约束、分步示例和验收方法，步骤与工作流逐一对应。在 [case-view.js](case-view.js) 注册本地演示。关闭预览应重置演示，保留用户原有的任务和进度。

<details>
<summary>其他源码位置</summary>

- 语言与分类 · [i18n.js](i18n.js)
- 新手起步、需求匹配与带入 · [start.js](start.js) · [finder.js](finder.js) · [discovery.js](discovery.js)
- 继续任务与进度恢复 · [jump.js](jump.js) · [storage.js](storage.js)
- Bug 追问、回复分析与验收 · [bug-rules.js](data/bug-rules.js) · [bug-review.js](bug-review.js) · [bug-checks.js](bug-checks.js) · [本机服务](server/index.mjs)
- 搜索、拼接、进度与导出 · [library.js](library.js)
- 目录、工作区与存储 · [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js)
- 工具箱与预设 · [toolkit.js](toolkit.js) · [toolkit.css](toolkit.css) · [presets.js](data/presets.js)
- 设计与插画 · [styles.css](styles.css) · [workspace.css](workspace.css) · [工厂插画生成提示词](docs/illustration.md)

</details>

## 同步与验证

修改提示词后，在仓库根目录运行 `node scripts/catalog.js`，将生成的两版文档一起提交。用 Node.js 24.2 或更高版本检查目录、内容、交互逻辑和存储。

```sh
node scripts/catalog.js --check
node --test
```

<details>
<summary>可选的浏览器测试</summary>

测试默认启动临时本地站点，用独立会话和模拟剪贴板检查中英文切换、复制、草稿与进度、跨轮交接、导出和清除记录。修改 Bug 工作流时，运行最后三项检查同名书练习、追问、回复分析和实际验收。最后一项使用模拟模型服务，无需真实密钥。

1. 安装 Python 3，运行 `python -m pip install playwright` 安装 Playwright。Windows 默认使用已安装的 Edge。其他平台请运行 `python -m playwright install chromium` 安装默认浏览器。
2. 如需更换浏览器，设置 `BROWSER_CHANNEL`。如需测试已部署的站点，将 `VIBECUE_URL` 设为以斜杠结尾的站点地址。
3. 从仓库根目录运行需要的测试。

```sh
python tests/browser.py
python tests/toolkit_browser.py
python tests/roadmap_browser.py
python tests/newcomer_browser.py
python tests/lessons_browser.py
python tests/discovery_browser.py
python tests/cases_browser.py
python tests/bug_demo_browser.py
python tests/bug_browser.py
python tests/bug_model_browser.py
```

</details>

提交 PR 时简述用途、验证结果和未覆盖的情况。页面改动请核对中英文显示和复制内容。更多示例见[实战指南](docs/playbook.md)。

---

# Contributing to VibeCue

[简体中文](#参与-vibecue) · [Run locally](#run-locally) · [Editing prompts](#editing-prompts) · [Syncing and testing](#syncing-and-testing)

[Suggest a prompt or workflow](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml) or [report a bug](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml) in English or Chinese. Remove secrets, private project details, and personal data from examples, logs, and screenshots.

## Run locally

Install Git and Node.js 24.2 or later. The site uses HTML, CSS, and JavaScript modules with no build step or dependencies to install.

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
npm start
```

You can also run `node server/index.mjs` from the repository root. Open the local site in [English](http://127.0.0.1:5173/?lang=en) or [Simplified Chinese](http://127.0.0.1:5173/), or go straight to [Find and fix a bug](http://127.0.0.1:5173/?lang=en#debug). GitHub Pages publishes the static site from the root of the `main` branch. Follow-up questions, reply analysis, and checks run in the browser by default without an API key.

### Optional DeepSeek review

1. Set `DEEPSEEK_API_KEY` and `DEEPSEEK_MODEL` in `.env` at the repository root, then restart the server. The key belongs on the local server. Keep it out of front-end code and never commit `.env`.
2. In the local bug workflow, expand **Review a sanitized summary with DeepSeek**. Write a separate summary suitable for sharing. Remove personal data, secrets, URLs, private paths, and code.
3. When you select **Agree and send summary**, the local server sends only that summary, the language, and the step number to DeepSeek. Charges may apply. The GitHub Pages site uses local rules only.

The pasted reply is temporary and appears only in the current step. The browser saves the round's questions and answers, analysis, quoted excerpts, and check results. Clearing the original text leaves the analysis in place. Select **Clear review** to remove it. Check contents before exporting or sharing.

## Editing prompts

1. **Choose the files.** Standalone prompts live in [singles.js](data/singles.js) and [singles.en.js](data/singles.en.js). Workflows live in [flows.js](data/flows.js) and [flows.en.js](data/flows.en.js).

2. **Match both languages.** Add entries at the same position, sharing an `id` and a Chinese `category` key. Match the fields, tag count, and step order. Use lowercase letters, numbers, and hyphens for new IDs, such as `single-handoff`. Keep existing IDs, entry types, and step order stable to preserve links, bookmarks, and progress.

3. **Give a testable example.** Use `example` for a realistic task, `tip` for when to use it, and `prompt` for the action and a result readers can check. Put these directly on a standalone entry. For workflows, give each item in `steps` a `title`, `tip`, and `prompt`. Specify what the next step will need.

4. **Illustrate new workflows.** Save one illustration for both languages at `assets/flows/<id>.svg` with `viewBox="0 0 144 108"`. Use one or two objects to show the task, as in the [debugging illustration](assets/flows/debug.svg).

5. **Add an interactive example.** In [cases.js](data/cases.js), use the workflow `id` to add a task, constraints, a walkthrough and a check in both languages. Match each step to its workflow step. Register the local demo in [case-view.js](case-view.js). Closing the preview should reset the demo and preserve the user's task and progress.

<details>
<summary>Other source files</summary>

- Language and categories · [i18n.js](i18n.js)
- Quick start, suggestions and request entry · [start.js](start.js) · [finder.js](finder.js) · [discovery.js](discovery.js)
- Resuming tasks · [jump.js](jump.js) · [storage.js](storage.js)
- Bug follow-ups, reply analysis, and verification · [bug-rules.js](data/bug-rules.js) · [bug-review.js](bug-review.js) · [bug-checks.js](bug-checks.js) · [Local server](server/index.mjs)
- Search, prompt assembly, progress, and exports · [library.js](library.js)
- Catalog, workspace, and storage · [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js)
- Toolkit and presets · [toolkit.js](toolkit.js) · [toolkit.css](toolkit.css) · [presets.js](data/presets.js)
- Design and artwork · [styles.css](styles.css) · [workspace.css](workspace.css) · [Illustration prompt](docs/illustration.md)

</details>

## Syncing and testing

After editing prompts, run `node scripts/catalog.js` from the repository root and commit both generated catalogs. Use Node.js 24.2 or later to check the catalogs, content, behavior, and storage.

```sh
node scripts/catalog.js --check
node --test
```

<details>
<summary>Optional browser tests</summary>

The tests start a temporary local site by default. They use isolated sessions and a mock clipboard to check language switching, copied text, drafts, saved progress, handoffs, exports, and clearing records. For changes to the bug workflow, run the last three scripts below to check the bookshelf exercise, follow-up questions, reply analysis, and verification. The final test uses a mock provider and needs no API key.

1. Install Python 3 and run `python -m pip install playwright`. Windows uses installed Edge by default. On other platforms, run `python -m playwright install chromium` for the default browser.
2. Set `BROWSER_CHANNEL` to select another browser. To test a deployed site, set `VIBECUE_URL` to the site URL with a trailing slash.
3. Run the relevant tests from the repository root.

```sh
python tests/browser.py
python tests/toolkit_browser.py
python tests/roadmap_browser.py
python tests/newcomer_browser.py
python tests/lessons_browser.py
python tests/discovery_browser.py
python tests/cases_browser.py
python tests/bug_demo_browser.py
python tests/bug_browser.py
python tests/bug_model_browser.py
```

</details>

In your pull request, describe the use case, checks you ran, and anything still unverified. For UI changes, check the interface and copied text in both languages. See the [playbook](docs/playbook.en.md) for more examples.
