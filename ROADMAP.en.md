# VibeCue product roadmap

[简体中文](ROADMAP.md) · **English** · [Back to the README](README.en.md) · [Open VibeCue](https://iphsiibl.github.io/vibecue/?lang=en)

> VibeCue — Your vibe coding toolkit. From your first idea to your first live product.

## Where to pick up next

Choose an open user problem from the table and follow its ID. Check the repository and recent releases for existing work. Keep IDs stable when priorities change. After shipping, record the version, entry point, actual test results, and remaining issues here.

- **Starting point** · v1.1 includes a bilingual library, workflows, follow-ups, past rounds, Markdown export, and a design studio. Some templates already address these needs. Each dedicated tool still needs its own acceptance checks.
- **Delivered** · v1.2 introduced the four essentials (01, 02, 03, 05). v1.3 brings all [15 tools](https://iphsiibl.github.io/vibecue/?lang=en#tools) together. Follow the [guide](docs/tools.en.md) to try each scenario.
- **Verified** · 82 Node tests, bilingual catalog checks, and 16 browser runs covering both languages at 1366×820 and 390×844. Browser tests use an isolated clipboard. Local layout checks also include screens as narrow as 320px.
- **Where to continue** · Gather real examples of failed tasks and improve the relevant ID. Verify whether a new chat can pick up the project with a shorter handoff. No reduction in model usage is assumed. Tool instructions are executed by the user's agent. Estimates depend on user-provided prices.
- **Principles** · Default to Simplified Chinese and keep English in sync. Run core features locally without sign-in or API keys. Ask for little up front and reveal options as needed. Let users preview, revise, copy, and reuse prompts. Keep chats, logs, and secrets out of shared URLs. VibeCue assembles instructions. The user's agent implements and verifies the work.
- **Priorities are provisional.** Estimates of frequency, frustration, and distinctiveness still need validation against usage data. These ideas have no committed delivery dates.

| ID | Priority | User problem | Direction | Status |
| --- | --- | --- | --- | --- |
| [01](#idea-01) | P0 | My agent keeps failing to fix a bug | AI rescue kit | [v1.2 · Open](https://iphsiibl.github.io/vibecue/?lang=en#rescue) |
| [02](#idea-02) | P0 | My request is vague | Prompt enhancer | [v1.2 · Open](https://iphsiibl.github.io/vibecue/?lang=en#enhance) |
| [03](#idea-03) | P0 | One change breaks five things | Precision edits | [v1.2 · Open](https://iphsiibl.github.io/vibecue/?lang=en#scope) |
| [04](#idea-04) | P0 | Repeated reading and explanations burn tokens | Token optimization | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#tokens) |
| [05](#idea-05) | P0 | I repeat my preferences every time | Agent presets | [v1.2 · Open](https://iphsiibl.github.io/vibecue/?lang=en#presets) |
| [06](#idea-06) | P0 | New chats forget decisions and progress | Project memory | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#memory) |
| [07](#idea-07) | P1 | My site looks generic and feels awkward | Distinctive design and usability | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#polish) |
| [08](#idea-08) | P1 | I can't turn an idea into requirements | Requirements interview | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#interview) |
| [09](#idea-09) | P1 | The app runs but is hard to maintain | Project health check | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#audit) |
| [10](#idea-10) | P1 | My agent says it's done. How can I tell? | Product acceptance | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#acceptance) |
| [11](#idea-11) | P1 | I might lose work because I don't know Git | Project checkpoints | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#checkpoint) |
| [12](#idea-12) | P1 | It works locally but breaks in production | Deployment and operations | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#deploy) |
| [13](#idea-13) | P2 | I can't judge technical advice | Decisions in plain language | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#decision) |
| [14](#idea-14) | P2 | Agents duplicate or overwrite work | Multi-agent coordination | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#team) |
| [15](#idea-15) | P2 | How much will the live product cost? | Cost planning | [v1.3 · Open](https://iphsiibl.github.io/vibecue/?lang=en#cost) |

## P0 · Solve recurring problems

<a id="idea-01"></a>
### 01 · AI rescue kit

- **Situations** · Three failed fixes, new bugs, unsupported success claims, repeated approaches, startup failures, an unknown breaking change, mounting complexity, or a chat handoff.
- **Design** · Capture reproduction steps, expected and actual behavior, and failed attempts. Pause speculative edits. Separate facts, hypotheses, and gaps. Run the smallest test that distinguishes possible causes before fixing, restoring, or handing off.
- **Check** · Try “favorites disappear on reload” in two modes. Diagnosis should locate the first discrepancy. Handoff should rule out failed approaches. Require reproduction and retest evidence before claiming success.

<a id="idea-02"></a>
### 02 · Prompt enhancer

- **Start** · Paste “Make this page look premium.” Preserve the request and add a goal, context, scope, standards, and acceptance criteria.
- **Design** · Offer project conventions, concise replies, clear outcomes, visual polish, token savings, rigorous checks, plain language, and staged work. Show what local rules add. Any future model-based rewrite needs explicit opt-in and a clear explanation of data use and cost.
- **Check** · Remove options individually and avoid duplicate instructions. Analysis-only requests stay read-only. If the task is empty, ask the user what they need.

<a id="idea-03"></a>
### 03 · Precision edits

- **Start** · “Change only this button to orange.” Identify allowed pages, components, and files, plus behavior to preserve.
- **Design** · Limit changes to the named feature. Protect styling, business logic, and database structure. Restrict dependencies, skip unrelated refactors, run regression checks, and list changed files. Explain the impact before expanding scope.
- **Check** · Change one button without affecting the global theme. Verify the new color, neighboring controls, and existing data.

<a id="idea-04"></a>
### 04 · Token optimization

- **Problem** · Agents reread whole repositories, repeat explanations, paste full logs, and lose track of the original goal.
- **Design** · Offer brief replies, selective reading, context summaries, handoffs, decision records, incremental changes, staged work, and agent roles. Explore independent controls for detail, autonomy, scope, and verification.
- **Check** · Compare the same task before and after compression. Preserve goals, constraints, relevant paths, rejected approaches and reasons, results, and next steps. Show character counts. Report token savings only with measured usage.

<a id="idea-05"></a>
### 05 · Agent presets

- **Choices** · Rapid prototyping, careful development, visual design, clean code, beginner guidance, token savings, strict review, and high autonomy.
- **Design** · Copy a preset separately, override it for one task, save a browser default, or turn it off. Task instructions take priority. Autonomy grants no additional permissions.
- **Check** · Test individual steps, full workflows, standalone prompts, the design studio, and toolkit. Attach the preset once per full workflow. Keep original copies unchanged and preserve the selection across languages.

<a id="idea-06"></a>
### 06 · Project memory

- **Problem** · New chats relearn the project, reopen decisions, drift from the visual style, or struggle to pick up another tool's work.
- **Design** · Maintain `AGENTS.md`, `CLAUDE.md`, `README.md`, and Markdown files under `docs/` as needed. Cover requirements, architecture, design system, decisions, progress, known issues, and next steps. Keep shared facts in one place. Start small projects with one handoff page.
- **Check** · A fresh chat should identify the goal, last verification, and next step from the entry point and essential files. Flag stale information and avoid loading every document each turn.

## P1 · Improve quality and ship

<a id="idea-07"></a>
### 07 · Distinctive design and usability

- **Available** · The [design studio](https://iphsiibl.github.io/vibecue/?lang=en#design) covers six styles, common issues, redesigns, new sites, reviews, and refinements. See the [design guide](docs/frontend.en.md).
- **Next** · Compare redacted current and reference images. Remove gratuitous cards, gradients, emoji, and decoration. Review hierarchy, real product imagery, Chinese typography, color roles, responsive layouts, consistency, motion, and shared design rules.
- **Check** · Compare identical content before and after on desktop and mobile. Test inactive buttons, intrusive dialogs, unclear next steps, loading and empty states, form recovery, undo after deletion, dark mode contrast, and keyboard access.

<a id="idea-08"></a>
### 08 · Requirements interview and planning

- **Start** · “I want a study planner for students.” Ask about the audience, trigger, core action, storage, and acceptance criteria.
- **Design** · Interview the user, break down reference products, narrow scope, prioritize the MVP, and check omissions. Ask only questions that affect scope. Produce a short product requirements document and a list of deferred work.
- **Check** · Define one working path and observable examples for normal use, empty data, and failure. Separate assumptions from confirmed facts.

<a id="idea-09"></a>
### 09 · Project health check

- **Coverage** · Structure, duplication, maintainability, technical debt, performance, data safety, tests, and documentation.
- **Design** · Start with a read-only review. Group findings into urgent fixes, near-term work, later improvements, and healthy areas. Include evidence, impact, a minimal recommendation, and a way to verify it.
- **Check** · Cite a file or reproducible behavior for each issue. Wait for the user to choose a finding before editing.

<a id="idea-10"></a>
### 10 · Product acceptance

- **Start** · A login screen exists. Can users actually sign in? Check placeholders, mock data, persistence after reload, errors, mobile behavior, and regressions.
- **Design** · Report feature, expectation, observation, evidence, and status. Distinguish verified, partially verified, untested, and failed. Give steps anyone can repeat.
- **Check** · Email delivery cannot pass without a configured service. Record the blocker and next step for every untested item.

<a id="idea-11"></a>
### 11 · Project checkpoints

- **Design** · Connect familiar actions to Git. Save progress with `commit`, experiment with `branch`, compare with `diff`, restore with `revert` where appropriate, combine with `merge`, publish with a tag and release, and back up remotely with `push`.
- **Check** · Inspect uncommitted work first. Explain impact, backup, and recovery. Keep two design alternatives on branches and restore a feature without losing other edits.

<a id="idea-12"></a>
### 12 · Deployment and operations

- **Coverage** · Platform choice, GitHub Pages, Vercel, Netlify, Cloudflare Pages, Docker, self-hosting, custom domains, and automated deployment.
- **Design** · Plan preflight checks, diagnosis, and rollback. Cover blank screens, environment variables, image paths, cross-origin requests, database connections, domains, 404s on reload, and stale builds.
- **Check** · After building, verify the live version, deep links, assets, and one real user journey. Redact logs.

## P2 · Make complex decisions easier

<a id="idea-13"></a>
### 13 · Technical decisions in plain language

- **Start** · Paste an agent's answer about frameworks, databases, server rendering, ORMs, or race conditions to generate follow-up questions.
- **Design** · Ask what it means, what it affects, how urgent it is, what could break, and which simple option to choose. Compare upkeep, costs, dependencies, migration risk, and unnecessary complexity.
- **Check** · Give one recommendation and conditions that would change it. Delegate low-risk details. Seek confirmation for spending, privacy, migration, or major architecture decisions.

<a id="idea-14"></a>
### 14 · Multi-agent coordination

- **Roles** · A lead coordinates product, frontend, and backend work, followed by testing and review. Keep small tasks with one agent.
- **Design** · Define responsibilities, file boundaries, dependencies, interface contracts, handoffs, conflict resolution, and final acceptance. Give each shared file a single editor.
- **Check** · Build favorites across frontend and backend. Agree on the interface first, prevent overwrites during parallel work, and assign integration and regression checks.

<a id="idea-15"></a>
### 15 · Cost planning

- **Coverage** · Models, hosting, databases, storage, traffic, domains, email, and third-party services.
- **Design** · Separate one-time and recurring costs. Record usage assumptions, dated price sources, free allowances, and plans for overages. Estimate small, typical, and growing workloads.
- **Check** · Show formulas and open questions where prices are unknown. Identify major costs, budget alerts, and alternatives.

## Navigation and the next development session

The [homepage](https://iphsiibl.github.io/vibecue/?lang=en) offers [Quick start](https://iphsiibl.github.io/vibecue/?lang=en#start), Find by issue, and Resume. Try searching for “make it pretty” or [first-time user](https://iphsiibl.github.io/vibecue/?lang=en#single-first-visit). Under Role play, choose from six roles including [front-end designer](https://iphsiibl.github.io/vibecue/?lang=en#single-design-tour) and [business lead](https://iphsiibl.github.io/vibecue/?lang=en#single-business-demo) to try the product with Computer Use before making changes. Workflows and standalone prompts share the library. The [toolkit](https://iphsiibl.github.io/vibecue/?lang=en#tools) groups tasks by use case. [Projects](https://iphsiibl.github.io/vibecue/?lang=en#projects) keeps snapshots and imports past rounds. [Saved](https://iphsiibl.github.io/vibecue/?lang=en#saved) keeps favorite templates. A project memory draft stays in the current tab until you save a snapshot or export it.

### Prompt for the next session

> Read ROADMAP.en.md and README.en.md, then inspect the current branch, recent commits, and relevant modules. Check existing templates and tools for the selected roadmap ID. List unmet user needs and build one small, usable path. Preserve drafts, links, both languages, and mobile support. Commit and push each verifiable milestone. Update both sets of docs, run automated and browser checks, deploy, and verify the public site. Record delivered work and remaining issues in both roadmaps.
