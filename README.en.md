[简体中文](./README.md) · **English**

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en"><img src="assets/mark.svg" width="68" alt="VibeCue factory logo"></a>
</p>

<h1 align="center">VibeCue</h1>
<p align="center"><strong>A prompt factory for vibe coding, with a way to verify each step.</strong></p>
<p align="center">
  <a href="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml"><img alt="Bilingual content and behavior checks" src="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Iphsiibl/vibecue?color=ff561e"></a>
</p>
<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#start"><strong>Quick start ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/?lang=en"><strong>Open VibeCue ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#tools"><strong>Toolkit ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#design"><strong>Frontend design ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="docs/prompts.en.md">Copy prompts on GitHub</a>
  &nbsp; · &nbsp;
  <a href="docs/playbook.en.md">Walkthrough</a>
</p>

VibeCue turns your idea into a prompt you can paste into an AI coding assistant. It runs in your browser without an account or API key. Choose from **15 tools, 16 workflows, 65 steps, and 41 standalone prompts**.

## [New here? Start with one sentence ↗](https://iphsiibl.github.io/vibecue/?lang=en#start)

> I'd like a family chore tracker. When I check off “Take out the trash” and reload, it should stay checked. Tapping again should undo it.

1. Open [Quick start](https://iphsiibl.github.io/vibecue/?lang=en#start), choose **Build**, and enter the request above or select **Try example**. For an existing project, choose **Add a feature** or **Fix a bug**.
2. Select **Open first step**, then **Preview** to check the full prompt. Choose **Copy step**, paste the prompt into your preferred AI coding assistant, and send it. By default, the prompt asks for a plain-language explanation and a check you can try yourself.
3. Check the proposed features for version one. Select **Mark done** and send the next step in the same chat. Coding starts at step 3 of **Build**. Open the preview your assistant gives you, check off a chore, reload, and uncheck it.

[![Define a task and a test case, pick a prompt, build with AI, verify the result, and carry progress into the next round](docs/images/en/overview.svg)](https://iphsiibl.github.io/vibecue/?lang=en#start)

**Already have a site?** The [First-time user walkthrough](https://iphsiibl.github.io/vibecue/?lang=en#single-first-visit) asks your agent to try the site as a new visitor, fix issues, and retest. For feedback only, choose [Critique a page design](https://iphsiibl.github.io/vibecue/?lang=en#single-ui-review).

The [default site](https://iphsiibl.github.io/vibecue/) opens in Simplified Chinese. Switch languages in the header or inside a prompt. Your progress and inputs carry over. Edits to the English and Chinese prompt text are saved separately. [Download the bilingual Markdown collection](https://github.com/Iphsiibl/vibecue/releases/latest) for offline use.

## Reuse a lesson from your last project

VibeCue’s first README used full-screen captures. At smaller sizes the important details were hard to read. We drew two books with the same title to show how favoriting one changes the filtered list. That experience became [Replace a blurry screenshot with a diagram](https://iphsiibl.github.io/vibecue/?lang=en#single-diagram).

Have one instruction worth saving? Try [Turn my last request into a reusable prompt](https://iphsiibl.github.io/vibecue/?lang=en#single-extract). For several rounds of feedback, open [Turn project history into prompts](https://iphsiibl.github.io/vibecue/?lang=en#prompt-lab) and select **Try example**. Find the evidence, draft instructions, try another project, then save the result.

| What happened | Start with one task | Work through the steps |
| --- | --- | --- |
| You want to open source a project people can try | [Pick a name](https://iphsiibl.github.io/vibecue/?lang=en#single-name) · [Put it on GitHub](https://iphsiibl.github.io/vibecue/?lang=en#single-github-start) | [Make a GitHub project easy to try](https://iphsiibl.github.io/vibecue/?lang=en#showcase) |
| You have more ideas than one chat can hold | [Find user pain points](https://iphsiibl.github.io/vibecue/?lang=en#single-pain-points) · [Save ideas as Markdown](https://iphsiibl.github.io/vibecue/?lang=en#single-roadmap) | [From user pain points to delivery](https://iphsiibl.github.io/vibecue/?lang=en#roadmap) |
| More features and another language are coming | [Simplify navigation](https://iphsiibl.github.io/vibecue/?lang=en#single-navigation) · [Give text room to breathe](https://iphsiibl.github.io/vibecue/?lang=en#single-spacing) | [Localize a site and its docs](https://iphsiibl.github.io/vibecue/?lang=en#bilingual) |

For a longer build, put [Commit each verified change](https://iphsiibl.github.io/vibecue/?lang=en#single-checkpoints) before the task. Specify what stays local and which branch may receive pushes. VibeCue assembles the instructions. Your chosen coding assistant carries them out.

## Find the right tool for the task

Press <kbd>/</kbd> on the [homepage](https://iphsiibl.github.io/vibecue/?lang=en) and search for “make it pretty,” “keeps failing,” or “explain” to find relevant tools. Or choose a situation under **Find by issue**.

<table>
<tr><td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/?lang=en#rescue"><img src="assets/tools/rescue.svg" alt="AI rescue kit" width="96"><br><strong>AI rescue kit ↗</strong></a><p>Break a debugging loop with a test that distinguishes likely causes.</p></td>
<td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/?lang=en#enhance"><img src="assets/tools/enhance.svg" alt="Prompt enhancer" width="96"><br><strong>Prompt enhancer ↗</strong></a><p>Turn a rough request into concrete steps and acceptance checks.</p></td></tr>
<tr><td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/?lang=en#scope"><img src="assets/tools/scope.svg" alt="Precision edits" width="96"><br><strong>Precision edits ↗</strong></a><p>Specify what may change and what must keep working.</p></td>
<td width="50%" valign="top"><a href="https://iphsiibl.github.io/vibecue/?lang=en#presets"><img src="assets/tools/presets.svg" alt="Agent presets" width="96"><br><strong>Agent presets ↗</strong></a><p>Reuse one of eight working styles or opt out per task.</p></td></tr>
</table>

[Open the toolkit](https://iphsiibl.github.io/vibecue/?lang=en#tools) · [Follow one feature from first request to debugging](docs/toolkit.en.md) · [Product roadmap](ROADMAP.en.md)

### More tools by goal

| What you need | Open a tool |
| --- | --- |
| Plan a product | [Product interview](https://iphsiibl.github.io/vibecue/?lang=en#interview) · [Tech decisions](https://iphsiibl.github.io/vibecue/?lang=en#decision) · [UI polish](https://iphsiibl.github.io/vibecue/?lang=en#polish) · [Cost planner](https://iphsiibl.github.io/vibecue/?lang=en#cost) |
| Pick up a project | [Project memory](https://iphsiibl.github.io/vibecue/?lang=en#memory) · [Token optimizer](https://iphsiibl.github.io/vibecue/?lang=en#tokens) · [Agent teams](https://iphsiibl.github.io/vibecue/?lang=en#team) · [Git checkpoints](https://iphsiibl.github.io/vibecue/?lang=en#checkpoint) |
| Verify and ship | [Project health](https://iphsiibl.github.io/vibecue/?lang=en#audit) · [Acceptance checks](https://iphsiibl.github.io/vibecue/?lang=en#acceptance) · [Deployment guide](https://iphsiibl.github.io/vibecue/?lang=en#deploy) |

**Returning to a project?** Open [Projects](https://iphsiibl.github.io/vibecue/?lang=en#projects) to import a previous task or a snapshot you explicitly saved in this browser. Download JSON to resume on a different device, or export a focused Markdown file for your agent. See [all 15 tools in action](docs/tools.en.md), including log compression and a three-scenario cost estimate.

The tools prepare instructions for your coding agent. They do not run Git commands, change your project, or deploy it. The cost planner uses your own rates, with fictional data in the example.

## Want a better-looking page, but unsure what to change?

Open [Web design](https://iphsiibl.github.io/vibecue/?lang=en#design) and choose **Redesign**, **Build**, **Review**, or **Refine**. Pick one of six visual examples or let the assistant choose a direction based on your project. For a redesign, you can keep your existing brand.

Choose from seven common issues, such as **Crowded text** or **Unclear hierarchy**. Describe the page’s purpose and what must stay intact. Preview the prompt, then copy it to your coding agent.

```text
Improve the reading dialog. Four instructions run together, making it easy to lose your place.
Use the existing line breaks to form paragraphs. Increase paragraph spacing and keep the colors and copy action.
Test the same long passage at 1440px and 390px wide. Scroll to the end and confirm the last line is fully visible.
Check that the copied text still matches the original.
```

The [frontend design guide](docs/frontend.en.md) shows how to annotate a screenshot, design the first screen of a new site, and ask for a focused revision.

## Workflow or standalone prompt?

Choose a **workflow** when the next step depends on what you find, such as reproducing a bug before fixing and retesting it. Choose a **standalone prompt** for a single task like reviewing a diff or adding tests.

![Choose a workflow for dependent steps or a single prompt for a self-contained task](docs/images/en/choose.svg)

### Pick a workflow by goal

| Goal | Open a workflow | Bring one concrete example |
| --- | --- | --- |
| Turn an idea into a first release | [Build an MVP](https://iphsiibl.github.io/vibecue/?lang=en#mvp) | The first action a user should be able to complete |
| Extend an existing project | [Add a feature](https://iphsiibl.github.io/vibecue/?lang=en#feature) | A new behavior and an existing one to preserve |
| Fix a recurring bug | [Reproduce and fix a bug](https://iphsiibl.github.io/vibecue/?lang=en#debug) | The shortest reproduction, expected result, and actual result |
| Turn a sketch into a working page | [Build a responsive UI](https://iphsiibl.github.io/vibecue/?lang=en#ui) | A reference image, real copy, and target screen sizes |
| Start a site without a mockup | [Design a landing page](https://iphsiibl.github.io/vibecue/?lang=en#web-design) | A product photo and one action visitors should take |
| Fix a cluttered layout | [Redesign an existing page](https://iphsiibl.github.io/vibecue/?lang=en#ui-redesign) | A screenshot, the main obstacle, and an action to preserve |
| Make several screens feel consistent | [Unify a product’s UI](https://iphsiibl.github.io/vibecue/?lang=en#ui-system) | A reference page and matching components on other screens |
| Reduce technical debt | [Refactor in small steps](https://iphsiibl.github.io/vibecue/?lang=en#refactor) | Duplicated logic and behavior that must stay intact |
| Publish a static app | [Deploy a static site](https://iphsiibl.github.io/vibecue/?lang=en#release) | A host, base path, and build command |
| Add a language model to a product | [Integrate an AI feature](https://iphsiibl.github.io/vibecue/?lang=en#api) | A sanitized input, an acceptable output, and a cost limit |
| Investigate a slowdown | [Find the bottleneck](https://iphsiibl.github.io/vibecue/?lang=en#performance) | Data volume, steps to reproduce, and acceptable latency |
| Try out an interaction | [Prototype an interaction](https://iphsiibl.github.io/vibecue/?lang=en#creative) | One gesture and the feedback a user should see |

### Use a standalone prompt for a specific task

Select **Copy original** on a card for the unmodified template. To customize it, open the card and enter your task and constraints. Select **Edit** to change the wording, then **Done**. Choose **Preview** to check the assembled instructions before selecting **Copy prompt**.

| Situation | Try this prompt |
| --- | --- |
| You want to find where first-time visitors get stuck | [First-time user walkthrough](https://iphsiibl.github.io/vibecue/?lang=en#single-first-visit) |
| Your assistant keeps reading unrelated files | [Narrow the search](https://iphsiibl.github.io/vibecue/?lang=en#single-context) |
| You need to know what depends on a function | [Trace an unfamiliar module](https://iphsiibl.github.io/vibecue/?lang=en#single-trace) |
| The main flow works but edge cases remain | [Add boundary tests](https://iphsiibl.github.io/vibecue/?lang=en#single-tests) |
| The conversation is too long to continue | [Prepare a handoff](https://iphsiibl.github.io/vibecue/?lang=en#single-handoff) |
| You want a final check before committing | [Review the diff](https://iphsiibl.github.io/vibecue/?lang=en#single-review) |

## Walk through an example

### 1 · Decide how to check the result

Open the [MVP workflow](https://iphsiibl.github.io/vibecue/?lang=en#mvp) and enter this as your task.

```text
Bookshelf · Keep favorites after a refresh
Readers can mark a book as a favorite and click again to remove it.
Refreshing the page should preserve their last choice.
Test with two books that have the same title but different IDs.
Marking one as a favorite must leave the other unchanged.
Reuse local storage. Leave accounts and cross-device sync out of the first release.
```

Select **Preview** to see the task, constraints, prompt, and selected preset together. Tips and placeholder text stay in VibeCue. Copy the step to your assistant and check the result before choosing **Mark done**. If you clicked too soon, **Undo** reopens the step you just completed and preserves your edits. **Copy all** copies the entire workflow.

### 2 · Continue verification in a new session

In the same conversation, simply copy the next step. Before switching assistants or starting a new chat, use the [handoff prompt](https://iphsiibl.github.io/vibecue/?lang=en#single-handoff) to summarize progress. Paste the summary into the next step’s handoff field.

![Trim repeated logs and carry the goal, constraints, files, decisions, results, and next step into a fresh chat](docs/images/en/handoff.svg)

Suppose the duplicate-title test passed and the browser check is still pending. Here’s a handoff you could use.

```text
Favorites use book IDs and local storage. Start in src/books/favorites.ts.
The unit test for toggling two books with the same title independently passed.
Try favorite → refresh → remove → refresh in a browser.
Check that both refreshes preserve the last choice.
```

### 3 · Start the next round

Once favorites work, readers ask for a “Favorites only” toggle. Choose **Follow-up** and describe how the new filter should interact with search and sorting. VibeCue starts a new round using the feature workflow. You can reopen earlier rounds from the round selector.

![In round one, mark one of two same-title books as a favorite. In round two, the filter shows only that book.](docs/images/en/iteration.svg)

Next, test search and filtering with two different titles. Mark books A and B as favorites, search for A, then enable the toggle. Only A should appear. Remove A from favorites and check for an empty list. Clear the search and verify that only B appears.

## Pick up where you left off

- **Task and constraints** accompany every step in the round.
- **Handoff notes** travel with their own step. Edit the previous goal before carrying it into the next round to keep the context short.
- **Shared links** open the template in the selected language. They contain no project details.
- **Markdown exports** include all rounds on the card, prompt edits in the selected language, and completion status. Check the file for private details before sharing.
- **This tab** keeps drafts for Quick start, the toolkit, and web design. To keep a project record, open [Project memory](https://iphsiibl.github.io/vibecue/?lang=en#memory) and select **Save snapshot** or export JSON.
- **This browser** stores tasks, progress, bookmarks, history, default presets, and saved snapshots. Pick up a task from **Recent**. Records do not sync automatically across devices.

Clearing site data removes your records. You can also select **Clear local data** in the [guide](https://iphsiibl.github.io/vibecue/?lang=en#guide). Keep API keys, production credentials, and personal data out of your prompts.

## Run locally and contribute

You can [suggest a use case](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml), [report a bug](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml), or [contribute a prompt](CONTRIBUTING.md#contributing-to-vibecue). If a step saved you a round of revisions, consider starring the repo or sharing its template link with a teammate.

The site uses HTML, CSS, and JavaScript modules. It needs no build step or front-end dependencies. With Python 3 installed, run the following commands.

```sh
git clone https://github.com/Iphsiibl/vibecue.git
cd vibecue
python -m http.server 5173 --bind 127.0.0.1
```

Open the local site in [English](http://127.0.0.1:5173/?lang=en) or [Simplified Chinese](http://127.0.0.1:5173/). GitHub Pages serves the root of the `main` branch.

| Area | Files |
| --- | --- |
| Workflows | [English](data/flows.en.js) · [Simplified Chinese](data/flows.js) |
| Standalone prompts | [English](data/singles.en.js) · [Simplified Chinese](data/singles.js) |
| Language switching and category names | [i18n.js](i18n.js) |
| Quick start and tool suggestions | [start.js](start.js) · [finder.js](finder.js) · [jump.js](jump.js) |
| Search, prompt assembly, progress, and export | [library.js](library.js) |
| Catalog, workspace, and browser storage | [app.js](app.js) · [workspace.js](workspace.js) · [storage.js](storage.js) |
| Toolkit and preferences | [toolkit.js](toolkit.js) · [toolkit.css](toolkit.css) · [presets.js](data/presets.js) |
| Design and illustration | [styles.css](styles.css) · [workspace.css](workspace.css) · [Illustration prompt](docs/illustration.md) |

Keep each English entry paired with its Chinese counterpart using the same stable, unique `id`. Keep workflow steps in the same order so progress carries over. Put a realistic task in `example`, usage advice in `tip`, and the copyable instructions in `prompt`. Give every step a result the user can verify.

Run the content, behavior, and storage tests with Node.js 22 or later.

```sh
node scripts/catalog.js --check
node --test
```

Optional browser tests use Python and Playwright. They default to installed Edge on Windows and Playwright Chromium elsewhere. Set `BROWSER_CHANNEL` to select a browser or `VIBECUE_URL` to test a deployed site. Include a trailing slash in the site URL.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
python tests/toolkit_browser.py
python tests/roadmap_browser.py
python tests/newcomer_browser.py
python tests/lessons_browser.py
```

The tests use isolated sessions and a mock clipboard to check language switching, saved drafts, copied text, handoffs, persistence across reloads, exports, and clearing records. See the [playbook](docs/playbook.en.md) for more examples and the reasoning behind the prompts.
