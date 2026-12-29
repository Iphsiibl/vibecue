[简体中文](./README.md)　·　**English**

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en"><img src="assets/mark.svg" width="64" alt="VibeCue factory logo"></a>
</p>

<h1 align="center">VibeCue</h1>

<p align="center"><strong>A prompt library for vibe coding</strong></p>
<p align="center">Find your problem, copy a prompt and paste it into your AI coding chat.</p>

<p align="center">
  <a href="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml"><img alt="Bilingual content and behavior checks" src="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Iphsiibl/vibecue?color=ff561e"></a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en"><strong>Library</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#start">Quick start</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest">Download</a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#start"><img src="docs/images/en/overview.svg" alt="Describe the goal, choose a prompt, build with AI, and check the result before the next change"></a>
</p>

## Your first prompt

Open the [library](https://iphsiibl.github.io/vibecue/?lang=en), find a prompt that fits your problem and select **Copy original**. Paste it into the chat where you discussed the issue.

Or type “I clicked Save once and got two records” and select **Copy with request** on the suggestion. This copies your words and the original prompt together, leaving saved drafts out. Open a title to preview or edit.

Use a [read-only review](https://iphsiibl.github.io/vibecue/?lang=en#single-review) to check a fix. For step-by-step guidance, switch to **Workflows** or open [Quick start](https://iphsiibl.github.io/vibecue/?lang=en#start).

No sign-in or API key required. Search suggestions run locally and your progress stays in this browser.

## Start with your own request

- On the [homepage](https://iphsiibl.github.io/vibecue/?lang=en), type “Add a favorites filter to my bookshelf and keep title search.” Select **Extend an existing app** to fill in the task with your words.
- Want to try the filter first? Select **Example** on the suggested workflow and toggle **Favorites only**. Choose **Use my request** to keep your words or **Use example** to bring in the sample task, constraints and checks. Select **Choose a template** to browse other workflows.
- **Resume** returns to the last unfinished round and step you worked on. Browsing other templates or previewing examples keeps your place.

## One app, three examples

Choose a title and paste the example under “What should the AI do?” You can also send it directly to your assistant.

### 01　[Build a bookshelf](https://iphsiibl.github.io/vibecue/?lang=en#mvp)

```text
Build a searchable bookshelf.
Tap a star to save a favorite.
Tap again to remove the star.
Keep stars after a refresh.
```

### 02　[Fix the extra star](https://iphsiibl.github.io/vibecue/?lang=en#debug)

```text
Two books share a title.
They have different IDs.
I star one. Both light up.
Fix it so only one lights up.
```

### 03　[Add a favorites filter](https://iphsiibl.github.io/vibecue/?lang=en#feature)

```text
Add a “Favorites only” switch.
Keep search and sorting.
When on, show only favorites
that match the search.
```

<p align="center">
  <img src="docs/images/en/iteration.svg" alt="Save one of two books with the same title, then filter the list to show just that book">
</p>

[Full walkthrough](docs/playbook.en.md)　·　[Switch chats](https://iphsiibl.github.io/vibecue/?lang=en#single-handoff)

## Explore VibeCue

[All prompts](docs/prompts.en.md)　·　[Toolkit](https://iphsiibl.github.io/vibecue/?lang=en#tools)　·　[Web design](https://iphsiibl.github.io/vibecue/?lang=en#design)

<details>
<summary><strong>Common problems</strong> · Find a tool</summary>

- Unclear request → [Prompt enhancer](https://iphsiibl.github.io/vibecue/?lang=en#enhance)
- Repeated failed fixes → [AI rescue kit](https://iphsiibl.github.io/vibecue/?lang=en#rescue)
- Changes outside the task → [Precision edits](https://iphsiibl.github.io/vibecue/?lang=en#scope)
- Repeating your preferences → [Agent presets](https://iphsiibl.github.io/vibecue/?lang=en#presets)

[All 15 tools](docs/tools.en.md) · [Troubleshoot the bookshelf](docs/toolkit.en.md) · [Web design guide](docs/frontend.en.md)

</details>

<details>
<summary><strong>Role play</strong> · Try the product with Computer Use before fixing it</summary>

Choose **Find by issue → Role play** on the homepage or search for **computer-use**. Copy a prompt into a coding assistant that can operate your interface. It works through a task with test data, logs issues along the way, then makes fixes and repeats the same steps.

| Choose a role | What to check |
| --- | --- |
| [Front-end designer](https://iphsiibl.github.io/vibecue/?lang=en#single-design-tour) | Can you spot the main action on every page at desktop and phone widths? |
| [Business lead](https://iphsiibl.github.io/vibecue/?lang=en#single-business-demo) | In a company-wide demo, can both sides see the result of a handoff? |
| [Operations specialist](https://iphsiibl.github.io/vibecue/?lang=en#single-ops-shift) | Which steps keep repeating as you process five items? |
| [Support agent](https://iphsiibl.github.io/vibecue/?lang=en#single-support-recovery) | Can users find their submission after closing the page and avoid duplicates? |
| [Keyboard user](https://iphsiibl.github.io/vibecue/?lang=en#single-keyboard) | Can you correct an error, close a dialog, and continue without a mouse? |
| [Data analyst](https://iphsiibl.github.io/vibecue/?lang=en#single-data-check) | Which missing or extra record explains a mismatch between the total and the details? |

To adapt a prompt, give the new role a concrete task and a visible sign of success. For example, “You’re a librarian. Check out the second of two copies with the same title. After a refresh, the first should still be available and the second on loan.”

</details>

<details>
<summary><strong>Project prompts</strong> · Plan to release</summary>

**Plan**

- [Name your project](https://iphsiibl.github.io/vibecue/?lang=en#single-name)
- [Find the next feature in user friction](https://iphsiibl.github.io/vibecue/?lang=en#single-pain-points)
- [Save ideas as Markdown](https://iphsiibl.github.io/vibecue/?lang=en#single-roadmap)

**Build**

- [Turn feedback into a delivery plan](https://iphsiibl.github.io/vibecue/?lang=en#roadmap)
- [Commit each verified change](https://iphsiibl.github.io/vibecue/?lang=en#single-checkpoints)
- [Simplify navigation as features grow](https://iphsiibl.github.io/vibecue/?lang=en#single-navigation)
- [Simplify a page without losing features](https://iphsiibl.github.io/vibecue/?lang=en#single-ui-minimal)
- [Localize the site and its docs](https://iphsiibl.github.io/vibecue/?lang=en#bilingual)

**Publish**

- [Put a local project on GitHub](https://iphsiibl.github.io/vibecue/?lang=en#single-github-start)
- [Simplify a GitHub README](https://iphsiibl.github.io/vibecue/?lang=en#single-readme-minimal)
- [Replace a blurry screenshot with a diagram](https://iphsiibl.github.io/vibecue/?lang=en#single-diagram)
- [Make a GitHub project easy to try](https://iphsiibl.github.io/vibecue/?lang=en#showcase)

**Review**

- [Try the site as a first-time user](https://iphsiibl.github.io/vibecue/?lang=en#single-first-visit)
- [Turn one request into a reusable prompt](https://iphsiibl.github.io/vibecue/?lang=en#single-extract)
- [Turn project history into prompts](https://iphsiibl.github.io/vibecue/?lang=en#prompt-lab)

</details>

<details>
<summary><strong>Library and progress</strong> · Save and share</summary>

- The library includes 16 workflows, 65 steps, and 49 standalone prompts.
- **Copy original** copies the template. Use **Preview** to check your edits before copying.
- Switching languages keeps your inputs and progress. Prompt edits are saved separately in each language.
- Restore snapshots in [Projects](https://iphsiibl.github.io/vibecue/?lang=en#projects). Export JSON before switching devices.
- Tool drafts stay in this tab. Shared links omit your inputs. Exported files may include private information.

</details>

## Run locally and contribute

[Setup](CONTRIBUTING.md#run-locally)　·　[Contribute](CONTRIBUTING.md#contributing-to-vibecue)　·　[Roadmap](ROADMAP.en.md)

[Suggest a prompt](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)　·　[Report a bug](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)
