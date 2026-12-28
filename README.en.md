[简体中文](./README.md)　·　**English**

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en"><img src="assets/mark.svg" width="64" alt="VibeCue factory logo"></a>
</p>

<h1 align="center">VibeCue</h1>

<p align="center"><strong>A prompt library for vibe coding</strong></p>
<p align="center">Turn an idea into steps your AI coding assistant can follow and you can check.</p>

<p align="center">
  <a href="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml"><img alt="Bilingual content and behavior checks" src="https://github.com/Iphsiibl/vibecue/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Iphsiibl/vibecue?color=ff561e"></a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#start"><strong>Quick start</strong></a>
  &nbsp; · &nbsp;
  <a href="https://iphsiibl.github.io/vibecue/?lang=en">Library</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Iphsiibl/vibecue/releases/latest">Download</a>
</p>

<p align="center">
  <a href="https://iphsiibl.github.io/vibecue/?lang=en#start"><img src="docs/images/en/overview.svg" alt="Describe the goal, choose a prompt, build with AI, and check the result before the next change"></a>
</p>

## Your first prompt

1. Open [Quick start](https://iphsiibl.github.io/vibecue/?lang=en#start). Describe your goal or select **Try example**.

2. Select **Open first step** → **Copy step**. Send it to your AI coding assistant.

3. Check the result. When it matches your goal, select **Mark done**.

No sign-in or API key is required for everyday use. Search suggestions run locally and your progress stays in this browser.

## Start with your own request

- On the [homepage](https://iphsiibl.github.io/vibecue/?lang=en), type “Add a favorites filter to my bookshelf and keep title search.” Select **Extend an existing app** to fill in the task with your words.
- Want to try the filter first? Select **Example** on the suggested workflow and toggle **Favorites only**. Choose **Use my request** to keep your words or **Use example** to bring in the sample task, constraints and checks. Select **Choose a template** to browse other workflows.
- **Resume** returns to the last unfinished round and step you worked on. Browsing other templates or previewing examples keeps your place.

## One app, three examples

Choose a title and paste the example into the task field. You can also send it directly to your assistant.

### 01　[Build a bookshelf](https://iphsiibl.github.io/vibecue/?lang=en#mvp)

```text
Build a searchable bookshelf.
Tap a star to save a favorite.
Tap again to remove the star.
Keep stars after a refresh.
```

### 02　[Fix the extra star](https://iphsiibl.github.io/vibecue/?lang=en#debug)

```text
Two copies of The Little Prince have IDs 17 and 42.
I star 17 and both stars light up.
Only 17 should stay starred, even after reordering and refreshing.
```

**v1.7 · How do I know the fix works?**

1. In **Details**, answer the current question with a clue such as “It only happens after a title search.” Select **Save answer** to include it in this round's prompts, or skip it if unsure.
2. In **Review reply**, paste a sanitized assistant reply and select **Analyze locally**. If all it says is “Fixed. All tests passed,” check the missing evidence and send the assistant the suggested question with **Copy follow-up**.
3. In **Verify**, review the three checks and expected results. Try each one in your project and record what happened before rating it. If you star 17 and the star moves to 42 after sorting, choose **Failed** and **Copy follow-up**. Leave anything you haven't tried **Untested**.

Select **Retest a new build** when the next fix arrives. Rated checks move to **Previous observations**. You can also compare two fixes in the bookshelf exercise. Practice results stay separate from project checks.

<details>
<summary>Local analysis and optional DeepSeek review</summary>

On GitHub Pages, follow-up questions, reply analysis, and checks run in the browser. Pasted replies are temporary and only appear in the current step. The browser saves questions and answers, analysis, quoted excerpts, and check results. Remove sensitive information before pasting.

To use DeepSeek, [start the local Node server](CONTRIBUTING.md#run-locally). Write a separate summary suitable for sharing and remove sensitive details. Only when you select **Agree and send summary** will VibeCue send that summary, language, and step number to DeepSeek. Charges may apply.

</details>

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

- The library includes 16 workflows, 65 steps, and 43 standalone prompts.
- **Copy original** copies the template. Use **Preview** to check your edits before copying.
- Switching languages keeps your saved inputs and progress. Prompt edits are saved separately in each language.
- Restore snapshots in [Projects](https://iphsiibl.github.io/vibecue/?lang=en#projects). Export JSON before switching devices.
- Tool drafts stay in this tab. Shared links omit your inputs. Exported files may include private information.

</details>

## Run locally and contribute

[Setup](CONTRIBUTING.md#run-locally)　·　[Contribute](CONTRIBUTING.md#contributing-to-vibecue)　·　[Roadmap](ROADMAP.en.md)

[Suggest a prompt](https://github.com/Iphsiibl/vibecue/issues/new?template=prompt.yml)　·　[Report a bug](https://github.com/Iphsiibl/vibecue/issues/new?template=bug.yml)
