# 参与 VibeCue

[English](#contributing-to-vibecue) · [本地运行](#本地运行) · [修改提示词](#修改提示词) · [同步与验证](#同步与验证)

有新场景可以[提议提示词或工作流](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)。发现异常可以[报告问题](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)。中英文任选其一。请先从示例、日志和截图中移除密钥、项目私密信息和个人资料。

## 本地运行

安装 Git 和 Python 3 后运行以下命令。网页使用原生 HTML、CSS 和 JavaScript 模块，无需构建或安装前端依赖。

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
python -m http.server 5173 --bind 127.0.0.1
```

打开本地[中文版](http://127.0.0.1:5173/)或[英文版](http://127.0.0.1:5173/?lang=en)。正式站点由 GitHub Pages 从 `main` 分支根目录发布。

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
- 搜索、拼接、进度与导出 · [library.js](library.js)
- 目录、工作区与存储 · [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js)
- 工具箱与预设 · [toolkit.js](toolkit.js) · [toolkit.css](toolkit.css) · [presets.js](data/presets.js)
- 设计与插画 · [styles.css](styles.css) · [workspace.css](workspace.css) · [工厂插画生成提示词](docs/illustration.md)

</details>

## 同步与验证

修改提示词后，在仓库根目录运行 `node scripts/catalog.js`，将生成的两版文档一起提交。用 Node.js 22 或更新版本检查目录、内容、交互逻辑和存储。

```sh
node scripts/catalog.js --check
node --test
```

<details>
<summary>可选的浏览器测试</summary>

测试默认启动临时本地站点，用独立会话和模拟剪贴板检查中英文切换、复制、草稿与进度、跨轮交接、导出和清除记录。修改搜索或案例时，另跑下方最后两项，检查需求带入、案例预览和继续任务。

1. 运行 `python -m pip install playwright` 安装 Playwright。Windows 默认使用已安装的 Edge。其他平台请运行 `python -m playwright install chromium` 安装默认浏览器。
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
```

</details>

提交 PR 时简述用途、验证结果和未覆盖的情况。页面改动请核对中英文显示和复制内容。更多示例见[实战指南](docs/playbook.md)。

---

# Contributing to VibeCue

[简体中文](#参与-vibecue) · [Run locally](#run-locally) · [Editing prompts](#editing-prompts) · [Syncing and testing](#syncing-and-testing)

[Suggest a prompt or workflow](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml) or [report a bug](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml) in English or Chinese. Remove secrets, private project details, and personal data from examples, logs, and screenshots.

## Run locally

With Git and Python 3 installed, run the commands below. The site uses HTML, CSS, and JavaScript modules with no build step or front-end dependencies.

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
python -m http.server 5173 --bind 127.0.0.1
```

Open the local site in [English](http://127.0.0.1:5173/?lang=en) or [Simplified Chinese](http://127.0.0.1:5173/). GitHub Pages publishes the live site from the root of the `main` branch.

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
- Search, prompt assembly, progress, and exports · [library.js](library.js)
- Catalog, workspace, and storage · [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js)
- Toolkit and presets · [toolkit.js](toolkit.js) · [toolkit.css](toolkit.css) · [presets.js](data/presets.js)
- Design and artwork · [styles.css](styles.css) · [workspace.css](workspace.css) · [Illustration prompt](docs/illustration.md)

</details>

## Syncing and testing

After editing prompts, run `node scripts/catalog.js` from the repository root and commit both generated catalogs. Use Node.js 22 or later to check the catalogs, content, behavior, and storage.

```sh
node scripts/catalog.js --check
node --test
```

<details>
<summary>Optional browser tests</summary>

The tests start a temporary local site by default. They use isolated sessions and a mock clipboard to check language switching, copied text, drafts, saved progress, handoffs, exports, and clearing records. For changes to search or examples, run the last two scripts below to check request entry, previews and resuming tasks.

1. Run `python -m pip install playwright`. Windows uses installed Edge by default. On other platforms, run `python -m playwright install chromium` for the default browser.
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
```

</details>

In your pull request, describe the use case, checks you ran, and anything still unverified. For UI changes, check the interface and copied text in both languages. See the [playbook](docs/playbook.en.md) for more examples.
