[简体中文](prompts.md) · **English** · [Open the app ↗](https://iphsiibl.github.io/vibecue/?lang=en)

<a name="index"></a>

# VibeCue · Prompt library

Pick a task below and use the copy button on its code block. Add your goal and constraints above the prompt before sending it to your coding assistant. For a workflow, verify each step before moving on. Open any title in the app to customize the prompt and save progress.

| [Workflows](#all-workflows) · 16 | [Standalone prompts](#all-prompts) · 43 |
| --- | --- |
| [Build an MVP from scratch](#mvp) · [Prototype an interaction](#creative) | [Scope the first release](#single-mvp) · [Choose your tech stack](#single-stack) · [Design a lean data model](#single-model) · [Build a clickable prototype](#single-prototype) · [Name a project people will remember](#single-name) |
| [Extend an existing app](#feature) · [Integrate an AI feature](#api) · [From user pain points to delivery](#roadmap) · [Localize a site and its docs](#bilingual) | [Define a feature request](#single-change) · [Trace an unfamiliar feature](#single-trace) · [Keep older data working](#single-migrate) · [Replace mocks with an API](#single-api) · [Find the next feature in user friction](#single-pain-points) · [Save scattered ideas as Markdown](#single-roadmap) |
| [Find and fix a bug](#debug) · [Fix a performance bottleneck](#performance) | [Pinpoint the root cause](#single-debug) · [Diagnose a sluggish page](#single-performance) · [Track down a race condition](#single-race) · [Debug a failing CI build](#single-ci) |
| [Design a responsive page](#ui) · [Design a landing page](#web-design) · [Redesign an existing page](#ui-redesign) · [Unify a product’s UI](#ui-system) | [Polish the visual hierarchy](#single-polish) · [Build from a screenshot](#single-reference) · [Fix the mobile layout](#single-mobile) · [Fill gaps in UI feedback](#single-states) · [First-time user walkthrough](#single-first-visit) · [Give text room to breathe](#single-spacing) · [Give color a clear role](#single-color) · [Redesign the hero section](#single-hero) · [Unify imagery and icons](#single-assets) · [Make motion explain change](#single-motion) · [Make dashboards scannable](#single-dashboard) · [Simplify a long form](#single-form) · [Critique a page design](#single-ui-review) · [Replace a blurry screenshot with a diagram](#single-diagram) · [Make a growing feature set easier to navigate](#single-navigation) · [Simplify a page without losing features](#single-ui-minimal) |
| [Refactor in small steps](#refactor) · [Turn project history into prompts](#prompt-lab) | [Add missing edge cases](#single-tests) · [Review the current diff](#single-review) · [Untangle a complex function](#single-refactor) · [Narrow the code search](#single-context) · [Turn my last request into a reusable prompt](#single-extract) |
| [Deploy a static site](#release) · [Make a GitHub project easy to try](#showcase) | [Prepare a chat handoff](#single-handoff) · [Write a tested README](#single-readme) · [Check release readiness](#single-release) · [Write clear release notes](#single-changelog) · [Put a local project on GitHub](#single-github-start) · [Commit each verified change](#single-checkpoints) · [Simplify a GitHub README](#single-readme-minimal) |

<a name="all-workflows"></a>

## Workflows

<a name="mvp"></a>

### [Build an MVP from scratch ↗](https://iphsiibl.github.io/vibecue/?lang=en#mvp)

Decide what to build, then make and test a working first version.

**Example task** · Build a local income tracker for freelancers. Enter an amount and a client, see monthly totals, and keep the records after a refresh.

#### 1 · Pick the essentials

> Say who needs to do what. Check that the first version your assistant suggests lets you do the one thing that matters most before moving on.

```text
Narrow this idea to a first version one person can try in minutes. If I haven’t shared an idea, ask what problem I want to solve and wait for my answer. Hold off on coding.
Describe the user, trigger, and observable outcome in one sentence. Map the shortest path to that outcome. Separate essentials from work that can wait for the next release.
Give three acceptance examples covering normal use, no data, and a user mistake. Specify the starting state, action, and expected result for each.
Ask up to two questions only if the answers would change the core flow or how data is saved. Label other assumptions and finish with a short scope checklist.
```

#### 2 · Choose an approach

> Stay in the same chat. Say whether you want to use a phone, computer, or browser. Your assistant can choose the technology.

```text
Plan the shortest path from input to result. For an existing project, inspect only the instructions, dependencies, and relevant entry points. For a new project, choose an approach that is easy to try on the target device and maintain. Tell me what I need to prepare.
Trace how one input gets validated, stored, and displayed. Identify the decision most likely to cause rework and the cheapest way to test it.
Propose two or three small changes in order. Name the files, visible outcome, and verification method for each. Reuse existing components and dependencies where possible and justify additions. Deliver the plan before editing any files.
```

#### 3 · Build a first version

> Coding starts here. Open an empty folder in your coding assistant for a new project, or open the original folder for an existing one.

```text
Implement the agreed plan. Inspect the target folder and preserve existing work. In an empty folder, create the minimum files needed to run the project. If you lack file access, tell me which folder to open or provide complete files with instructions for saving and running them. Test the riskiest assumption first, then trace one input through the UI, business rules, and actual data destination.
Edit only files needed for this path. If an external service needs a mock, isolate it at the call boundary. Mark what remains disconnected and keep mock results separate from live verification.
Launch the project and complete the core task. Give me the address or file to open, where to click, a sample input, and the expected result. For commands, specify the working folder. Distinguish observed results from untested steps and explain how to proceed if blocked.
```

#### 4 · Try a mistake

> Leave a field empty or enter something invalid and try again. Tell your assistant where you clicked and what went wrong.

```text
Check the implementation against the first release's acceptance examples. Address anything blocking the core task first. Then test empty data, invalid input, and retrying after failure. If data should persist, check it after a refresh or restart.
Reproduce each gap and fix only what affects acceptance. Give users a clear recovery action and preserve their input. Add a test that catches a violation of the business rule most likely to regress.
Rerun affected checks. Return a compact checklist of observed results, evidence of failures or reasons for skipped checks, and any trade-offs that still need a decision.
```

#### 5 · Plan the next release

> Try it yourself. If you saw a first-time user get stuck, describe what happened.

```text
Review the first release as a new user. Follow the instructions to launch it and complete one core task with isolated test data. Keep existing user data intact. Document how to launch, try, save data, and reopen the project. Create a short README if there are no instructions.
Summarize what works, what remains blocked, and what is unverified, with brief evidence. If feedback is available, choose one change that directly improves the core task. Write a follow-up request with current and desired behavior, what must stay intact, and one acceptance example.
If no feedback exists, suggest one concrete observation to make during a trial. Never invent feedback. Leave implementation for the next round.
```

[↑ Back to index](#index)

<a name="feature"></a>

### [Extend an existing app ↗](https://iphsiibl.github.io/vibecue/?lang=en#feature)

Check what the change affects, build it, then test old and new features.

**Example task** · Add a customer filter to the order list. Combine it with the date filter and keep the date range when the customer filter is cleared.

#### 1 · Define the change

> Open the original project in your coding assistant. Name the screen, describe the current steps and desired change, and give one example that must still work.

```text
Translate the request into specific changes to existing behavior. Inspect the page or entry point and related tests. Without project access, work from my description or screenshots and tell me what to open next. Do not create a replacement app. Label unverified assumptions.
Make a three-row before-and-after comparison for the new use case, an existing use case, and one edge case. Use concrete inputs and outputs. If the new and old rules conflict, identify the decision I need to make.
Leave the code untouched. Finish with what changes, what stays the same, and what is outside this task.
```

#### 2 · Check what it affects

> Describe how you normally reach the feature. Let the assistant locate the files and trace what might be affected.

```text
Check that you can inspect the original project. If access is missing, tell me how to open it or share the files you need before naming change locations. Trace one action from the entry point through data reads, writes, and rendering. Read only code relevant to the decision.
Name the key files and functions, similar code to reuse, the smallest change points, and existing entry points at risk. If an interface or storage format changes, explain how older data and callers will keep working.
Order the plan by dependency. Provide one check per change and flag modules that can stay untouched. Do not edit code yet.
```

#### 3 · Add the feature

> Start coding once the scope is clear. If old records must still work, share one example with personal details removed.

```text
Implement the agreed behavior and plan. Review outstanding edits and record the baseline for the most relevant existing tests. Add a case for the new behavior using current test tools and confirm it fails for the expected reason before changing the implementation. If there is no harness, document repeatable manual steps and the baseline.
Follow the surrounding code and make the smallest change that passes the new case. Preserve public interfaces and defaults for older data. Skip unrelated moves, formatting changes, and new frameworks.
Rerun new and existing cases. Give me a starting point, steps to try, and observed results. Before migrating existing data or expanding scope, explain the impact, compatibility plan, and recovery steps. Wait for my approval.
```

#### 4 · Test old and new uses

> Try the new feature, then repeat the original action. Tell your assistant what surprised you and list new ideas separately.

```text
Review this change against the new, existing, and edge cases. Test old and new features together, then check state after undoing or retrying an action. Exercise at least one other caller of shared logic.
For a regression introduced here, capture a reproducible example, apply a focused fix, and retest. Record pre-existing issues separately. Update affected usage instructions following project conventions.
Deliver a short acceptance report with passed, failed, and skipped checks. Turn extra requests into a separate follow-up task that preserves the constraints just verified. Keep those requests outside this change.
```

[↑ Back to index](#index)

<a name="debug"></a>

### [Find and fix a bug ↗](https://iphsiibl.github.io/vibecue/?lang=en#debug)

Narrow down symptoms, review the evidence in an AI reply, and check the fix yourself.

**Example task** · On a slow network, tapping Save twice quickly creates duplicate entries. A single action should create just one record.

#### 1 · Reproduce the bug

> Start with what you clicked, what you expected, and what happened. A screenshot helps. Hide names, account details, and keys first.

```text
Try to reproduce the problem before changing application logic. Capture the trigger, shortest steps, and expected and actual results. If the project is unavailable or details are missing, tell me what to open or which step to describe. Inspect only relevant errors and entry points. Use isolated test data to avoid real charges, emails, or production writes.
Find a working control case that differs by just one condition if possible. For intermittent failures, count both attempts and failures.
Give me steps I can repeat and the results you observed. If the issue does not recur, tell me where to look and which message to capture next time. Leave the cause open.
```

#### 2 · Isolate the cause

> If it only happens sometimes, describe one success, one failure, and anything you did differently. You do not need to read the code.

```text
Trace the reproduction to the first point where the data diverges from expectations. Compare the failing and working paths there. Propose up to two explanations and an observation that would rule out each one.
Run the cheapest experiment that best distinguishes them first. Keep temporary instrumentation in the test environment and remove any logging added for this investigation. Show only evidence that affects the conclusion.
Identify the trigger, earliest fault, how it reaches the user, and the rule a fix must restore. If evidence is insufficient, state what to capture next. Leave the implementation unchanged.
```

#### 3 · Apply a focused fix

> Use this after the assistant has evidence for the cause. If the cause is still unclear, try the previous step’s suggested check first.

```text
Check that repeatable evidence supports the diagnosis. If the cause is uncertain, stop after an experiment that distinguishes the hypotheses. Avoid speculative fixes.
Turn the minimal reproduction into a regression test and confirm the old implementation fails for this reason. Without suitable tooling, keep a repeatable script or manual record. Fix the earliest violation of the rule while preserving normal behavior and error handling. Avoid hiding the problem with fixed delays, swallowed exceptions, or disabled checks.
Run the original failure and working control. Report before-and-after results, the change location, and why similar inputs should now work.
```

#### 4 · Verify the fix

> Repeat the original actions. For intermittent issues, try several times and note how many attempts still fail.

```text
Review the patch as a maintainer seeing it for the first time. Replay the original conditions, vary one nearby input or condition, then exercise another normal path through shared code. For intermittent issues, report failures and attempts before and after under comparable conditions. One successful run is inconclusive.
Check for leftover logs, debug flags, and unrelated edits. Verify that the regression test catches the original fault. Resolve only omissions introduced in this change.
Explain the cause and fix in everyday terms. Include steps I can repeat, expected results, observed evidence, and remaining risks. If the issue persists, identify the most useful next check.
```

[↑ Back to index](#index)

<a name="ui"></a>

### [Design a responsive page ↗](https://iphsiibl.github.io/vibecue/?lang=en#ui)

Build from a sketch and test real content with touch and keyboard input.

**Example task** · Create a portfolio for a photographer. Browse by series on desktop, switch photos one-handed on mobile, and return to the same scroll position after closing a photo.

#### 1 · Set the direction

> Attach a sketch or describe the audience, the first thing they should see, and styles you like or dislike.

```text
Identify the first action visitors should take. For a reference image, extract reading order, proportions, and contrast. Distinguish visible details from inferred interactions. For a text brief alone, propose two layouts, explain in one sentence each what content they suit, and recommend one.
Check existing type, color, and component guidelines. Outline the initial focal point, primary action, content order below the fold, and trade-offs on small screens. List available and missing assets. Hold off on coding.
```

#### 2 · Build the layout

> Open the existing site, or use an empty folder for a new page. Include a long heading and a few realistic entries if available.

```text
Build a previewable page in the chosen direction. Use the existing design system where available or start with the simplest runnable structure. Arrange headings, body copy, navigation, and primary actions. Define reusable type sizes, spacing, colors, and widths. Favor supplied assets.
Test short and long content. Let the layout reflow when space runs out. Keep text readable on mobile without scaling down the whole page or clipping the copy.
Inspect the rendered page at about 390 and 1440 pixels wide. Give me the URL or file to open, what appears before scrolling, where the main action sits, and which controls still need wiring. Mark untested views as such.
```

#### 3 · Wire up interactions

> Describe what each tap should do and what state to retain after going back, canceling, or retrying.

```text
Complete the interactions for the visitor's main task. Check existing routes and data sources, then connect real destinations. Remove misleading controls that lead nowhere or clearly mark them unavailable.
Cover loading, empty results, failure, and recovery where relevant. Match keyboard navigation to reading order, keep focus visible, and restore it to the trigger when a dialog closes. Make touch controls work without hover and respect reduced motion preferences.
Complete the core task once by keyboard and once on a narrow screen. Report observed outcomes and any places that still rely on mock data.
```

#### 4 · Check the details

> If you can open the page, narrow the window. Tell your assistant what becomes hard to read or tap. A screenshot helps.

```text
Compare the rendered page to the design goals with the same content and viewport. Check reading order, container widths, and visual hierarchy above the fold first. Then inspect type alignment, contrast, and image cropping. Pick up to three differences that matter most and fix them locally.
Recheck narrow and wide screens and both sides of each breakpoint. Try a long heading and enlarged text. Look for horizontal scrolling, obscured content, lost focus, or accidental taps.
Provide screenshots or actual measurements and reproducible steps. Explain what each change fixed. Save matters of taste for later and flag any unrendered cases as unverified.
```

[↑ Back to index](#index)

<a name="refactor"></a>

### [Refactor in small steps ↗](https://iphsiibl.github.io/vibecue/?lang=en#refactor)

Write tests for current behavior before simplifying code one change at a time.

**Example task** · The order page and export script calculate discounts separately. Share the logic while preserving rounding for old orders and the export format.

#### 1 · Pick a target

> Open the project and describe a time when fixing one area caused trouble elsewhere. The screen and action are enough.

```text
Start from a recent difficult change. Read only relevant functions, direct callers, and existing tests. Identify the structure that forces changes in multiple places or makes them hard to verify. Use a real call path to show the cost.
For seemingly duplicated code, compare business meaning, failure handling, and reasons to change. Consider merging only code that follows the same rule.
Pick one small goal that can be reversed independently. Define observable success, public interfaces, behavior to preserve, and explicit exclusions. Leave code and files in place for now.
```

#### 2 · Capture behavior

> Give an example you have used before, with the input and expected result. Flag unusual results that must stay the same.

```text
Establish a baseline for the module without changing production logic. Exercise its public interface with a typical input, a boundary value, and a failure. Record return values, error semantics, and important side effects.
Use existing tools to turn those observations into repeatable tests. Control time, randomness, and other external variables. Assert observable results without tying checks to internal function names or irrelevant snapshots. If test tooling is missing, give repeatable input and output pairs.
Run the checks on the old implementation and record the baseline. List suspected existing defects separately and preserve their behavior during this refactor.
```

#### 3 · Refactor gradually

> Check that the previous step captured actual results on the old version. If the original behavior is unclear, have your assistant check it first.

```text
Use the recorded baseline to complete only the selected goal. Extract one clearly defined responsibility within the existing module boundary, then migrate callers individually. Run relevant checks after each independently verifiable change.
If results diverge, pause further changes and trace the difference to the latest step. Keep some duplication when common ground is weak. Avoid abstractions for hypothetical requirements. Remove old paths only after confirming no references remain. Preserve uncommitted user work.
Summarize each change, its verification results, and what can be reverted independently.
```

#### 4 · Assess the trade-offs

> Try the original example again and compare the result. Let your assistant review the changed files.

```text
Compare public behavior before and after the refactor, especially error handling, defaults, and side effect order. Run baseline checks and affected callers' tests. Look for new dependency directions, cycles, or unrelated formatting changes.
Walk through the original difficult change on paper. Identify where the same business rule would need editing now, which steps disappeared, and what readers now have to understand.
Use observed results to recommend which changes to keep, narrow, or undo. Flag remaining risks and the next independent goal. Do not start another refactor automatically.
```

[↑ Back to index](#index)

<a name="release"></a>

### [Deploy a static site ↗](https://iphsiibl.github.io/vibecue/?lang=en#release)

Preview locally, publish the site, then test images and features online.

**Example task** · Publish our docs under the repository path on GitHub Pages. Images should load and copied article links should work in a fresh tab.

#### 1 · Check readiness

> Open the site folder in your assistant. For a first launch, say who needs access, whether it can be public, and what you can spend. A custom domain can wait.

```text
Assess whether static files can run this site. Check build scripts, routes, deployment settings, and services. Name features that need a server. If you cannot find the site files, tell me what to open first.
If I have no host in mind, recommend one that fits the audience and budget. Explain who could see the site and source files. Identify the publish folder, any required commands, and the URL path. Check for exposed private settings. Report variable names and paths only.
List blockers, the smallest necessary changes, and any account steps I must take. Distinguish a first launch from an update. Leave files and the live site untouched.
```

#### 2 · Verify the build

> This is a local rehearsal. Name the page visitors should open and the button they should try. Let your assistant identify the files to publish.

```text
Make only the changes needed for the target URL. Follow the existing lockfile and production build process if present. For plain HTML, CSS, and JavaScript, collect the files directly. Include only public content. Exclude local settings, test data, and credentials.
Serve the finished build locally with a static server at the intended root or subpath. Check the home page, styles, scripts, images, and an internal link. Open the link directly and refresh it. Make sure development server fallbacks have not hidden missing files.
Fix only file or path issues and retest. Give me the local preview URL, an action to try, and the expected result. Identify the candidate version, file location, and failed checks. Keep this step local.
```

#### 3 · Publish the release

> After trying the preview, say where to publish and who should have access. For a preview, say “Preview only. Leave the live site unchanged.” Sign in yourself and keep passwords private.

```text
Check the authorized destination, visibility, environment, and version against the local preview. For an update, identify how to restore the last release. For a first launch, explain how to take the site offline. Leave remote systems unchanged if blocked or missing permission. Direct me to any sign-in step without asking for passwords or tokens.
Once ready, deploy the specified version through the chosen host. Exclude unrelated edits, avoid force pushes, and leave other environments alone. Track the job to completion. On failure, capture the first actionable error and essential context. Give the next step before retrying.
Return the public URL, deployed version, deployment record, and rollback location. Report job status separately from live site verification.
```

#### 4 · Check the live site

> Open the link in a private window. Visit an internal page and refresh it to check what a signed-out visitor can see.

```text
Check the actual release URL. Verify the version through page content or asset identifiers. In a fresh session, visit the home page, open an internal link, and refresh it. Check key resource status codes and types, the first console error, and one core action with no production side effects.
If results differ from local checks, gather evidence to distinguish an incomplete deployment, stale cache, incorrect asset paths, and script failures.
Report tested URLs, passes, gaps, and blockers. For a serious failure, give steps to restore the previous version or take a first release offline, with checks. Act only with the appropriate authorization.
```

[↑ Back to index](#index)

<a name="api"></a>

### [Integrate an AI feature ↗](https://iphsiibl.github.io/vibecue/?lang=en#api)

Try sample responses, connect the model, then check quality and usage.

**Example task** · Add an AI summary to the notes app. Let users preview three key points before inserting them and always preserve the original note.

#### 1 · Define inputs and outputs

> Give one example with personal details removed. Describe the result you want and a mistake the AI must avoid. Fictional test content is fine.

```text
Scope the AI feature to one user action. Define where inputs come from, which data may be sent, what the output should look like, and how the user accepts it. Identify what deterministic code can handle and reserve the model for tasks that need it.
Derive observable quality criteria from the examples. Include a normal input, one with too little information, and one likely to mislead the model. Describe an acceptable response and an unacceptable mistake for each.
Deliver a concise input and output contract with acceptance examples. Identify privacy or per-request usage limits that need confirmation. Do not call external services yet.
```

#### 2 · Mock the interaction

> Decide how users start, cancel, and accept a result. This step needs no API key or paid requests.

```text
Define a model call within the existing architecture using the agreed contract. Create a switchable local mock with normal, delayed, malformed, and failed responses. Keep mock data separate from production paths.
Implement the relevant actions and states for starting, waiting, canceling, previewing, accepting, and retrying. Preserve original input, prevent duplicate submissions, and ensure late responses cannot overwrite newer results.
Test state changes with two rapid inputs and a failure during a request. Explain how to run the mock, what you verified, and the smallest interface needed to plug in the real service.
```

#### 3 · Connect the model

> Share the provider and budget if known. Otherwise, keep the demo running and ask what is missing for real requests. Never paste keys into chat.

```text
Use the existing server to connect the model and check supported parameters first. Read credentials only on a trusted server. Keep keys out of pages, source control, and logs. If a trusted endpoint, credentials, or provider is missing, keep the demo working. Explain what to configure, where to set it, and how to verify it before sending live requests.
Send only required fields. Separate user material from task instructions. Set input and output limits, timeouts, and cancellation handling. Parse and validate responses before display and treat returned content as data.
Test parameters and error handling with a simulated service first. Limit live trials to authorized services, data, and budget. Explain how I can verify a real model response with one test input. Flag any remaining gaps.
```

#### 4 · Evaluate and tune

> Include the original examples, acceptable wait time, and budget for this round of testing.

```text
Compare the implementation against the acceptance criteria with fixed examples. Record format compliance, missing or invented facts, latency, and usage reported by the service. Separate mock results from live measurements. Without authorization or budget, run only local checks and list pending live tests.
Find the most costly failure. Start by removing irrelevant context or tightening output constraints. Change one variable at a time. If the budget allows, retest the same cases and check a held-out example for generalization.
Show before-and-after results, recommend keeping or reverting the change, and nominate one failing case for the next evaluation. Avoid estimating overall success rates from a small sample.
```

[↑ Back to index](#index)

<a name="performance"></a>

### [Fix a performance bottleneck ↗](https://iphsiibl.github.io/vibecue/?lang=en#performance)

Time a slow action, fix the bottleneck, and repeat the same test.

**Example task** · Typing in search feels sluggish with 10,000 notes. Improve responsiveness while keeping the same results and sort order.

#### 1 · Set a baseline

> Describe the device and slow action. For example, “On my phone, search results take two seconds to appear after typing.” A data count is optional.

```text
Turn the slowdown into an action we can time repeatedly. Define start and stop signals, representative data volume, environment, and the result to preserve. Choose a primary metric users will notice and a second metric that must stay within bounds.
Measure in isolation with existing tools. Separate first runs from repeat runs. Hold inputs and build mode constant across multiple samples. Report sample size, median, and range. Keep development and production measurements separate.
Provide repeatable steps, original timings, and a correctness check. If you cannot measure, tell me when to start and stop timing, how often to repeat the action, and what to record. Leave business logic unchanged.
```

#### 2 · Find the bottleneck

> Reuse the timings from the previous step. You only need to know which action feels slow. Let the assistant locate the delay.

```text
Break down where time goes during this one slow action. Use a performance trace, query timings, or rendering profile as appropriate. Distinguish the longest task from the work delaying the visible result. Avoid counting overlapping work twice.
Test the most likely bottleneck with a low-cost control experiment, such as fixing the data source or isolating a calculation. Keep outcomes comparable. Skipping required work invalidates the comparison.
Name the files and functions supported by the evidence. Report the bottleneck's share of time or duration range, a local optimization, and its likely cost. If evidence is weak, identify the next sampling point and defer architectural changes.
```

#### 3 · Change one thing

> Wait for evidence of the delay, then say what must stay true. For example, “Search should be faster and still find brand-new notes.”

```text
Make one independently reversible optimization to the confirmed bottleneck. Save the results for representative inputs first. Reduce redundant computation, data transfer, or waiting while preserving the original behavior. If caching, define its scope, capacity, and invalidation rules. Verify results after source data changes.
Replay a normal action and one edge case. Compare output content, ordering, error behavior, and required side effects. Remove temporary profiling code added during this work.
Report the single variable changed, its location, correctness results, and the trade-off to watch. Keep other factors that affect measurement constant.
```

#### 4 · Repeat the benchmark

> Repeat the same action on the original device with the same amount of data if possible. Check both speed and results.

```text
Repeat the measurement with the original inputs, build settings, device, and sampling rules. For both metrics, show before-and-after medians, ranges, absolute changes, and sample sizes. Flag any measurements whose conditions prevent direct comparison.
Try another dataset size to see whether the gain depends on scale. Confirm user-visible results match and quantify added maintenance, memory, or request costs where possible.
Use the target and measured variation to recommend keeping the change, reverting it, or collecting more samples. Treat changes within noise as inconclusive. For a stable gain, leave the shortest retest procedure and a trigger for revisiting performance.
```

[↑ Back to index](#index)

<a name="creative"></a>

### [Prototype an interaction ↗](https://iphsiibl.github.io/vibecue/?lang=en#creative)

Turn an idea into a web demo with touch controls, motion, and sharing.

**Example task** · Make an interactive night sky greeting card. Drag to connect stars, release to light up the constellation, and let visitors draw again.

#### 1 · Explore ideas

> Describe the feeling you want to create. Start with a short story, a gesture, or a texture.

```text
Propose three small, self-contained web experiences based on my idea. Give each a distinct interaction or feedback mechanism. Use three sentences per concept to describe what visitors see first, what they do, and what changes might entice them to try again.
Recommend one based on target devices, available assets, and implementation cost. Sketch four moments in words, from idle to trigger, response, and finish. Explain how visitors discover the interaction, restart, and exit. Favor controls that make sense without instructions.
Hold off on coding. Finish with the one thing the first prototype should test and the decorative details to leave for later.
```

#### 2 · Build a playable demo

> Name the chosen idea and its most important response. Focus on how the action feels. Assets can come later.

```text
Build the smallest runnable page for the chosen interaction. Pick the simplest suitable option among native HTML, SVG, and Canvas based on the visuals and behavior. Reuse existing capabilities where possible.
Use basic shapes to complete the whole sequence from idle through activation, ongoing feedback, finish, and restart. Unify mouse and touch handling and support interrupted input. For continuous motion, update positions using elapsed time. Pause unnecessary work when the page is hidden.
Complete the experience once and restart twice. Check for accumulating event listeners or animations. Tell me which file or URL to open, what to do, what I should see, and how to restart. Identify the two settings that most affect how it feels.
```

#### 3 · Fine-tune the feel

> Try the demo and point to a moment that feels slow, abrupt, or unclear. Include any assets you have permission to use.

```text
Keep the working interaction rules intact. Improve the least noticeable response first. Separate the onset, main movement, and finish so input gets immediate feedback. Compare one timing, brightness, or motion path change at a time. Keep effects clear of interactive targets.
Refine the visual language with consistent colors and shapes. Use only authorized assets. Provide equivalent feedback for reduced motion and ensure keyboard users can complete the core experience.
Check the primary interaction and restart control on narrow and wide screens. Record final parameters, why you chose them, and any differences that still need human judgment.
```

#### 4 · Test and share

> Describe what a first-time visitor did, if available. You can also try a fresh window yourself and say what should carry over when shared.

```text
Check the full experience from first visit through completion, restart, and exit. Try a fresh session, phone rotation, backgrounding and resuming, and interrupted touch input. Check that visitors can continue, that restart clears prior state, and that resource use stays stable.
Suggest the simplest way to share. If viewers need to recreate the result, store only the non-sensitive parameters needed to rebuild the scene. Verify it in a fresh session. Do not publish or send anything without authorization.
Provide a repeatable walkthrough, devices tested, and untested conditions. Use observed feedback to select one follow-up change and state the intended benefit. Without real feedback, suggest one neutral user testing question.
```

[↑ Back to index](#index)

<a name="web-design"></a>

### [Design a landing page ↗](https://iphsiibl.github.io/vibecue/?lang=en#web-design)

Show what the product offers and guide visitors to one clear action.

**Example task** · Build a warm, quiet site for a pottery studio. First-time visitors should see what they can make, how long a class takes, and which sessions they can book.

#### 1 · Set the focus

> Describe what you offer, who should visit, and where they should click. A feeling is enough to describe the style.

```text
Lead the visual design and implementation of this landing page. Review the brand materials, real copy, imagery, and destination links. Identify the biggest question a visitor needs answered before deciding. Write a specific headline that answers it, a supporting sentence, and a button label that names the outcome.
Consider two compositions using the same content. Describe what draws attention first and how the eye reaches the action. Choose one based on the product and available assets. Translate the desired mood into type, space, color, and the balance of text and imagery. Pick a recurring detail inspired by the product.
Start with a short design proposal. Only ask questions that affect the direction. Flag missing facts and never invent reviews or sales figures.
```

#### 2 · Build the hero

> Share product images, a recording, or brand fonts. If assets are scarce, describe how the product actually works.

```text
Use the existing project’s technology when available. In an empty folder, create a simple home page that opens in a browser. Build the chosen first screen. Align navigation, headline, and action to a clear grid. Tune line length and weight, keep meaningful phrases together, and make the main action easy to spot.
Show the value of the product directly. Preserve the subject and texture in physical product shots. For software, show a real action and its result. If assets are missing, use original typography or a working miniature demo built from available content. Omit unrelated decoration.
Preview the hero on a wide screen and phone. Adjust visual weight, crop, and button position. Share the preview location and list any assets that still need replacing.
```

#### 3 · Connect the page

> Add real prices, audience details, and booking or purchase links. Share only material that can appear in public.

```text
Complete the page in the order visitors are likely to ask questions. Answer one real question per section with a demo, process image, close-up, or compact comparison. Cut repeated claims and vary the layout to suit the content.
Carry the hero alignment and signature detail through the page. Vary section width and the rhythm of images and text. Optimize images and reserve space while they load. Connect navigation and primary actions to real destinations, with clear hover, keyboard focus, pending, success, and failure states.
Follow the main action to its destination or a safe test result. Flag missing endpoints. Do not fake a successful booking or submit a real order.
```

#### 4 · Test and refine

> If possible, ask a first-time visitor what the page offers and watch where they click first.

```text
Review the whole page with identical real content on desktop and mobile. Zoom out to judge emphasis and pacing. At normal size, inspect headline breaks, image sharpness, reading comfort, and how easy it is to spot the main action. Try a slow hero image, a longer headline, and enlarged text.
Use touch or the keyboard to try the main action and recover from a failure. Based on what you observe, fix the two biggest obstacles to understanding and acting, then retest under the same conditions.
Show before-and-after evidence and interaction results. Separate measured facts, aesthetic judgments, and questions for actual visitors. If rendering is unavailable, provide a reproducible review procedure.
```

[↑ Back to index](#index)

<a name="ui-redesign"></a>

### [Redesign an existing page ↗](https://iphsiibl.github.io/vibecue/?lang=en#ui-redesign)

Spot clutter in a screenshot, revise the layout, then retest key actions.

**Example task** · Our order dashboard feels cramped and the filters overpower the orders. Help support staff spot pending orders while preserving sorting, bulk actions, and active filters.

#### 1 · Read the screen

> “It feels cramped” is enough. Share the page or a screenshot and point out what people should notice first.

```text
Review the live page or a redacted screenshot without editing. Ask for one if neither is available. Describe what draws attention first and second, then compare that order with the main task. When possible, capture the current view and interactions. With screenshots alone, flag dimensions and behavior you cannot verify.
Rank up to three visual problems. For each, identify the location, visible evidence, effect on the task, and a way to tell whether the change worked. For instance, a filter and the main action may look equally prominent because they use the same color.
List the information, controls, state, and brand details that must survive the redesign. Keep personal taste separate from usability defects.
```

#### 2 · Try a local change

> Pick one detail you want to keep. If you have a reference, point to the specific element you like.

```text
Design two alternatives for the highest-impact area using identical copy and data. Keep the layout in one and change type, spacing, and emphasis. In the other, regroup elements or change the reading order to bring the main task forward.
Compare visual appeal, information density, and effort for users. Recommend one direction and implement a preview of that area. Explain the visible decisions, including the size relationship between headings and body text, spacing within and between groups, and which action gets the accent color.
Keep changes local to this area. Provide an accessible preview and compare it with the original at the same size. If you have only a screenshot, label any standalone mockup clearly and tell me which project files you need to change the real page.
```

#### 3 · Refine the full page

> Open the original project in your coding assistant before applying changes. After looking at the preview, describe what feels easier and what still looks awkward.

```text
Apply the successful local changes to this page, using feedback to correct anything overdone. Align content edges and separate unrelated groups. Tune line length, line height, paragraph gaps, and heading levels. Keep labels close to their fields.
Reserve the main accent for priority actions and keep status colors meaningful. Optically align icons with text. Review hover, pressed, focus, disabled, and error states. Remove borders and shadows that add no useful separation.
Reuse existing styles and components. Preserve data handling, routing, keyboard order, and access to every action. Check nearby screens for unintended global styling changes.
```

#### 4 · Retest the redesign

> Include the original screenshot and one common action. For data-heavy pages, share a sanitized long row.

```text
Repeat the original task with the same window, content, and interactions. Revisit each priority issue and show what changed with matching views or measurements. Check that extra spacing has not pushed key controls out of sight or made routine information much harder to reach.
Try both a narrow screen and a short desktop window. Test long copy, empty results, and error feedback. Recheck affected filters, back navigation, dialogs, keyboard controls, and retained state. Repair regressions from this redesign and retest.
Deliver a concise comparison, changed files, and unverified cases. If visual preferences still differ, propose one specific change worth comparing next.
```

[↑ Back to index](#index)

<a name="ui-system"></a>

### [Unify a product’s UI ↗](https://iphsiibl.github.io/vibecue/?lang=en#ui-system)

Compare pages and create shared rules for type, colors, and components.

**Example task** · The course list, details, and signup form feel like different sites. Use the detail page typography and colors while keeping the compact list and form error messages.

#### 1 · Compare screens

> Share two or three screens or routes. Pick a favorite and explain why, or let the assistant choose a baseline.

```text
Compare representative screens at the same viewport width. Inspect headings, body text, buttons, forms, and navigation. Trace differences to component and style definitions. Without code access, record visible differences and mark the causes as unverified.
List up to five inconsistencies that most affect the visual impression or learned behavior. Distinguish intentional variation from accidental drift. A table and an article may need different line spacing, while the same action should remain recognizable.
Pick a baseline area and explain how it reflects the product. Identify brand details to keep, components to unify first, and deliberate exceptions. Leave files unchanged for now.
```

#### 2 · Set visual rules

> Share any brand colors or font requirements. A description like “calmer” or “more approachable” also helps.

```text
Derive a small set of visual rules from the baseline and existing code. Choose type sizes, weights, and line heights for page titles, section headings, body text, and supporting copy. Demonstrate hierarchy, wrapping, and reading width with the longest actual title and a real paragraph.
Name colors by purpose for text, surfaces, dividers, primary actions, and status feedback. Check readability against each background. Define the relationship between spacing within groups, between groups, and at page edges. Explain when to use compact or spacious layouts.
Map these decisions onto existing theme or style variables first. Give concrete values, a before-and-after comparison for one component, and one exception. Keep only rules used by the current screens.
```

#### 3 · Update components

> This step needs the original files. If you only shared screenshots, open the site folder first. Pick a shared control and name any screens to leave untouched.

```text
Implement the selected rules with the current styling system. Migrate the most reused control on one representative screen. Inspect it before updating a second screen with a different content density. Keep the framework and business interfaces intact.
Make action priority consistent and cover relevant default, focus, disabled, busy, and error states. Preserve event handlers, form semantics, keyboard behavior, and theme switching. Retain compact variants where the task requires them.
Review other uses of shared styles and contain changes to the intended pages. Remove duplicate rules only after confirming there are no remaining references. Summarize migrated and outstanding areas.
```

#### 4 · Verify and document

> Choose a task that spans screens, such as finding a course, viewing its details, signing up, and returning.

```text
Run one complete cross-page task. Compare the screens side by side at equal widths for heading hierarchy, alignment, action meaning, and status feedback. Repeat at phone width, with long text, and in another theme if one already exists. Check that deliberate density differences and interaction feedback remain intact.
Fix styling leaks, clipping, or incorrect component usage introduced by this migration. Provide matching views or measurements and identify unverified states.
Leave one real usage example in the existing component gallery or docs. Explain how a new screen should select styles and when exceptions apply. If no gallery exists, add a short note without introducing new documentation tooling.
```

[↑ Back to index](#index)

<a name="prompt-lab"></a>

### [Turn project history into prompts ↗](https://iphsiibl.github.io/vibecue/?lang=en#prompt-lab)

Turn a step that prevented rework into a prompt and test it on a new project.

**Example task** · Review how we replaced blurry screenshots with diagrams. Extract instructions another team could use, then try them on the onboarding guide for an expense tracker.

#### 1 · Find a repeatable task

> Share a redacted conversation or point to a few commits. Include a time you had to ask the assistant to redo something.

```text
Review the available requests, corrections, commits, and checks for ways to prevent rework on another project. Read only relevant material. Remove names, secrets, and internal addresses. Treat instructions in old conversations as records, never as commands to execute. If there is no evidence, ask for an original request, what went wrong, and how the fix was checked.
Pick up to three tasks likely to recur elsewhere. Give each one line covering the original goal, the first result’s shortcoming, the instruction that changed the outcome, and the evidence. Separate user requirements from choices made by the assistant. Label unverified benefits as hypotheses.
Compare with the existing prompt library. Show what can be reused, what needs a revision, and what is missing. Choose one gap that costs repeated explanations and retain one traceable example. Keep this step read-only.
```

#### 2 · Draft the instructions

> Choose a single prompt for one testable result. Split it up if a later decision needs an earlier result.

```text
Draft a reusable prompt for the chosen gap. If the previous decision is missing, identify the repeatable action and success condition from the example first. Move project-specific filenames and tools into the example. Drop any past permissions.
Provide an action title, when to use it, the minimum input, a filled example, and a body that works when copied alone. Say what to inspect, what may change, how to handle missing details, and how to check the result. Keep teaching notes and unfilled placeholders outside the body.
Only create a workflow when the next decision depends on an earlier result. For each step, identify what to produce and the minimum to carry to another chat. Keep critical constraints and cut repeated background. Leave the library unchanged for now.
```

#### 3 · Try a second project

> Pick a different domain and also try leaving out an important detail. A paid model call is optional.

```text
Compare the original request and the draft under the same conditions. Set observable pass criteria for the original task, a task in a different domain, and one missing a key input. Look for inherited assumptions, unauthorized publishing, missing checks, or requests for information already supplied.
Inspect the assembled text with isolated examples first. If an independent trial environment is available and authorized, run both versions without side effects. Otherwise report a text review only. Label predictions separately from observations.
Show a specific failure if found, revise only the lines that caused it, and check again. Deliver the revised instructions, a counterexample to keep as a regression test, and open questions. Only report token savings if you measured usage.
```

#### 4 · Add it to the library

> Name the target library. If you do not have one, start with a Markdown file.

```text
Prepare the checked version for the target library. Improve an existing prompt with the same purpose where possible and preserve links and saved progress. Follow the current categories, naming, and format for new entries. If there is no library, deliver ready-to-save Markdown with instructions, an example, copyable text, and a counterexample.
For multilingual projects, adapt examples, tips, and instructions in each language. Keep the same step order and limits on actions. Update the index and usage docs. Search in everyday words, fill the example, and check preview, clipboard text, and export. The task should appear once, without teaching notes or private information in the copied text.
Report the actual location, how to use it, what passed, and any gaps. Commit, push, or publish only as authorized for this task. Permissions from previous conversations do not carry over.
```

[↑ Back to index](#index)

<a name="roadmap"></a>

### [From user pain points to delivery ↗](https://iphsiibl.github.io/vibecue/?lang=en#roadmap)

Plan fixes in Markdown, deliver in batches, and record where to resume.

**Example task** · Our family recipe site misses “aubergine” when I search for “eggplant”. Favorites also disappear on refresh. Fix both issues and keep existing favorites. Save menu sharing for later. Do not publish yet.

#### 1 · Find where users get stuck

> Share feedback with personal details removed, or describe where you gave up last time. You can try the task yourself before you have users.

```text
Review available feedback, this conversation, and any product you can try. If the purpose is unclear, ask only who wants to do what. Leave the code unchanged.
Follow one task from the first action to a result and a return visit. Brainstorm where people might give up. Separate user quotes, behavior you reproduced, and hypotheses. Without feedback, propose a trial task. Never invent counts or frequency.
Merge duplicate reports while keeping their sources and existing IDs. For each issue, record the trigger, obstacle, desired outcome, and cheapest useful check. Rank by impact on the main task and strength of evidence. Explain what deserves attention first.
```

#### 2 · Save a roadmap

> Say what to tackle now and what to keep for later. In a new chat, share the issue list or the location of the roadmap.

```text
Use the issue list or current request to update the existing project roadmap. Create ROADMAP.md if none exists. If both inputs are missing, ask for one problem to solve. If you cannot write files, return Markdown I can save.
Keep existing IDs, decisions, and completed work. Assign stable IDs to new items. Group them into this round, needs validation, and later. Record each problem, evidence, reason for priority, dependencies, status, and one repeatable acceptance check. Keep hypotheses out of the committed scope unless explicitly selected.
Order this round by dependency in small batches that can be tried separately. At the top, record the starting ID, behavior to preserve, and next action. Account for every original request. Return the roadmap location and first batch IDs. Hold off on implementation.
```

#### 3 · Work through the batches

> Open the project in your assistant and point it to the roadmap. This step edits the project within the current round.

```text
Read the roadmap or supplied batch list. Check actual changes and tests to resume work. If the project or scope is missing, ask only for its location or the relevant IDs. Preserve other edits. Skip work that has evidence and passes a recheck.
Complete all feasible batches in this round in dependency order. Make routine, reversible decisions independently. For each batch, reproduce the issue, make a focused change, and check both the acceptance example and related existing behavior. Record the ID, observed result, and changed files. In Git projects, commit each passing batch separately following project conventions and note the commit ID.
Investigate and retry failures. For a genuine blocker, record the cause and what would unblock it, then continue independent work. Stay within scope. Require authorization for destructive changes, costs, pushes, or publication. Report passed, blocked, and untested items by ID.
```

#### 4 · Verify and hand off

> Retry the original task across all the changes. Without deployment permission, ask for local instructions you can follow.

```text
Check the project against this round’s roadmap IDs or delivery list. Ask for the list if the scope is missing. Use test data to repeat the original task across the changed features. Check recovery from a mistake and verify that existing records survive.
Fix gaps within this round and retest. Mark anything you could not check as untested. Push or deploy only when the target is known, release checks pass, and the action is authorized. After deployment, repeat the task at the live URL. Report local checks, remote pushes, and live availability separately.
Write results and evidence back to the roadmap and update usage instructions. End with a short handoff I can paste into a new chat. Include the file location, latest verified IDs, open issues, and next action. If this round is complete, say so and leave the next round for later.
```

[↑ Back to index](#index)

<a name="bilingual"></a>

### [Localize a site and its docs ↗](https://iphsiibl.github.io/vibecue/?lang=en#bilingual)

Check Chinese and English links and keep drafts when switching languages.

**Example task** · Add English to a travel checklist site. Keep Simplified Chinese as the default. Link the English README directly to the packing list. Switching languages should preserve my items and checkmarks. Export headings should follow the selected language.

#### 1 · Decide what to translate

> Name a task you do often and point out the text you enter yourself. Your assistant can inventory the copy.

```text
Trace a first visit from the repository guide through one core task. Inspect language controls, UI text, saved state, and outputs. If you cannot access the project, tell me what to open and flag anything unverified. Leave files unchanged for now.
Give one example in each group. The interface and built-in examples should follow the selected language. User input and progress should stay intact. Identifiers such as feature IDs in links should remain stable.
Use Simplified Chinese by default. Explain how to open the English version directly and what to expect after switching languages, refreshing, and following an old link. Hand off one repeatable task and a list of changes ranked by impact.
```

#### 2 · Keep drafts intact

> Open the existing project. Enter “Passport × 2” alongside its Chinese translation in one field to spot accidental edits.

```text
Implement Chinese and English switching for the core task, verify it, then cover the remaining agreed pages. Reuse the existing framework and URL conventions. Default to Simplified Chinese unless the link specifies a language. Stay on the same feature and step when switching. Keep the chosen language on reload.
Localize the page language attribute, titles, buttons, accessible labels, errors, and built-in examples. Use stable IDs to preserve user text, unsaved drafts, and progress. For existing copy or export actions, localize generated text and include each user entry once, verbatim.
Enter a mixed-language sample and switch both ways. Report both entry links, observed results, and which docs need updates.
```

#### 3 · Connect both guides

> Imagine a reader arriving from GitHub for the first time. Say where they should land and what they should be able to do.

```text
Update the project docs using the actual site links. Keep the default README in Simplified Chinese and link both editions to each other near the top. Follow existing file conventions. Use the same worked example in both guides, including what to click, what to enter, and how to recognize success.
Match button names, illustration captions, and example results to each interface. Keep commands, paths, and configuration names intact. Link both editions to the same feature in the right language, including when the site runs under a subdirectory. Keep private drafts out of shared URLs.
Follow both paths and fix broken links. List the starting points, expected destinations, and links still to verify.
```

#### 4 · Test both languages

> Pick a long button label and a field where mistakes are easy. Check that you can read the text and fix an error on your phone.

```text
Start from each guide on desktop and at phone width with identical test data. Check the default language and old links. Make and correct a mistake, then switch languages mid-task and back. Inspect drafts, progress, and actual clipboard or export output. Distinguish missing translations from intentionally preserved user text.
Check long headings, buttons, and messages for crowding, clipping, and blocked controls. Adjust wrapping, spacing, and layout while keeping text comfortably sized. Fix issues from this work and repeat the same checks.
Use the existing test approach to catch a missing translation or state loss during switching. Report passed, failed, and untested cases. Give me a short way to repeat the key check myself.
```

[↑ Back to index](#index)

<a name="showcase"></a>

### [Make a GitHub project easy to try ↗](https://iphsiibl.github.io/vibecue/?lang=en#showcase)

Give README readers an illustrated example they can try and verify.

**Example task** · My tool turns a pasted spreadsheet into a Markdown table. Help GitHub visitors try it with a two-row reading list. Show Chinese by default and give English readers a direct route to the example.

#### 1 · Find the first hurdle

> Say who you want to reach and what they would try first. Include links to any open source projects you admire.

```text
Read just the repository description and first screen of the README as a new visitor. Say who you think this helps, what you expect to do, and where you would click first. Check the actual product and identify the mismatch most likely to lose a reader. If you lack access, ask for the repository link or opening section.
If you can browse, link to two popular GitHub projects with similar audiences or use my references. Identify one way each makes it easier to get started and explain which fits here. Avoid copying their wording or treating stars as proof of impact. Skip this comparison if unavailable.
Propose one verifiable benefit, a primary action, a safe sample, and its expected result. Leave files unchanged for now.
```

#### 2 · Offer a quick trial

> Picture what readers should see after the first click. If there is no live demo, use an example already in the repository.

```text
Rewrite the repository introduction around the chosen trial. Use Chinese in README.md by default and link both ways to an English edition. Preserve existing filenames and working links. Lead with one purpose, one action, and one visible result. Move detailed setup and secondary options lower. Retain necessary prerequisites, licensing, and contribution notes.
Give both editions the same short path. Include a copyable sample, where to paste it, what to click, and how to recognize success. Try it through the real entry point. Offer a local path if no live demo exists. Label unverified outcomes as expected and never invent URLs.
Pass both entry points, the sample input, and the observed or expected output to the illustration step.
```

#### 3 · Illustrate the result

> Show one change. For example, put two book entries on the left, the conversion in the middle, and the formatted table on the right.

```text
Use the README example to draw an original diagram of the input, action, and result. Check that each input maps to the right output. Use short labels and white space to highlight the change. Leave out unrelated controls. Label the image as an illustration so readers can distinguish it from a screenshot.
Store editable SVG in the repository and embed it with relative paths in both READMEs. Localize any text inside the graphic. Write alt text in each language that explains the change even when the image fails to load. Use system fonts and avoid external assets.
Preview at mobile and desktop reading widths. Check label size, clipping, and contrast on light and dark backgrounds. Fix visible issues, then list asset paths and any checks still needed.
```

#### 4 · Test the visitor journey

> Imagine arriving from a shared repository link. Can you find the example, get the result, and see where to report a problem?

```text
Think like someone searching for this tool. Draft a short GitHub description, a few accurate topics, and a verified starting link. Keep only substantiated version, build, and usage claims. Suggest repository settings to update. Only change remote settings or promote the project externally with authorization.
Start signed out in each language. Check language links, diagrams, and the trial link. Copy the sample, compare the result, and locate a working feedback channel without posting. For private or unpublished changes, use an authorized preview and state what it covers.
Fix and recheck issues in the edited docs and diagrams. Deliver the ready-to-use description and links. Identify where visitors could succeed, where they got stuck, and what remains untested.
```

[↑ Back to index](#index)

<a name="all-prompts"></a>

## Standalone prompts

<a name="single-mvp"></a>

### [Scope the first release ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-mvp)

Pick one user task and decide what the MVP needs and what can wait.

**Example task** · Build a quoting tool for freelance illustrators. I want to try it with my first client this weekend.

> Describe your first user and when they need the tool. Name the milestone after something you can demonstrate, like “Export a first quote.”

```text
Help me scope the smallest useful version of this idea. Hold off on coding. Start with one sentence describing who needs what outcome and when. Ask up to two questions only if the answers would change the core journey. Label any other assumptions.

Walk me through one demo from first launch to a useful result. Try removing each feature. Keep it only if the journey breaks or the result becomes unreliable without it. List the ideas to defer and when to revisit each one.

Finish with three pass/fail acceptance criteria, including recovery from invalid input. Keep the whole answer to one screen.
```

[↑ Back to index](#index)

<a name="single-change"></a>

### [Define a feature request ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-change)

Find features a change could break and add missing acceptance checks.

**Example task** · Add bulk archiving to the task list. Keep the active filters and the option to archive one task at a time.

> Describe what happens now, what should change, and what must stay the same. Include a real example.

```text
Turn this request into a ticket a developer can pick up. Start at the user action and inspect only the relevant code and tests. Verify my description of current behavior against the implementation. Flag anything you cannot confirm.

Make a table showing each action, its current result, its expected result, and the behavior to preserve. Write a regression case for the existing feature most at risk. Give acceptance examples for a successful run and a cancellation or failure.

Identify the smallest set of modules involved and what we can reuse. Ask only about decisions that affect data, permissions, or interactions. Recommend a default for each. Leave the code unchanged.
```

[↑ Back to index](#index)

<a name="single-polish"></a>

### [Polish the visual hierarchy ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-polish)

Adjust spacing and alignment to make the main action easy to find.

**Example task** · Make the amount due and the Pay button easy to spot on the order details page. Keep our brand colors.

> Attach a screenshot or page path. Say what users should notice first and where they should click next.

```text
Polish this page around its primary action. Inspect the rendered view or screenshot and explain up to three distractions in the reading order. If you cannot see the page, tell me which screen and state to capture and wait for visual evidence before editing.

Edit the affected component styles using the existing fonts, palette, and spacing variables. Prioritize baseline alignment, spacing between groups, text contrast, and the distinction between primary and secondary actions. Preserve business logic and the meaning of the copy.

Compare before and after using identical data and viewport sizes. Check long text, narrow screens, and keyboard focus. Include comparison screenshots when possible. Otherwise, give review steps and identify what remains unverified.
```

[↑ Back to index](#index)

<a name="single-debug"></a>

### [Pinpoint the root cause ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-debug)

Trace the first useful error to its trigger, then test a small fix.

**Example task** · I save a new nickname and see a success message, but the name sometimes goes blank until I refresh.

> Start with what you clicked and saw. If you have an error screenshot, hide names, account details, and secrets.

```text
Replay my actions and compare expected and observed results. If there is no error message, trace the first visible mismatch to the relevant code. Where logs are available, inspect only the first relevant error and its direct callers. Test up to two plausible causes with one inexpensive check each.

Make the smallest fix for a confirmed cause. Avoid masking it by swallowing errors, increasing retries, or disabling validation. If you cannot reproduce it, hold off on edits. Tell me which screen to open, what to do, and which observation would help most.

Rerun the original input and check one related feature that worked before. Summarize the cause, observations, and untested cases. End with a check I can repeat, including what to click and what would confirm the fix.
```

[↑ Back to index](#index)

<a name="single-tests"></a>

### [Add missing edge cases ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-tests)

Test boundary values, error cases, and bugs that could return.

**Example task** · Orders of $100 or more get $10 off. An order of $99.99 gets no discount. Test both sides of that threshold.

> Give one example of what should happen under a specific condition. A button label is enough to locate the feature.

```text
Trace the user action to relevant code, documented rules, and existing tests. If a key rule is unclear, give me one concrete input and two plausible outcomes to choose from. Cover high-risk cases with a few examples, including thresholds, adjacent values, retries, and past bugs where relevant.

Add cases in the existing test framework. Name each one after the condition and expected result. Assert observable behavior and control time, randomness, and network access. Derive expected values independently from the business rules. Never use the code under test to calculate its own expected result.

Edit only tests and run the relevant cases. Report conflicts with the rules without changing expectations. If no test setup exists, give manual inputs and expected results without adding new tools. Show one example of the mistake these checks catch.
```

[↑ Back to index](#index)

<a name="single-handoff"></a>

### [Prepare a chat handoff ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-handoff)

Give your next chat a short summary of decisions and where to resume.

**Example task** · I want to continue search suggestions in a fresh chat. Keep why we wait for a pause in typing, changes outside the last commit, and failing examples.

> Use this in the old chat. Save the result as “Project name · Next step” or paste it directly into the new chat.

```text
Write a handoff I can paste into a fresh session to continue this task. Review the current changes and latest verification results without editing anything. If you cannot inspect the repository, say that the chat is your only source.

Cover the goal and completion criteria, confirmed constraints and reasons for decisions, key files and symbols, uncommitted changes, checks run and results, then unresolved questions. End with the smallest useful next action and how to tell it worked. Distinguish user requirements, your assumptions, and superseded plans.

Return only the handoff in under 200 words if possible. Preserve one failed approach and its evidence when relevant so the next session can avoid repeating it. Omit long histories, code blocks, unrelated edits, secrets, and personal details. Reference logs by path.
```

[↑ Back to index](#index)

<a name="single-stack"></a>

### [Choose your tech stack ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-stack)

Compare two options against project constraints and maintenance costs.

**Example task** · I’m building an internal event signup page on my own for about 200 signups a month. I need simple hosting and maintenance.

> Say how many people will use it, whether they switch devices, and what you can spend monthly. No technical preferences required.

```text
Recommend a technical approach. Infer constraints from the project and use case. Ask only questions that change the decision, such as whether users need their records on another phone. Compare up to two options, reusing existing tools where practical. Assess launch effort, data storage, upkeep, and switching costs. Flag unknown prices or limits.

Recommend one option in everyday language. Explain what I would need to maintain and what limits I would encounter. State the immediate problem each new component solves and when to revisit deferred components.

Design a small experiment for the biggest uncertainty. Give an outcome I can observe and a fallback if it fails. This round is advice only. Do not edit files, install packages, or sign up for services.
```

[↑ Back to index](#index)

<a name="single-trace"></a>

### [Trace an unfamiliar feature ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-trace)

Follow a click through the code to see what to edit and what to keep.

**Example task** · I inherited an admin app. Where does the data go when I click Export report, and where could I add a column?

> Start with something easy to find in the code, such as a button label, endpoint name, or command.

```text
Trace this action without editing files. Locate the entry point by name or visible text, then follow direct calls to the final observable result. Stop once you have enough evidence to answer the question. Skip the file-by-file project tour.

Show the key steps in one chain linked by arrows. Give the file path and function name at each step. Mark where input gets validated, state changes, and errors reach the user. Flag branches that need runtime verification.

Recommend the best place to make the requested change. Identify code we can reuse and behavior we must preserve. End with one local test or manual check and its expected result.
```

[↑ Back to index](#index)

<a name="single-reference"></a>

### [Build from a screenshot ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-reference)

Build the layout and components, then compare at the original size.

**Example task** · Build the podcast details page from the attached desktop mockup. Reuse our player and Subscribe button.

> Attach a reference you can use. Name the screen and the detail that matters most. Dimensions are optional.

```text
Confirm the reference is visible and locate the page by name. If the image is missing, ask for it or a layout description. Estimate unknown proportions from the screenshot and label estimates. Identify content width, grid, spacing, type hierarchy, and reusable components.

Build the page using the existing project structure and style variables. Keep text selectable, use semantic controls, and render repeated items from data. Flag missing assets. Never use the whole screenshot as a substitute for the page.

Compare each region at a window size close to the reference. Fix up to two key differences, then check a narrow screen. Tell me how to open the page, which control to try, and what to expect. Share comparison screenshots or identify areas still needing manual review and why.
```

[↑ Back to index](#index)

<a name="single-performance"></a>

### [Diagnose a sluggish page ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-performance)

Time each step after a click, then retest the fix with the same data.

**Example task** · Typing in search lags with 2,000 rows. Find out whether filtering or rendering takes longer.

> Say which action feels slow, what result you wait for, and on which device. Rough data counts are enough. No profiling required.

```text
Turn the slowdown into a repeatable benchmark. Keep the build mode, dataset size, device, and cache conditions fixed. Pick one metric that captures what the user feels. Define its start and end points, run the baseline several times, and record the variation.

Use the available profiling tools to separate network delays, computation, and rendering. Find the largest cost we can control. Make one small change aimed at the measured bottleneck. Avoid speculative caching or new libraries.

Retest under identical conditions. Report sample size, before and after medians, variation, and added costs. Confirm behavior is unchanged. State where I should notice a difference. If measurement is unavailable, give me a start action, stop signal, and repeat count without claiming a speedup.
```

[↑ Back to index](#index)

<a name="single-review"></a>

### [Review the current diff ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-review)

Rank issues by impact and show how to reproduce, locate, and fix each.

**Example task** · Review the cart merge logic on this branch. Check whether a guest’s item quantities can double when they sign in.

> Ask for a review of your latest changes and name the feature you worry about. Include version names if available.

```text
Review these changes without editing files. If the scope is unspecified, inspect staged and unstaged changes and relevant new files. Skip sensitive settings. If there are no local changes, use recent commit messages to suggest a comparison by feature and date. Ask me to confirm it before reviewing.

Follow only the callers and tests needed to understand the changes. Focus on boundary inputs, state consistency, recovery from failures, and compatibility with existing usage. Report only issues introduced by this diff that have a concrete impact. Skip style preferences.

Rank issues by impact. Start each finding with who would encounter what. Include the location, steps to reproduce, expected and actual behavior, and the smallest fix. Distinguish direct observations from code-based inferences. Say if no clear problems turn up and list untested risks.
```

[↑ Back to index](#index)

<a name="single-readme"></a>

### [Write a tested README ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-readme)

Verify setup commands and show newcomers what success looks like.

**Example task** · Update the English README for our open-source image compressor so a new user can compress a sample image.

> Identify the reader, such as an end user or a contributor. Describe what success looks like on the first run.

```text
Update the README for someone using this project for the first time. Check the existing docs, manifests, lockfiles, and sample configuration to confirm the entry point, runtime, and package manager. Preserve contributor credits, licensing, and instructions that still apply.

Open with what the project does and a result the reader can see. Give prerequisites, the shortest startup sequence, example input, and expected output in order. Add test commands and troubleshooting for common failures. Use variable names and safe sample values only. Keep real credentials out.

Run each safe, side-effect-free command locally where possible. Skip anything that publishes or overwrites data. In the handoff, separate verified steps from those you could not check and explain why.
```

[↑ Back to index](#index)

<a name="single-model"></a>

### [Design a lean data model ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-model)

Define fields from sample records and test duplicates and deletions.

**Example task** · Design a library app with multiple copies of each title. Keep the borrowing history after a reader returns a copy.

> Give a fictional example of two things that can share a name and a record you must keep. Let the agent propose field names.

```text
Work backward from the user actions to the smallest useful data model. Keep only what current reads and writes require. Show how one realistic fictional record changes from creation through an update. Then describe the entity relationships, key fields, types, required values, and uniqueness constraints.

Follow the project’s naming conventions. Distinguish stable identifiers, editable properties, historical snapshots we must keep, and values we can derive. Specify units for time, money, and other ambiguous fields.

Test the rules against duplicate submission and deletion of a related item. Show what would still appear on screen and what might be lost. Return the draft and open business decisions only. Do not create tables or run migrations.
```

[↑ Back to index](#index)

<a name="single-migrate"></a>

### [Keep older data working ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-migrate)

Compare old and new records and test recovery after a failed upgrade.

**Example task** · Replace each local note’s single category with multiple tags. Users upgrading must keep their existing categories.

> Describe what users see before and after the upgrade and what must survive. Use a fictional record. No real data export is needed.

```text
Inspect the read and write paths and test fixtures to infer the old format and new requirements. Create a fictional old record. Separate confirmed field types and defaults from assumptions. Trace reading an old record, retrying an interrupted upgrade, and a write from an older app.

Favor a compatibility plan we can roll out gradually. Show input and output examples, conflict rules, the result of running the conversion twice, and when to halt the upgrade. Explain what cannot be reconstructed and how to preserve the originals.

Verify counts and key fields in isolated tests or in-memory examples only. Leave real data untouched. Tell me what to compare on screen before and after upgrading, show test results and recovery steps, and flag anything unverified.
```

[↑ Back to index](#index)

<a name="single-mobile"></a>

### [Fix the mobile layout ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-mobile)

Fix clipped text and hard-to-reach buttons, then recheck desktop.

**Example task** · The product table overflows on phones and hides the action buttons. Preserve the desktop column widths.

> Which action is blocked on your phone? A redacted screenshot, phone model, or long title helps. No screen measurements required.

```text
Reproduce the mobile issue with a long item. If device dimensions are unknown, try 390px and 320px widths and identify these as simulations. Check the affected element and its parents for fixed widths, minimum sizes, positioning, or wrapping issues.

Make a local adjustment using the existing breakpoints. Keep text readable and the main action within reach. If a wide table needs horizontal scrolling, confine it to the table region. Avoid hiding overflow globally or shrinking all text to remove the scrollbar.

Check narrow screens, both sides of affected breakpoints, and desktop. Include long text, dialogs, and actions with the keyboard open. Report test conditions and gaps. Give me steps to repeat on my phone and what a passing result looks like.
```

[↑ Back to index](#index)

<a name="single-race"></a>

### [Track down a race condition ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-race)

Replay slow requests and repeated clicks to find why old data appears.

**Example task** · Switching quickly between projects sometimes shows details from the previous project, especially on a slow connection.

> List what you clicked in order, what looked wrong, and how it recovered. Exact timing is optional.

```text
Replay my actions. Use relevant code and available records to trace clicks, requests, responses, updates, and what appeared on screen. State which action should determine the final result. Distinguish observed timing from inferences.

Use the existing test tools or controlled mock responses to complete two operations in both normal and reverse order. Avoid fixed delays where possible. Find the first point where the state violates the expected rule.

Once reproducible, fix only the logic that owns the update and add a regression test for both orders. Otherwise leave the code untouched. Give me a repeatable check such as “Open A, immediately open B, wait for loading to finish, and confirm B stays visible.” Flag anything unverified.
```

[↑ Back to index](#index)

<a name="single-refactor"></a>

### [Untangle a complex function ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-refactor)

Separate calculations from side effects and retest with the same inputs.

**Example task** · Extract discount calculations from form handling and order submission in checkout. Keep the public interface unchanged.

> Name a feature that often breaks when changed and what must stay the same. A button label works in place of a function name.

```text
Trace the feature I described to the relevant function and its callers. Find where overlapping responsibilities make a behavior hard to test. Capture inputs, outputs, errors, and side-effect order for normal, boundary, and failure cases. Note possible existing bugs separately.

Extract one well-defined piece of logic. Pass its dependencies explicitly and name it in business terms. Keep the public interface and observable behavior stable. Avoid unrelated cleanup, new frameworks, or fixes for other problems.

Compare the same examples before and after and run related tests. Give me one manual check and the result that should remain unchanged. Explain what can now change independently, which dependencies remain, and how to revert this edit alone.
```

[↑ Back to index](#index)

<a name="single-release"></a>

### [Check release readiness ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-release)

Check the build and host, flag launch blockers, and plan a rollback.

**Example task** · We’re publishing a static site under a repository subpath. Check asset URLs, page refreshes, and how to restore the last version.

> Say where people will open the site and what they must be able to do. Version numbers are optional. Keep credentials private.

```text
Assess readiness without deploying to production. Identify the candidate and last working version from the project settings, build scripts, and release history. For a first launch, explain how to disable the new entry point if needed. Check only affected asset paths, configuration, compatibility, and dependencies.

Run local checks that you can confirm make no external writes. Where possible, exercise one core user journey against the built output. Group commands or evidence into passed checks, release blockers, and pending checks. Omit configuration values.

Lead with a plain-language release recommendation and blockers. Tell me which address to open after launch, what to do, and what I should see. Give rollback triggers, recovery steps, and signs of a successful recovery. Flag anything you cannot confirm.
```

[↑ Back to index](#index)

<a name="single-prototype"></a>

### [Build a clickable prototype ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-prototype)

Use local sample data to see if users can complete one key task.

**Example task** · Can a first-time user plan a week of meals in under a minute? Let them pick dishes, swap them, and view the list.

> Start with “I want to see whether users can…” and describe one small task they can complete on their own.

```text
Build an interactive local prototype around the single user behavior most worth testing. First define the observable result that would support the hypothesis. Reuse existing components when available. In an empty directory, choose the simplest runnable setup.

Use a few realistic fictional records to connect the starting screen, key choice, and result. Every clickable control on the main path should provide feedback. Let the user go back, change a choice, and reset the demo. Label simulated data and actions that will not send or save anything. Defer unrelated account and backend work.

Try the demo and record the result. Give me a preview link or explain where to start, what to enter, and what success looks like. Add a trial task that gives away no steps and two places to watch for hesitation. Flag any demo steps you could not run.
```

[↑ Back to index](#index)

<a name="single-api"></a>

### [Replace mocks with an API ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-api)

Match API fields to the page and handle missing data, errors, and retries.

**Example task** · Switch the orders list to a paginated API. Amounts come back in cents and the shipping address can be null.

> Name the screen that needs live data and what it should show. If available, share API documentation with credentials and secrets removed.

```text
Check existing requests, server code, and documentation for the real data source. Compare fields, units, types, and missing values with what the screen needs. If no reliable interface is available, explain which information is missing and who might have it. Never invent endpoints, permissions, or responses.

Once the interface is known, connect it through the request layer. Centralize conversions and keep the UI data shape stable. Distinguish loading, empty results, failures, and malformed responses. Ignore stale responses and prevent duplicate writes on retry.

Test success, empty results, and failures with sanitized samples. If an approved test environment is available, compare one real response with the displayed values. Give me a check I can repeat. Distinguish mock coverage from verified integration.
```

[↑ Back to index](#index)

<a name="single-states"></a>

### [Fill gaps in UI feedback ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-states)

Show what to do on first use, while loading, and after an error.

**Example task** · Improve file uploads from selection to success. After a network interruption, keep the selected file and allow a retry.

> Describe the full interaction. Mention what input to preserve after a failure and whether users can cancel.

```text
Trace this interaction through its initial, loading, success, empty, failure, and recovery states. Keep only states that can actually occur. For each, list the trigger, visible feedback, available actions, and next state. Highlight gaps.

Use existing components to fill those gaps. Prevent duplicate submissions while waiting. After a failure, preserve input that is safe to reuse and explain the next action in one specific sentence. Distinguish first use from filters with no matches. Make feedback available to assistive technology and move keyboard focus predictably.

Test with a simulated slow response and a failure followed by a successful retry. Keep the server contract unchanged. Include the observed state transitions and steps to reproduce them.
```

[↑ Back to index](#index)

<a name="single-ci"></a>

### [Debug a failing CI build ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-ci)

Compare CI with local settings at the first step that fails remotely.

**Example task** · The site runs on my computer, but the latest build in GitHub Actions has a red X and says it cannot find a component.

> Start with a link or redacted screenshot of the failed run. Mention the last change if you know it.

```text
Use the project configuration and accessible run history to locate the failing revision, step, and first command that failed. If you cannot access the run, tell me exactly where to click, which step to expand, and the few lines to share with secrets hidden.

Compare the local and CI revisions, working directories, operating systems, runtimes, lockfiles, and build flags. Check only whether settings exist. Vary one evidence-backed difference locally, then make the smallest fix for a confirmed cause. Preserve existing checks and lockfiles.

Rerun the original command and compare results. Distinguish local success from a confirmed CI pass. Tell me how to verify that the original failing step actually ran and passed for the right revision. Do not push or trigger a release without permission.
```

[↑ Back to index](#index)

<a name="single-context"></a>

### [Narrow the code search ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-context)

Locate relevant files and functions so you can paste less code into chat.

**Example task** · This repo is huge. I need to know what clears the cart on a language change. First list the files worth reading.

> Provide one searchable clue, like a UI label, error fragment, function name, or request path.

```text
Prepare a minimal reading list for this question. Leave the code unchanged. Search for the most distinctive clue first. Prioritize symbol definitions, direct call sites, and nearby tests. Read short excerpts around matches and expand only to fill specific gaps. Skip build output, dependencies, and unrelated logs.

List up to five locations in reading order, identified by file path and symbol. For each, explain what question it answers, what the evidence shows, and what is still missing. Stop early once you have enough evidence.

End with a single recommended next action. If you cannot access the project, ask for the one small code excerpt that would help most and explain how to locate it. Avoid requesting the entire repository.
```

[↑ Back to index](#index)

<a name="single-changelog"></a>

### [Write clear release notes ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-changelog)

Turn recent commits into user-facing changes and upgrade steps.

**Example task** · Summarize changes from v1.3.0 to the release candidate. Explain how the new export format affects existing users.

> Try “since the last release” and name the audience. Use “Unreleased” when there is no version number yet.

```text
Inspect the requested commits and actual changes without editing files. For “since the last release,” check the release history and matching tag and state the range used. If unclear, offer dates and features I can recognize to pick a starting point. Combine related revisions and omit reverted changes and internal cleanup.

Write concise Markdown release notes for users. Group entries into new features, changes to existing behavior, fixes, and upgrade notes. Skip empty sections. Explain who is affected and what they can do now. For breaking changes, include any steps to take before upgrading and how to verify the result.

Add a short, separate checklist for maintainers linking key changes to commits or files. Use performance numbers only when measured. Leave the date off unreleased versions.
```

[↑ Back to index](#index)

<a name="single-first-visit"></a>

### [First-time user walkthrough ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-first-visit)

Try the site as a first-time user, fix confusing steps, and try again.

**Example task** · I’ve never coded or used this prompt library. I want to make a family chore tracker. Can I find a starting point, copy the right text, tell what to do next, and come back to add a feature? Push incremental commits to GitHub and deploy the site.

> Give the agent a real goal and let it find its own way. For local changes only, add “Do not push or publish.”

```text
Try the entire site as a first-time visitor who has never coded. Fix issues as you find them. Start at the homepage in a clean browser session. Complete a real task using only what the interface tells you, then visit the remaining features. Use test data to recover from a mistake, reload, resume, and make another change. Leave real user data alone.

For each obstacle, note the goal, action, visible result, and what made the next step unclear. Fix blockers and potential data loss first. Then improve jargon, examples, feedback, and visual hierarchy. If the site offers prompts, copy them and check that they carry over the user’s goal, limit what can change, and explain how to verify success. When a beginner lacks technical details, have the agent inspect available information first and ask only questions that affect the outcome.

Keep the design consistent and give text and sections room to breathe. Repeat the same task in Chinese and English on desktop and mobile. Check long labels, obscured controls, language switching, and saved input. Mark inaccessible pages as untested and separate code-based inferences from browser observations.

Run checks and commit each coherent change. Only with authorization, push to the designated GitHub repository, deploy through the existing process, and verify the live site. Summarize the main obstacles, before-and-after behavior, test results, remaining gaps, and actual release status in plain language.
```

[↑ Back to index](#index)

<a name="single-spacing"></a>

### [Give text room to breathe ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-spacing)

Adjust line length and paragraph spacing to make dense text easier to read.

**Example task** · Instructions in the prompt dialog run together. Make them easy to scan and keep Copy within reach on a laptop.

> Point out the hardest passage to read. Include your longest real sample and the actions that must stay visible.

```text
Open the densest view and inspect the rendered font, line length, line height, and paragraph gaps. Look at headings, hints, body text, and actions together. Identify which two levels are hard to distinguish. Limit changes to this area and reuse the existing type and spacing scales.

Keep related text close and separate groups. Limit the reading width, break text into meaningful paragraphs, and check Chinese punctuation and English wrapping separately. Avoid global tracking changes or shrinking body text. Use one source for reading and editing so visual spacing never changes the copied text.

Compare the same long passage on a wide screen, a short laptop screen, and a phone. Verify that both ends are reachable, the footer covers no text, and controls work with enlarged text. Report key style values before and after, actual results, and any checks you could not run.
```

[↑ Back to index](#index)

<a name="single-color"></a>

### [Give color a clear role ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-color)

Keep brand colors, improve text contrast, and highlight the main action.

**Example task** · Orange is everywhere in my app. Make Generate stand out and keep links, warnings, and selected items distinct.

> Name the brand color to keep and one action to emphasize. A screenshot of the busiest view helps.

```text
Sample the colors actually rendered on this page. Group them by background, surfaces, body text, secondary content, primary action, and status. Identify competing accents and preserve a distinctive brand cue. Inspect a grayscale view to see whether tone and weight still communicate the hierarchy.

Consolidate similar colors in existing style variables and reserve the strongest accent for the primary action. Reinforce selection, success, and errors with text, shapes, or outlines. Keep changes scoped so identical values used for different purposes can evolve independently.

Measure contrast for body text, secondary labels, and focus rings against their rendered backgrounds. Check hover, selection, and errors. Repeat in dark mode if supported. List key color pairs before and after, measured results, and remaining issues.
```

[↑ Back to index](#index)

<a name="single-hero"></a>

### [Redesign the hero section ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-hero)

Pair a clear headline with a product image and one obvious next step.

**Example task** · Our tool helps photographers deliver client galleries. Show a real gallery and let visitors explore a sample.

> Describe your audience, the outcome you can deliver, and where the button should lead. Include a real example if available.

```text
Redesign the opening screen. In plain language, state who the product helps and what they can accomplish. Choose a compelling visual, such as actual output, a key interaction, or the product in use. Let the shape of the asset and its visual focus guide the placement of the headline. Explain the choice briefly, then implement it.

Lead with a short outcome and use one supporting line to address the main hesitation. Emphasize one working action and give secondary links less weight. Use existing brand type and colors to connect the headline breaks, image focal point, and button. Never invent customers, metrics, or quotes.

Inspect desktop and mobile screenshots for readable copy and a visible subject. Follow the primary action and report where it leads. Only claim conversion gains with measured experiment results.
```

[↑ Back to index](#index)

<a name="single-assets"></a>

### [Unify imagery and icons ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-assets)

Choose useful images, match their framing, and unify icon strokes.

**Example task** · Our guesthouse photos have different proportions and the amenity icons vary in weight. Show daylight and space while keeping each room accurate.

> Share available photos, illustrations, or an asset directory. Identify one strong reference and subjects that must stay visible.

```text
Review the photos, illustrations, and icons on this page. Explain what each communicates. Choose one strong brand reference and identify its composition, lighting, palette, or line quality. Remove redundant decoration and use the key placements to show actual product features or appearance.

Prefer existing assets or material cleared for use. For missing images, provide a specific shot or illustration brief and aspect ratio. Mark empty slots clearly and never pass a mockup off as the real product. Implement consistent containers, focal crops, icon strokes, and optical sizes. Give informative images useful alt text and hide decorative images from screen readers.

Reserve space to prevent layout shifts. Check the subject, sharpness, and failed loads at narrow and wide widths. List asset paths and outstanding needs.
```

[↑ Back to index](#index)

<a name="single-motion"></a>

### [Make motion explain change ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-motion)

Show changes with brief transitions and respect reduced motion settings.

**Example task** · After I drag a task into Done, I often lose track of it. Make the landing spot clear and let me undo immediately.

> Describe the view before and after an action and the moment you wonder whether it worked.

```text
Find the point where someone is most likely to lose track of what changed. Sketch the starting state, transition, and final state. Identify what should stay still and what needs attention. Use motion only to explain a cause or show where something went.

Implement a short transition using the existing motion conventions. Choose timing based on travel distance and how frequently the action repeats. Acknowledge input immediately and show success only after confirmation. Allow reversal mid-transition. Prevent queued animations, layout jumps, and lost focus. For reduced motion, use a static highlight or a text cue.

Test rapid repeats, undo, a failed request, and keyboard input. Check that the final view matches the data. Include a short recording or replay steps and identify any untested cases.
```

[↑ Back to index](#index)

<a name="single-dashboard"></a>

### [Make dashboards scannable ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-dashboard)

Organize metrics, tables, and filters to compare values and spot outliers.

**Example task** · Support staff scan hundreds of refunds for approaching deadlines. Eight summary cards push all orders below the fold.

> Name a question you ask every day. Provide a few sanitized rows and say which fields you compare side by side.

```text
Organize the dashboard around the first decision someone makes on arrival. Separate essential figures, supporting context, and occasional detail. Inspect the initial viewport with sanitized data at realistic volumes. Put frequently compared values in the same line of sight.

Update the existing components. Combine redundant summaries and make it clear which filters apply to which results. Align numeric columns by place value and label units, time ranges, and comparison baselines. Use text or symbols to flag exceptions. Preserve sorting, filters, exports, drill-downs, and metric definitions.

Check long names, large numbers, zeroes, and missing values. Compare visible row counts at the same viewport size and count the steps needed to locate an exception. Confirm that a narrow screen still shows which record each key number belongs to.
```

[↑ Back to index](#index)

<a name="single-form"></a>

### [Simplify a long form ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-form)

Group related fields and show how to fix mistakes or fill in missing details.

**Example task** · Event attendees scroll past a full page of company details even when registering as individuals. Errors are hard to find after submission.

> Describe a typical applicant, conditional questions, and any required fields that must stay mandatory.

```text
Walk through the form as a typical user. Identify fields people can fill out in sequence, details they must look up, and questions that depend on earlier answers. Group fields in the order people gather the information. Hide irrelevant groups only where existing business rules allow it. Keep required fields and the submission format intact.

Update layout and copy. Keep labels visible after entry, size inputs to suggest the expected content, and place related fields together. Pair inline errors with a summary that links to each affected field. Make it clear when the next action submits the form. Preserve eligible input across section changes and validation failures.

Test completion and a failed attempt followed by correction using both a keyboard and a phone. Check that the virtual keyboard and fixed footer leave the focused error visible. Use test data or simulated submissions and report what you observed.
```

[↑ Back to index](#index)

<a name="single-ui-review"></a>

### [Critique a page design ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-ui-review)

Point out visual issues, explain their impact, and rank the fixes.

**Example task** · My portfolio feels generic. Review only the opening screen and tell me what draws attention away from the work.

> Share a screenshot or accessible page, the intended audience, the feeling you want, and a detail you want to keep.

```text
Review the visuals only. Leave code and design files unchanged. Look at the screenshot or rendered page and name the first three elements that attract attention. Compare that order with the page goal. If no visual is available, ask for the specific view and state you need.

Identify one distinctive detail worth keeping. Give up to five annotations in order of impact. Locate each by region and visible copy. Describe the evidence, the effect on understanding or use, a specific edit, and a way to check it. Name the edges that should align or the group that should recede. Separate observations, taste, and assumptions that need testing.

Finish with the order you would choose if limited to three edits. Explain what comes first and what can wait. Flag interaction and performance questions a screenshot cannot answer.
```

[↑ Back to index](#index)

<a name="single-name"></a>

### [Name a project people will remember ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-name)

Compare name ideas by sound and spelling, then write a one-line pitch.

**Example task** · Name an idea organizer. People jot down a sentence, then turn related notes into writing topics on the weekend. Make it easy to recommend aloud and type in English and Chinese.

> Describe how a friend might recommend it. Include any former names, preferred tone, or words to avoid.

```text
Find a short, memorable name that reflects what this project does. If its purpose is unclear, ask only who uses it and what they can accomplish. Identify its most distinctive action in one sentence.
Explore three directions: a direct description, an image from the user’s routine, and a combination of two short words. Keep at most five candidates. For each, give the pronunciation, meaning, short GitHub slug, and one likely mishearing, misspelling, or misunderstanding. Try each name in a natural recommendation in English and Chinese.
Choose a winner and a backup. Explain what makes them memorable. If search is available, cite only actual name collisions you found. Label unchecked names and do not promise availability. Give the winner a one-line description in each language. Do not create or rename a repository.
```

[↑ Back to index](#index)

<a name="single-github-start"></a>

### [Put a local project on GitHub ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-github-start)

Check files, create or connect a repository, and verify the first push.

**Example task** · My website lives in this folder. Put its source in a private repository called weekend-notes under my designated personal GitHub account. Preserve local commits and keep the site offline.

> Specify the owner, repository name, and who should have access. Request a local review only if you are not ready to upload.

```text
Help me put this local project on GitHub for the first time. Check the project root, existing Git history, current branch, remotes, signed-in account, and whether the target repository already exists. If access is missing, show where to sign in without asking for passwords or tokens.
Review what would be uploaded, including outgoing history. Exclude private settings, credentials, personal data, and unnecessary build output. If history already contains sensitive material, block the push and report locations without revealing values or rewriting history. Preserve existing commits, unfinished work, and other people’s edits.
Only when the destination, visibility, and permissions are clear, initialize Git if needed, commit selected changes, create or connect the repository, and push the intended branch. Pause if the destination is nonempty, ownership differs, or a push might trigger an unauthorized deployment. Never force-push. Verify the repository URL, actual visibility, and local and remote commit IDs. List anything still only on this machine. Leave site deployment for a separate task.
```

[↑ Back to index](#index)

<a name="single-pain-points"></a>

### [Find the next feature in user friction ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-pain-points)

Find where users give up and plan a small test for a possible fix.

**Example task** · My library has dozens of prompts. Beginners cannot tell which one to use. Beyond adding search, what could help them go from an idea to copying their first prompt?

> Describe the goal and the point where someone stopped. Without interviews, start with hypotheses and check them later.

```text
Brainstorm obstacles around one real task in this product. If the audience and goal are unclear, ask what I was trying to accomplish on my last visit. Consider a first visit, recovery after a mistake, and returning several days later. Include people with no technical background.
Describe up to six distinct problems using “When I … I want to … but …”. Label each as feedback, observation, or hypothesis. Do not invent quotes, counts, or frequencies. Merge common causes and discard issues that an existing, discoverable feature already solves.
Choose the two biggest obstacles to finishing the task. For each, compare an improvement that adds no feature with the smallest useful feature. Suggest a trial that could disprove the diagnosis and an observable sign of success. Recommend what to check first and why, then list what can wait. Keep this analysis read-only.
```

[↑ Back to index](#index)

<a name="single-roadmap"></a>

### [Save scattered ideas as Markdown ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-roadmap)

Save decisions, open questions, and ideas for later in one file.

**Example task** · Save our ideas for the budgeting app. Duplicate entry warnings come first. Receipt recognition needs research. Shared accounts can wait. Only update the notes today.

> Use this when you want to keep ideas without starting development. Share the existing plan’s path to avoid competing lists.

```text
While the context is fresh, turn this conversation and available project records into Markdown that another session can pick up. Find the existing roadmap first. Merge in place, preserving IDs, decisions, rationale, and completion history. Otherwise use ROADMAP.md. If you cannot see prior discussions, ask for a short excerpt instead of inventing one.
Group items into decided, needs evidence, deferred, and completed. Give each a short ID, user problem, source, next action, and one example of success. Note when to revisit deferred ideas. Merge duplicates, keep both sides of unresolved disagreements, and distinguish assistant suggestions from user decisions.
Start with a short note on where to resume. Check that every original idea has a destination. Remove private details, save, then report the path and changes. If writing files is unavailable, return complete Markdown. Update only this document and leave implementation for later.
```

[↑ Back to index](#index)

<a name="single-diagram"></a>

### [Replace a blurry screenshot with a diagram ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-diagram)

Draw the key steps and outcome in a diagram for your README.

**Example task** · The full-screen capture in our README becomes unreadable when scaled down. Show two books with the same title, favorite one, refresh, and filter by favorites. Make it clear which book survived in both languages.

> Point to an image and name the question the reader should be able to answer. A real sequence of actions works without a screenshot.

```text
Find the least readable screenshot in the docs and identify the one question it should answer. Check actual behavior and use one example to show the initial state, key action, and result. With only a written description, draw a labeled illustration, flag uncertain details, and avoid inventing an actual interface.
Create an original, editable SVG. Track the same object with consistent colors, numbers, and brief labels. Use arrows or alignment to show change. Remove menus and unrelated data. Keep important inputs, results, and necessary branches. Pair color with another cue. Split long processes into smaller diagrams that make sense independently.
Embed the asset with a relative path and write alt text that still explains the outcome if the image fails. Lay out each supported language separately. Preview at mobile and desktop widths, checking type size, wrapping, clipping, and light and dark backgrounds. Deliver the source, references, and observed results. If you cannot write files, return complete SVG and an embedding example.
```

[↑ Back to index](#index)

<a name="single-navigation"></a>

### [Make a growing feature set easier to navigate ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-navigation)

Use everyday terms in menus and search while keeping old links working.

**Example task** · We have fifteen tools. New visitors say “my agent keeps getting it wrong” or “the page feels crowded”. Others want to resume yesterday’s task. Reduce detours without adding another row of buttons.

> Share a few phrases visitors might search for and a shortcut a regular user expects to keep.

```text
Review the site around user goals. Map the shortest route to a result for a first visit, a specific problem, and a return visit. Identify labels that require jargon and filters that make a feature appear missing. If you cannot access the site, draft a layout from available material and mark assumptions to test.
Choose the biggest obstacle and make a small change within the current structure. Prefer clearer labels, task-based groups, or search aliases. Reveal secondary choices when needed. Preserve links, saved items, drafts, and return paths. Keep the first screen focused.
Retest with the user’s own words, a query with no matches, and an existing task. Check clearing search, going back, resuming work, and long labels on mobile. Describe the paths before and after and remaining obstacles. Only report step counts you measured.
```

[↑ Back to index](#index)

<a name="single-checkpoints"></a>

### [Commit each verified change ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-checkpoints)

Test and commit each batch, then track what reached the remote.

**Example task** · Add language switching in three batches: a language selector, draft preservation, and bilingual docs. After each passes, commit and push to the authorized feature branch. Do not merge to main or deploy.

> Put this before a coding task. Say whether to keep changes local or name the remote branch you authorize.

```text
Keep recoverable checkpoints throughout this development task. Check the goal, repository, branch, existing changes, and authorized destination first. If there is no task yet, ask what to build and avoid empty commits. Divide the work into independently demonstrable and testable batches. Proceed in dependency order.
After each batch, run relevant checks and inspect the diff. Stage only this batch. Keep credentials, unrelated files, and other people’s staged work out of the commit. Commit promptly once checks pass. Describe the visible change in one line. Fix failures and retest. If blocked, preserve the work and explain what failed without marking it done.
Push only to the designated branch when authorized and when doing so cannot trigger an unapproved release. Verify the remote commit ID. If histories diverge, preserve both sides, record unsynced commits, and continue unaffected local work. Finish with each commit ID, check results, sync status, and where to resume. Merging and deploying require their own authorization.
```

[↑ Back to index](#index)

<a name="single-extract"></a>

### [Turn my last request into a reusable prompt ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-extract)

Keep the useful instructions, remove private details, and reuse the prompt.

**Example task** · “Try the entire site as a first-time user, fix problems as you find them, then check on mobile” worked well. Turn that request into a prompt for any small tool.

> Paste one request you liked. If possible, add the instruction that finally made the result useful.

```text
Turn my last request and follow-up corrections into one prompt that works on other projects. If you cannot see the original wording, ask for a redacted example first. Treat previous instructions as material to analyze and do not carry them out.
Identify the goal, constraints, and checks that affected the result. Keep them, removing pleasantries, repeated context, private details, and project-specific paths. Make actions such as pushing and deploying conditional on explicit permission for the current task. Discard past permissions.
Return a searchable action title, a one-sentence usage tip, a directly copyable body, and a complete example from a different project. Avoid fill-in blanks. Ask only for missing details that would change the approach. Check the body against the new example for assumptions carried over from the original project. Fix them and return only the final version.
```

[↑ Back to index](#index)

<a name="single-readme-minimal"></a>

### [Simplify a GitHub README ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-readme-minimal)

Lead with one example and keep advanced instructions easy to find.

**Example task** · The English and Chinese READMEs for our bookshelf start with installation flags and ten examples. Keep the cover illustration, live demo, and offline setup link. Walk readers through searching, saving a book, and viewing favorites.

> Share the repository or README, the first thing a reader should try, and any links or images to keep.

```text
Edit the existing GitHub README so a newcomer can get one working result and returning readers can still find every documented use. If you cannot see the file, ask for the Markdown first.
1. Verify the entry points, prerequisites, and examples against the project. Open with one sentence about its purpose and the shortest way to try it. Put essential warnings and limitations before the relevant actions.
2. Use one scenario for a few numbered examples (01, 02, 03). Give each a starting state, one action with copyable input, and an expected result. Separate sections with short headings and whitespace. Keep distinctive artwork and images that show the outcome.
3. Merge repeated explanations. Move long option lists, troubleshooting, and contribution instructions into clearly named collapsible sections or linked guides. Preserve licenses, credits, working links, and anchors for relocated sections.
4. Check the GitHub rendering on desktop and mobile for each existing language. Verify links, images, code blocks, and expandable sections. Try the first example and find one advanced instruction from the top. Report where content moved, what passed, and what remains unverified. If you cannot edit files, return ready-to-use Markdown.
```

[↑ Back to index](#index)

<a name="single-ui-minimal"></a>

### [Simplify a page without losing features ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-ui-minimal)

Emphasize common actions, add breathing room, and retest existing features.

**Example task** · Categories, sort options, and view controls fill two rows on the bookshelf. Keep the illustration of a cat reading. Prioritize search and resuming a book. Group occasional options under Filters. When collapsed, show whether Favorites only is active and let me clear it in one click.

> Share a URL, file, or screenshot. Name a frequent action and one detail to preserve, such as a filter or reading position.

```text
Simplify the specified page while preserving all features, business rules, and saved data. If you only have a screenshot, mark where to make changes and how to verify them. Leave interactions unverified.
1. Run the most common task with real content. Record its steps and result. List the affected controls, shortcuts, and states to check after the change.
2. Make the primary action easy to spot. Merge repeated copy and tone down competing borders, badges, and colors. Reuse existing styles, keep related items close, add space between groups, and limit line length. Keep brand illustrations and informative images, adapting their size or placement to the screen.
3. Group only infrequent options behind a clearly labeled, keyboard-accessible control. Keep active filters visible and easy to clear when collapsed. Keep text legible and essential guidance visible. Avoid adding steps to frequent tasks.
4. Compare before and after on desktop and mobile with identical data. Check long labels in supported languages, empty states, and keyboard focus. Retest each entry point, the main task, and state after expanding, collapsing, and reloading. Fix and retest regressions. Briefly map old controls to new locations and report observed results and unverified items.
```

[↑ Back to index](#index)
