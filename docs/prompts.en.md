[简体中文](prompts.md) · **English** · [Open the app ↗](https://iphsiibl.github.io/vibecue/?lang=en)

<a name="index"></a>

# VibeCue · Prompt library

Pick a task below and use the copy button on its code block. Add your goal and constraints above the prompt before sending it to your coding assistant. For a workflow, verify each step before moving on. Open any title in the app to customize the prompt and save progress.

| [Workflows](#all-workflows) · 12 | [Standalone prompts](#all-prompts) · 32 |
| --- | --- |
| [Build an MVP from scratch](#mvp) · [Prototype an interaction](#creative) | [Scope the first release](#single-mvp) · [Choose your tech stack](#single-stack) · [Design a lean data model](#single-model) · [Build a clickable prototype](#single-prototype) |
| [Extend an existing app](#feature) · [Integrate an AI feature](#api) | [Define a feature request](#single-change) · [Trace an unfamiliar feature](#single-trace) · [Keep older data working](#single-migrate) · [Replace mocks with an API](#single-api) |
| [Find and fix a bug](#debug) · [Fix a performance bottleneck](#performance) | [Pinpoint the root cause](#single-debug) · [Diagnose a sluggish page](#single-performance) · [Track down a race condition](#single-race) · [Debug a failing CI build](#single-ci) |
| [Design a responsive page](#ui) · [Design a landing page](#web-design) · [Redesign an existing page](#ui-redesign) · [Unify a product’s UI](#ui-system) | [Polish the visual hierarchy](#single-polish) · [Build from a screenshot](#single-reference) · [Fix the mobile layout](#single-mobile) · [Fill gaps in UI feedback](#single-states) · [Give text room to breathe](#single-spacing) · [Give color a clear role](#single-color) · [Redesign the hero section](#single-hero) · [Unify imagery and icons](#single-assets) · [Make motion explain change](#single-motion) · [Make dashboards scannable](#single-dashboard) · [Simplify a long form](#single-form) · [Critique a page design](#single-ui-review) |
| [Refactor in small steps](#refactor) | [Add missing edge cases](#single-tests) · [Review the current diff](#single-review) · [Untangle a complex function](#single-refactor) · [Narrow the code search](#single-context) |
| [Deploy a static site](#release) | [Prepare a chat handoff](#single-handoff) · [Write a tested README](#single-readme) · [Check release readiness](#single-release) · [Write clear release notes](#single-changelog) |

<a name="all-workflows"></a>

## Workflows

<a name="mvp"></a>

### [Build an MVP from scratch ↗](https://iphsiibl.github.io/vibecue/?lang=en#mvp)

Turn an idea into a working first release. Test the core task and decide what comes next.

**Example task** · Build a local income tracker for freelancers. Enter an amount and a client, see monthly totals, and keep the records after a refresh.

#### 1 · Define the scope

> Describe who will use it, when, and the one thing they need to accomplish. The tech stack can wait.

```text
Narrow this idea to a first release one person can try in a few minutes. Hold off on coding.
Describe the user, trigger, and observable outcome in one sentence. Map the shortest path to that outcome. Separate essentials from work that can wait for the next release.
Give three acceptance examples covering normal use, no data, and a user mistake. Specify the starting state, action, and expected result for each.
Ask up to two questions only if the answers would change the core flow or how data is saved. Label other assumptions and finish with a short scope checklist.
```

#### 2 · Choose an approach

> Include the scope and acceptance examples. For an existing project, add the entry point or start command.

```text
Plan the shortest path from input to result within the agreed scope. Read only the project guidance, dependency list, and relevant entry points. For an empty project, choose a low-maintenance approach suited to the target environment.
Trace how one input gets validated, stored, and displayed. Identify the decision most likely to cause rework and the cheapest way to test it.
Propose two or three small changes in order. Name the files, visible outcome, and verification method for each. Reuse existing components and dependencies where possible and justify additions. Deliver the plan before editing any files.
```

#### 3 · Build the core flow

> Use this once the plan looks feasible. Include a realistic input with sensitive details removed.

```text
Implement the main use case from the agreed plan. Inspect the working tree first and preserve uncommitted work. Test the riskiest assumption early. Trace one concrete input through the UI, business rules, and actual data destination.
Edit only files needed for this path. If an external service needs a mock, isolate it at the call boundary. Mark what remains disconnected and keep mock results separate from live verification.
Start the project and complete the core task. Report only the start command, sample input, observed output, and any gaps. If you cannot run it, explain why and give the shortest steps to verify it.
```

#### 4 · Cover edge cases

> List anything that broke in the main flow or confused you on your first try.

```text
Check the implementation against the first release's acceptance examples. Address anything blocking the core task first. Then test empty data, invalid input, and retrying after failure. If data should persist, check it after a refresh or restart.
Reproduce each gap and fix only what affects acceptance. Give users a clear recovery action and preserve their input. Add a test that catches a violation of the business rule most likely to regress.
Rerun affected checks. Return a compact checklist of observed results, evidence of failures or reasons for skipped checks, and any trade-offs that still need a decision.
```

#### 5 · Plan the next release

> Try it yourself. If you saw a first-time user get stuck, describe what happened.

```text
Review the first release as a new user. Follow the instructions to launch it and complete one core task with isolated test data. Keep existing user data intact. Fill any gaps in the existing setup, trial, or data storage instructions.
Summarize what works, what remains blocked, and what is unverified, with brief evidence. If feedback is available, choose one change that directly improves the core task. Write a follow-up request with current and desired behavior, what must stay intact, and one acceptance example.
If no feedback exists, suggest one concrete observation to make during a trial. Never invent feedback. Leave implementation for the next round.
```

[↑ Back to index](#index)

<a name="feature"></a>

### [Extend an existing app ↗](https://iphsiibl.github.io/vibecue/?lang=en#feature)

Trace the code, scope a new feature, then test it alongside the behavior users rely on.

**Example task** · Add a customer filter to the order list. Combine it with the date filter and keep the date range when the customer filter is cleared.

#### 1 · Define the change

> Describe what happens today, what should change, and one behavior you need to preserve.

```text
Translate this request into specific changes to existing behavior. Check the relevant page or entry point and nearby tests for similar cases. Label anything you cannot verify as an assumption.
Make a three-row before-and-after comparison for the new use case, an existing use case, and one edge case. Use concrete inputs and outputs. If the new and old rules conflict, identify the decision I need to make.
Leave the code untouched. Finish with what changes, what stays the same, and what is outside this task.
```

#### 2 · Trace the impact

> Include the behavior comparison and the path to a similar feature if you know one.

```text
Trace one real action from its entry point through state updates, data reads and writes, and rendering. Search by symbol and expand only the definitions and callers that affect a decision.
Name the key files and functions, similar code to reuse, the smallest change points, and existing entry points at risk. If an interface or storage format changes, explain how older data and callers will keep working.
Order the plan by dependency. Provide one check per change and flag modules that can stay untouched. Do not edit code yet.
```

#### 3 · Add the feature

> Include the affected areas and examples. For data migrations, establish compatibility and recovery steps first.

```text
Implement the agreed behavior and plan. Review outstanding edits and record the baseline for the most relevant existing tests. Add a case for the new behavior using current test tools and confirm it fails for the expected reason before changing the implementation. If there is no harness, document repeatable manual steps and the baseline.
Follow the surrounding code and make the smallest change that passes the new case. Preserve public interfaces and defaults for older data. Skip unrelated moves, formatting changes, and new frameworks.
Rerun new and existing cases. Report only behavior changes, key files, and observed results. If a scope conflict emerges, preserve completed work and explain the conflict and options.
```

#### 4 · Check for regressions

> Attach the changed files or diff. List any new ideas separately at the end.

```text
Review this change against the new, existing, and edge cases. Test old and new features together, then check state after undoing or retrying an action. Exercise at least one other caller of shared logic.
For a regression introduced here, capture a reproducible example, apply a focused fix, and retest. Record pre-existing issues separately. Update affected usage instructions following project conventions.
Deliver a short acceptance report with passed, failed, and skipped checks. Turn extra requests into a separate follow-up task that preserves the constraints just verified. Keep those requests outside this change.
```

[↑ Back to index](#index)

<a name="debug"></a>

### [Find and fix a bug ↗](https://iphsiibl.github.io/vibecue/?lang=en#debug)

Reproduce a failure, isolate its cause with evidence, and verify the fix against nearby cases.

**Example task** · On a slow network, tapping Save twice quickly creates duplicate entries. A single action should create just one record.

#### 1 · Reproduce the bug

> Share expected and actual results, the environment, and minimal steps. Remove tokens and personal data from logs.

```text
Try to reproduce the failure before editing application logic. Capture the trigger, shortest steps, expected result, and actual result. Read only relevant error excerpts and entry points. Use isolated test data to avoid real charges, emails, or production writes.
Find a working control case that differs by just one condition if possible. For intermittent failures, count both attempts and failures.
Give a command or steps I can replay and the results you observed. If the bug does not reproduce, specify the smallest missing detail or next observation point. Keep hypotheses separate from confirmed causes.
```

#### 2 · Isolate the cause

> Include failing and passing inputs, or the first relevant stack trace and how often it occurs.

```text
Trace the reproduction to the first point where the data diverges from expectations. Compare the failing and working paths there. Propose up to two explanations and an observation that would rule out each one.
Run the cheapest experiment that best distinguishes them first. Keep temporary instrumentation in the test environment and remove any logging added for this investigation. Show only evidence that affects the conclusion.
Identify the trigger, earliest fault, how it reaches the user, and the rule a fix must restore. If evidence is insufficient, state what to capture next. Leave the implementation unchanged.
```

#### 3 · Apply a focused fix

> Use this once evidence supports the cause. Include the failing steps and the rule the fix must restore.

```text
Check that repeatable evidence supports the diagnosis. If the cause is uncertain, stop after an experiment that distinguishes the hypotheses. Avoid speculative fixes.
Turn the minimal reproduction into a regression test and confirm the old implementation fails for this reason. Without suitable tooling, keep a repeatable script or manual record. Fix the earliest violation of the rule while preserving normal behavior and error handling. Avoid hiding the problem with fixed delays, swallowed exceptions, or disabled checks.
Run the original failure and working control. Report before-and-after results, the change location, and why similar inputs should now work.
```

#### 4 · Verify the fix

> Share the diff and test results. For intermittent issues, keep the same network or timing conditions.

```text
Review the patch as a maintainer seeing it for the first time. Replay the original conditions, vary one nearby input or condition, then exercise another normal path through shared code. For intermittent issues, report failures and attempts before and after under comparable conditions. One successful run is inconclusive.
Check for leftover logs, debug flags, and unrelated edits. Verify that the regression test catches the original fault. Resolve only omissions introduced in this change.
Return a brief issue update covering reproduction, cause, fix, verification evidence, and residual risk. If failures remain, identify the smallest starting point for further investigation.
```

[↑ Back to index](#index)

<a name="ui"></a>

### [Design a responsive page ↗](https://iphsiibl.github.io/vibecue/?lang=en#ui)

Turn a sketch or brief into a layout. Test real content, touch controls, and keyboard access.

**Example task** · Create a portfolio for a photographer. Browse by series on desktop, switch photos one-handed on mobile, and return to the same scroll position after closing a photo.

#### 1 · Set the direction

> Attach a sketch or describe the audience, the first thing they should see, and styles you like or dislike.

```text
Identify the first action visitors should take. For a reference image, extract reading order, proportions, and contrast. Distinguish visible details from inferred interactions. For a text brief alone, propose two layouts, explain in one sentence each what content they suit, and recommend one.
Check existing type, color, and component guidelines. Outline the initial focal point, primary action, content order below the fold, and trade-offs on small screens. List available and missing assets. Hold off on coding.
```

#### 2 · Build the layout

> Include the selected outline, the longest heading, a few realistic entries, and any project asset paths.

```text
Build the page structure using the selected direction. Arrange headings, body copy, navigation, and primary actions with semantic markup. Define a small reusable set of type sizes, spacing, colors, and content widths. Follow the existing design system and use the supplied assets first.
Test short and long content. Let the layout reflow when space runs out. Keep text readable on mobile without scaling down the whole page or clipping the copy.
Inspect the actual page at roughly 390 and 1440 pixels wide. Record what appears before scrolling, where the main action sits, and which controls still need wiring. Mark anything you cannot preview as unchecked.
```

#### 3 · Wire up interactions

> Describe what each tap should do and what state to retain after going back, canceling, or retrying.

```text
Complete the interactions for the visitor's main task. Check existing routes and data sources, then connect real destinations. Remove misleading controls that lead nowhere or clearly mark them unavailable.
Cover loading, empty results, failure, and recovery where relevant. Match keyboard navigation to reading order, keep focus visible, and restore it to the trigger when a dialog closes. Make touch controls work without hover and respect reduced motion preferences.
Complete the core task once by keyboard and once on a narrow screen. Report observed outcomes and any places that still rely on mock data.
```

#### 4 · Check the details

> If you have a reference, add a current screenshot at the same width. Point out what most affects reading or interaction.

```text
Compare the rendered page to the design goals with the same content and viewport. Check reading order, container widths, and visual hierarchy above the fold first. Then inspect type alignment, contrast, and image cropping. Pick up to three differences that matter most and fix them locally.
Recheck narrow and wide screens and both sides of each breakpoint. Try a long heading and enlarged text. Look for horizontal scrolling, obscured content, lost focus, or accidental taps.
Provide screenshots or actual measurements and reproducible steps. Explain what each change fixed. Save matters of taste for later and flag any unrendered cases as unverified.
```

[↑ Back to index](#index)

<a name="refactor"></a>

### [Refactor in small steps ↗](https://iphsiibl.github.io/vibecue/?lang=en#refactor)

Capture existing behavior with tests, then simplify complex code one verifiable change at a time.

**Example task** · The order page and export script calculate discounts separately. Share the logic while preserving rounding for old orders and the export format.

#### 1 · Pick a target

> Point to code that is easy to break, hard to test, or often edited in several places. Include a recent example.

```text
Start from a recent difficult change. Read only relevant functions, direct callers, and existing tests. Identify the structure that forces changes in multiple places or makes them hard to verify. Use a real call path to show the cost.
For seemingly duplicated code, compare business meaning, failure handling, and reasons to change. Consider merging only code that follows the same rule.
Pick one small goal that can be reversed independently. Define observable success, public interfaces, behavior to preserve, and explicit exclusions. Leave code and files in place for now.
```

#### 2 · Capture behavior

> Share older inputs, sample API responses, or test entry points. Flag unusual results that must stay compatible.

```text
Establish a baseline for the module without changing production logic. Exercise its public interface with a typical input, a boundary value, and a failure. Record return values, error semantics, and important side effects.
Use existing tools to turn those observations into repeatable tests. Control time, randomness, and other external variables. Assert observable results without tying checks to internal function names or irrelevant snapshots. If test tooling is missing, give repeatable input and output pairs.
Run the checks on the old implementation and record the baseline. List suspected existing defects separately and preserve their behavior during this refactor.
```

#### 3 · Refactor gradually

> Confirm the baseline runs, then include the chosen target and input and output pairs to preserve.

```text
Use the recorded baseline to complete only the selected goal. Extract one clearly defined responsibility within the existing module boundary, then migrate callers individually. Run relevant checks after each independently verifiable change.
If results diverge, pause further changes and trace the difference to the latest step. Keep some duplication when common ground is weak. Avoid abstractions for hypothetical requirements. Remove old paths only after confirming no references remain. Preserve uncommitted user work.
Summarize each change, its verification results, and what can be reverted independently.
```

#### 4 · Assess the trade-offs

> Attach the diff and the original example of a costly change.

```text
Compare public behavior before and after the refactor, especially error handling, defaults, and side effect order. Run baseline checks and affected callers' tests. Look for new dependency directions, cycles, or unrelated formatting changes.
Walk through the original difficult change on paper. Identify where the same business rule would need editing now, which steps disappeared, and what readers now have to understand.
Use observed results to recommend which changes to keep, narrow, or undo. Flag remaining risks and the next independent goal. Do not start another refactor automatically.
```

[↑ Back to index](#index)

<a name="release"></a>

### [Deploy a static site ↗](https://iphsiibl.github.io/vibecue/?lang=en#release)

Check paths, deep links, and caching from build to launch. Prepare a rollback before publishing.

**Example task** · Publish our docs under the repository path on GitHub Pages. Images should load and copied article links should work in a fresh tab.

#### 1 · Check readiness

> Name the host, domain or repository subpath, and whether the existing site is serving users.

```text
Assess whether this project can ship as a static site. Inspect only build scripts, routing, deployment configuration, and service entry points. Identify which features require a runtime service and which can run entirely in the browser.
Confirm the base path, build command, output directory, and current release process. Check whether the client bundle could expose private configuration. Report only variable names and paths, keeping values hidden.
List blockers, the smallest necessary adjustments, and where to recover the prior release. Clarify any ambiguous host or target first. Leave configuration and the live site untouched at this step.
```

#### 2 · Verify the build

> Include the build command and exact public path, including the subdirectory if applicable.

```text
Make only essential configuration changes for the target base path. Use the project's lockfile and existing release process. Run a production build. Confirm that only public files are in the deployment directory and that it excludes local settings, test data, and credentials.
Serve the finished build locally with a static server at the intended root or subpath. Check the home page, styles, scripts, images, and an internal link. Open the link directly and refresh it. Make sure development server fallbacks have not hidden missing files.
Fix only build output or hosting path issues. Retest and report the candidate version, output location, and checks. Keep this step local.
```

#### 3 · Publish the release

> Specify the repository, environment, and version authorized for deployment. For a preview, say “preview only.”

```text
Verify that the authorized target, environment, and version match the locally tested build. Identify the last successful version and how to restore it. If the target is unclear, publication lacks authorization, or blockers remain, report only the gap and precise next step. Leave remote systems untouched in that case.
Once ready, publish the specified version using the existing process. Exclude unrelated edits, avoid force pushes, and leave other environments alone. Track the job to completion. On failure, capture the first actionable error with essential context and avoid blind retries.
Return the public URL, deployed version, deployment record, and rollback location. Report job status separately from live site verification.
```

#### 4 · Check the live site

> Provide the actual deployment URL and pick a core action that leaves production data intact.

```text
Check the actual release URL. Verify the version through page content or asset identifiers. In a fresh session, visit the home page, open an internal link, and refresh it. Check key resource status codes and types, the first console error, and one core action with no production side effects.
If results differ from local checks, gather evidence to distinguish an incomplete deployment, stale cache, incorrect asset paths, and script failures.
Summarize URLs tested, passes, unverified items, and blockers. For a severe failure, give precise steps and checks for restoring the previous version. Execute a rollback only with authorization.
```

[↑ Back to index](#index)

<a name="api"></a>

### [Integrate an AI feature ↗](https://iphsiibl.github.io/vibecue/?lang=en#api)

Prototype with mock responses, connect a model, then check quality, usage, and failure handling.

**Example task** · Add an AI summary to the notes app. Let users preview three key points before inserting them and always preserve the original note.

#### 1 · Define inputs and outputs

> Share two or three sanitized inputs and examples of good results. Include a case where a wrong answer is worse than no answer.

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

> Name the provider, backend entry point, request budget, and environment variables. Never paste credentials.

```text
Implement the real call using the project's server-side capabilities. Check which parameters the installed dependencies support. Read credentials in a trusted environment and keep secrets out of client code, the repository, and logs. For a static site without a trusted backend, retain the mock and specify the minimal server API.
Send only required fields. Separate user material from task instructions. Set input and output limits, timeouts, and cancellation handling. Parse and validate responses before display and treat returned content as data.
Verify call parameters and error mapping with test doubles first. Keep live trials within authorized services, data, and budget. Report configuration names, test results, and anything still disconnected.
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

Measure one slow action under consistent conditions and decide if an optimization earns its keep.

**Example task** · Typing in search feels sluggish with 10,000 notes. Improve responsiveness while keeping the same results and sort order.

#### 1 · Set a baseline

> Describe the slow action, data volume, and device. Add a target wait time if you have one.

```text
Turn the slowdown into an action we can time repeatedly. Define start and stop signals, representative data volume, environment, and the result to preserve. Choose a primary metric users will notice and a second metric that must stay within bounds.
Measure in isolation with existing tools. Separate first runs from repeat runs. Hold inputs and build mode constant across multiple samples. Report sample size, median, and range. Keep development and production measurements separate.
Provide reproducible commands or steps, the raw baseline, and a way to check correctness. If you cannot measure, give a sampling plan. Leave business logic unchanged at this step.
```

#### 2 · Find the bottleneck

> Share the repeatable steps and baseline. If you have a trace, include only the slow section.

```text
Break down where time goes during this one slow action. Use a performance trace, query timings, or rendering profile as appropriate. Distinguish the longest task from the work delaying the visible result. Avoid counting overlapping work twice.
Test the most likely bottleneck with a low-cost control experiment, such as fixing the data source or isolating a calculation. Keep outcomes comparable. Skipping required work invalidates the comparison.
Name the files and functions supported by the evidence. Report the bottleneck's share of time or duration range, a local optimization, and its likely cost. If evidence is weak, identify the next sampling point and defer architectural changes.
```

#### 3 · Change one thing

> Pick a measured bottleneck and specify limits on correctness, data freshness, or memory use.

```text
Make one independently reversible optimization to the confirmed bottleneck. Save the results for representative inputs first. Reduce redundant computation, data transfer, or waiting while preserving the original behavior. If caching, define its scope, capacity, and invalidation rules. Verify results after source data changes.
Replay a normal action and one edge case. Compare output content, ordering, error behavior, and required side effects. Remove temporary profiling code added during this work.
Report the single variable changed, its location, correctness results, and the trade-off to watch. Keep other factors that affect measurement constant.
```

#### 4 · Repeat the benchmark

> Provide the baseline, how the data was generated, and the one change made. Use the same device if possible.

```text
Repeat the measurement with the original inputs, build settings, device, and sampling rules. For both metrics, show before-and-after medians, ranges, absolute changes, and sample sizes. Flag any measurements whose conditions prevent direct comparison.
Try another dataset size to see whether the gain depends on scale. Confirm user-visible results match and quantify added maintenance, memory, or request costs where possible.
Use the target and measured variation to recommend keeping the change, reverting it, or collecting more samples. Treat changes within noise as inconclusive. For a stable gain, leave the shortest retest procedure and a trigger for revisiting performance.
```

[↑ Back to index](#index)

<a name="creative"></a>

### [Prototype an interaction ↗](https://iphsiibl.github.io/vibecue/?lang=en#creative)

Turn a spark of inspiration into a hands-on web experience with touch, motion, and sharing.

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
Complete the experience once and restart twice in a row. Check for accumulating event listeners or animations. Give launch instructions, interaction steps, and the two parameters that most affect how it feels.
```

#### 3 · Fine-tune the feel

> Try the demo and point to a moment that feels slow, abrupt, or unclear. Include any assets you have permission to use.

```text
Keep the working interaction rules intact. Improve the least noticeable response first. Separate the onset, main movement, and finish so input gets immediate feedback. Compare one timing, brightness, or motion path change at a time. Keep effects clear of interactive targets.
Refine the visual language with consistent colors and shapes. Use only authorized assets. Provide equivalent feedback for reduced motion and ensure keyboard users can complete the core experience.
Check the primary interaction and restart control on narrow and wide screens. Record final parameters, why you chose them, and any differences that still need human judgment.
```

#### 4 · Test and share

> Include a first-time visitor’s observations. To reproduce the same result for others, specify what to preserve.

```text
Check the full experience from first visit through completion, restart, and exit. Try a fresh session, phone rotation, backgrounding and resuming, and interrupted touch input. Check that visitors can continue, that restart clears prior state, and that resource use stays stable.
Suggest the simplest way to share. If viewers need to recreate the result, store only the non-sensitive parameters needed to rebuild the scene. Verify it in a fresh session. Do not publish or send anything without authorization.
Provide a repeatable walkthrough, devices tested, and untested conditions. Use observed feedback to select one follow-up change and state the intended benefit. Without real feedback, suggest one neutral user testing question.
```

[↑ Back to index](#index)

<a name="web-design"></a>

### [Design a landing page ↗](https://iphsiibl.github.io/vibecue/?lang=en#web-design)

Build a distinctive product site and guide visitors from their first impression to a useful action.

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
Implement a working first screen in the existing stack. Align navigation, headline, and primary action to a clear grid. Tune line length and weight using the real headline, keep meaningful phrases together, and make the main action legible against every background.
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

Find visual friction in a screenshot or live page, refine the design, and protect existing behavior.

**Example task** · Our order dashboard feels cramped and the filters overpower the orders. Help support staff spot pending orders while preserving sorting, bulk actions, and active filters.

#### 1 · Read the screen

> “It feels cramped” is enough. Share the page or a screenshot and point out what people should notice first.

```text
Review the current screen before editing. Describe what draws attention first and second, then compare that order with the main user task. If you can run the page, record the starting view and key behaviors at the same window size. With only a screenshot, flag dimensions and behavior you cannot verify.
Rank up to three visual problems. For each, identify the location, visible evidence, effect on the task, and a way to tell whether the change worked. For instance, a filter and the main action may look equally prominent because they use the same color.
List the information, controls, state, and brand details that must survive the redesign. Keep personal taste separate from usability defects.
```

#### 2 · Try a local change

> Pick one detail you want to keep. If you have a reference, point to the specific element you like.

```text
Design two alternatives for the highest-impact area using identical copy and data. Keep the layout in one and change type, spacing, and emphasis. In the other, regroup elements or change the reading order to bring the main task forward.
Compare visual appeal, information density, and effort for users. Recommend one direction and implement a preview of that area. Explain the visible decisions, including the size relationship between headings and body text, spacing within and between groups, and which action gets the accent color.
Compare before and after at the original dimensions. Record the rules worth reusing and components that might be affected. Keep the preview local to this area.
```

#### 3 · Refine the full page

> After the preview, describe what feels easier and what still looks awkward. You can continue without more feedback.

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

Turn mismatched pages into shared type, color, and component rules that future screens can reuse.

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

> Start with a common control like a button, field, or search bar. Name any screens to leave untouched.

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

<a name="all-prompts"></a>

## Standalone prompts

<a name="single-mvp"></a>

### [Scope the first release ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-mvp)

Turn a rough idea into one user journey. Decide what the MVP needs and what can wait.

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

Compare a request with current behavior to uncover regressions and missing acceptance criteria.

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

Make the main action easy to find. Compare spacing and alignment at the same viewport size.

**Example task** · Make the amount due and the Pay button easy to spot on the order details page. Keep our brand colors.

> Attach a screenshot or page path. Say what users should notice first and where they should click next.

```text
Polish this page around its primary action. Inspect the rendered page or screenshot and identify the three biggest distractions in the reading order. Explain how each one draws attention away. If you cannot see the page, first list what needs visual inspection.

Edit the affected component styles using the existing fonts, palette, and spacing variables. Prioritize baseline alignment, spacing between groups, text contrast, and the distinction between primary and secondary actions. Preserve business logic and the meaning of the copy.

Compare before and after using identical data and viewport sizes. Check long text, narrow screens, and keyboard focus. Include comparison screenshots when possible. Otherwise, give review steps and identify what remains unverified.
```

[↑ Back to index](#index)

<a name="single-debug"></a>

### [Pinpoint the root cause ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-debug)

Trace the first useful error, reproduce it, and verify a small fix with a repeatable check.

**Example task** · After I save a new nickname, the field sometimes goes blank until I refresh. I attached a redacted stack trace and response.

> Share the shortest reproduction steps, expected and actual results, and logs around the first error. Remove tokens and personal details.

```text
Start with the first exception that explains the symptom. Give the shortest reproduction steps and expected result. Follow only relevant calls in the stack trace. Suggest at most two causes supported by evidence and one cheap check that could rule out each.

Reproduce the failure before making the smallest change that addresses a confirmed cause. Avoid masking it by swallowing errors, increasing retries, or disabling validation. If you cannot reproduce it, stop at the next check most likely to distinguish the causes. Specify the smallest redacted excerpt you still need.

Rerun the original input and one related case that normally works. Summarize the trigger, fault location, fix, and observed results. Separate completed checks from pending ones.
```

[↑ Back to index](#index)

<a name="single-tests"></a>

### [Add missing edge cases ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-tests)

Cover risky boundaries, failure paths, and past bugs without duplicating existing tests.

**Example task** · Add coupon calculation tests for the minimum spend threshold, rounding, and refunds.

> Name a function or user action and supply its business rules. Name each test after the condition, action, and observable outcome.

```text
Read the public contract for this behavior and the closest related tests. Identify which rules already have coverage. Use the fewest input combinations that cover the riskiest branches. Consider exact thresholds, adjacent values, retries after failure, and known defects where relevant.

Add cases in the existing test framework. Name each one after the condition and expected result. Assert observable behavior and control time, randomness, and network access. Derive expected values independently from the business rules. Never use the code under test to calculate its own expected result.

Change only tests and run the relevant cases. If the implementation conflicts with a rule, preserve a reproducible example and report the discrepancy. Keep the expected result intact.
```

[↑ Back to index](#index)

<a name="single-handoff"></a>

### [Prepare a chat handoff ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-handoff)

Condense a long chat into a brief for your next session with key decisions and one next step.

**Example task** · I’ll continue working on search suggestions in a new chat. Keep the debounce trade-offs, uncommitted changes, and failing tests.

> Use this in the old chat. Save the result as “Project name · Next step” or paste it directly into the new chat.

```text
Write a handoff I can paste into a fresh session to continue this task. Review the current changes and latest verification results without editing anything. If you cannot inspect the repository, say that the chat is your only source.

Cover the goal and completion criteria, confirmed constraints and reasons for decisions, key files and symbols, uncommitted changes, checks run and results, then unresolved questions. End with the smallest useful next action and how to tell it worked. Distinguish user requirements, your assumptions, and superseded plans.

Return only the handoff. Aim for fewer than 200 words. Skip the trial-and-error history and full code blocks. Link to logs by path. Omit secrets, personal information, and unrelated changes.
```

[↑ Back to index](#index)

<a name="single-stack"></a>

### [Choose your tech stack ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-stack)

Compare two viable stacks, estimate upkeep, and defer dependencies you can live without.

**Example task** · I’m building an internal event signup page on my own for about 200 signups a month. I need simple hosting and maintenance.

> List familiar tools, budget, hosting options, and hard-to-reverse decisions. Leave unknowns open.

```text
Recommend a stack within the project constraints. Start with the nonnegotiables. Compare at most two viable approaches, including one that reuses the current environment where possible. Assess each for initial deployment effort, data storage, routine maintenance, and the cost of switching. Flag unknown pricing or capacity.

Pick one approach. Explain the immediate problem each new component solves. List components we can defer and the observable signal that would justify adding each one.

Finish with an inexpensive experiment to test the shakiest assumption. Define a passing result and what to do if it fails. Leave dependencies untouched for now.
```

[↑ Back to index](#index)

<a name="single-trace"></a>

### [Trace an unfamiliar feature ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-trace)

Follow one action through the code to find where to make a change and what must keep working.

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

Turn a reference image into working components, then compare the result at the original size.

**Example task** · Build the podcast details page from the attached desktop mockup. Reuse our player and Subscribe button.

> Include a reference you can use, the original viewport width, and the target route. Note what must match and where there is room to adapt.

```text
Confirm you can see the reference image. If it is missing, ask for the image or enough layout detail to build from. Work from the overall content width and grid down to whitespace, type hierarchy, and reusable components. Mark any estimated measurements.

Build the page using the existing project structure and style variables. Keep text selectable, use semantic controls, and render repeated items from data. Flag missing assets. Never use the whole screenshot as a substitute for the page.

Compare each region at the original viewport size. Fix the two most visible differences first, then check narrow screens. Explain any remaining discrepancies. If you cannot capture screenshots, list the areas that need manual comparison.
```

[↑ Back to index](#index)

<a name="single-performance"></a>

### [Diagnose a sluggish page ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-performance)

Measure what slows down one interaction, then benchmark a targeted fix under the same conditions.

**Example task** · Typing in search lags with 2,000 rows. Find out whether filtering or rendering takes longer.

> Specify the action, data volume, and device where you see the slowdown. Attach a short performance trace if available.

```text
Turn the slowdown into a repeatable benchmark. Keep the build mode, dataset size, device, and cache conditions fixed. Pick one metric that captures what the user feels. Define its start and end points, run the baseline several times, and record the variation.

Use the available profiling tools to separate network delays, computation, and rendering. Find the largest cost we can control. Make one small change aimed at the measured bottleneck. Avoid speculative caching or new libraries.

Repeat the benchmark under identical conditions. Report the sample count, before and after medians, variation, and any added costs. Check that behavior is unchanged. If you cannot measure it, provide only the sampling method and decision criteria. Make no speedup claims.
```

[↑ Back to index](#index)

<a name="single-review"></a>

### [Review the current diff ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-review)

Rank reproducible issues by impact. Include the trigger, code location, and smallest viable fix.

**Example task** · Review the cart merge logic on this branch. Check whether a guest’s item quantities can double when they sign in.

> Specify a base branch or commit range. For uncommitted changes, ask for a review of the working tree.

```text
Review the requested changes without editing files. Confirm the comparison range first. If none is specified, inspect both staged and unstaged changes. If there is no diff to inspect, identify the missing baseline and avoid guessing.

Follow only the callers and tests needed to understand the changes. Focus on boundary inputs, state consistency, recovery from failures, and compatibility with existing usage. Report only issues introduced by this diff that have a concrete impact. Skip style preferences.

Order findings by impact. For each one, give the file and line or symbol, trigger, expected and actual behavior, smallest fix, and how to verify it. If you find no clear defects, say so. List any untested risks separately.
```

[↑ Back to index](#index)

<a name="single-readme"></a>

### [Write a tested README ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-readme)

Check setup commands against the project and help a new user get a concrete first result.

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

Use sample records to define fields and test what happens to duplicates and deleted records.

**Example task** · Design a library app with multiple copies of each title. Keep the borrowing history after a reader returns a copy.

> Give one typical record and one exception. Distinguish display names from stable, unique identifiers.

```text
Work backward from the user actions to the smallest useful data model. Keep only what current reads and writes require. Show how one realistic fictional record changes from creation through an update. Then describe the entity relationships, key fields, types, required values, and uniqueness constraints.

Follow the project’s naming conventions. Distinguish stable identifiers, editable properties, historical snapshots we must keep, and values we can derive. Specify units for time, money, and other ambiguous fields.

Test the rules against a duplicate submission and deletion of a related object. Identify any information that could be lost. Return only the model draft and business decisions that need confirmation. Do not create tables or run migrations.
```

[↑ Back to index](#index)

<a name="single-migrate"></a>

### [Keep older data working ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-migrate)

Compare old and new records, plan a safe retry, and test recovery from a failed upgrade.

**Example task** · Replace each local note’s single category with multiple tags. Users upgrading must keep their existing categories.

> Share a redacted sample of each format. Mention whether older clients will continue writing records.

```text
Find where the app reads and writes data. Compare field types, defaults, and meanings in redacted samples of both versions. Walk through the new app reading an old record, retrying an interrupted upgrade, and handling writes from a client still on the old version.

Favor a compatibility plan we can roll out gradually. Show input and output examples, conflict rules, the result of running the conversion twice, and when to halt the upgrade. Explain what cannot be reconstructed and how to preserve the originals.

Verify record counts and key fields only in isolated tests or in-memory samples. Leave real data untouched. Provide test results and recovery steps someone can follow. Flag anything unverified.
```

[↑ Back to index](#index)

<a name="single-mobile"></a>

### [Fix the mobile layout ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-mobile)

Find clipped content, keep key actions reachable on small screens, and recheck desktop layouts.

**Example task** · The product table overflows on phones and hides the action buttons. Preserve the desktop column widths.

> Give the narrowest target width, a long piece of real content, and the action people use most on mobile.

```text
Start at the screen width where the layout breaks. Reproduce it with a long item. Inspect the overflowing element and its parents for fixed widths, intrinsic minimum sizes, positioning, or wrapping rules that cause the problem.

Make a local adjustment using the existing breakpoints. Keep text readable and the main action within reach. If a wide table needs horizontal scrolling, confine it to the table region. Avoid hiding overflow globally or shrinking all text to remove the scrollbar.

Check the target width, both sides of each affected breakpoint, and desktop. Include long text, overlays, and key actions with the on-screen keyboard open. Report the changed locations and observed results by width. List devices you could not simulate separately.
```

[↑ Back to index](#index)

<a name="single-race"></a>

### [Track down a race condition ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-race)

Replay slow requests, repeated clicks, and navigation in a controlled order to isolate stale state.

**Example task** · Switching quickly between projects sometimes shows details from the previous project, especially on a slow connection.

> List the actions in order, the incorrect state, and what restored it. Attach a redacted request timeline.

```text
Build a short timeline of the intermittent issue. Include user actions, request starts and completions, state writes, and UI reads. Identify which operation should be allowed to update the current state. Separate observed events from inferred timing.

Use the existing test tools or controlled mock responses to complete two operations in both normal and reverse order. Avoid fixed delays where possible. Find the first point where the state violates the expected rule.

If the issue reproduces reliably, fix it where that state is owned and add a deterministic regression test. Otherwise, leave the code alone. Identify the fewest safe, redacted observations to collect and the next action that will distinguish possible causes.
```

[↑ Back to index](#index)

<a name="single-refactor"></a>

### [Untangle a complex function ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-refactor)

Separate calculations from side effects. Use the same inputs to verify that behavior stays intact.

**Example task** · Extract discount calculations from form handling and order submission in checkout. Keep the public interface unchanged.

> Name a function you often need to change but hesitate to touch. Specify which behavior must stay exactly the same.

```text
Inspect the target function and its direct callers. Find where overlapping responsibilities make one behavior especially hard to test in isolation. Record inputs, return values, errors, and the order of external side effects. Capture current behavior with normal, boundary, and failure examples. Note possible existing bugs separately.

Extract one well-defined piece of logic. Pass its dependencies explicitly and name it in business terms. Keep the public interface and observable behavior stable. Avoid unrelated cleanup, new frameworks, or fixes for other problems.

Compare the same examples before and after, then run the relevant tests. Explain what can now change independently, which dependencies remain, and how to revert this change on its own.
```

[↑ Back to index](#index)

<a name="single-release"></a>

### [Check release readiness ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-release)

Verify the candidate build, identify launch blockers, and prepare a concrete rollback plan.

**Example task** · We’re publishing a static site under a repository subpath. Check asset URLs, page refreshes, and how to restore the last version.

> Specify the target environment, last known good version, and most important user journey. Share configuration keys only.

```text
Check release readiness without triggering a production deployment. Identify the candidate and the last known good version. Inspect the actual build scripts and target platform configuration. Check only the asset paths, environment settings, data compatibility, and dependencies affected by this diff.

Run local checks that you can confirm make no external writes. Where possible, exercise one core user journey against the built output. Group commands or evidence into passed checks, release blockers, and pending checks. Omit configuration values.

Give a smoke test to run immediately after launch, concrete rollback triggers, steps to restore the previous version, and a way to confirm recovery. Explain where missing information limits the assessment.
```

[↑ Back to index](#index)

<a name="single-prototype"></a>

### [Build a clickable prototype ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-prototype)

Test one product assumption with an interactive local demo and realistic sample data.

**Example task** · Can a first-time user plan a week of meals in under a minute? Let them pick dishes, swap them, and view the list.

> Start with “I want to see whether users can…” and describe one small task they can complete on their own.

```text
Build an interactive local prototype around the single user behavior most worth testing. First define the observable result that would support the hypothesis. Reuse existing components when available. In an empty directory, choose the simplest runnable setup.

Use a few realistic fictional records to connect the starting screen, key choice, and result. Every clickable control on the main path should provide feedback. Let the user go back, change a choice, and reset the demo. Label simulated data and actions that will not send or save anything. Defer unrelated account and backend work.

Run through the demo yourself and record the outcome. Include startup instructions, a trial task that gives away no steps, and two places to watch for hesitation.
```

[↑ Back to index](#index)

<a name="single-api"></a>

### [Replace mocks with an API ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-api)

Map API fields to the UI in one place and handle missing values, errors, and retries.

**Example task** · Switch the orders list to a paginated API. Amounts come back in cents and the shipping address can be null.

> Include API documentation and one success and one error response with credentials removed. Note units and nullable fields.

```text
Compare the page’s data model with the documented API contract. List field mappings, type and unit conversions, and defaults. Flag missing details that could change the business meaning before proceeding. Never invent endpoints, permissions, or response values.

Connect the API through the existing request layer. Centralize conversions so presentation components keep a stable data shape. Distinguish loading, a valid empty result, a failed request, and a malformed response. Handle stale responses and prevent duplicate writes on retry.

Use sanitized samples for success, empty results, and errors. Check what the page actually displays. Report what the mocks verified and what still needs testing against the live service.
```

[↑ Back to index](#index)

<a name="single-states"></a>

### [Fill gaps in UI feedback ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-states)

Guide users through first use, loading, errors, and recovery with a clear next action.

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

Compare CI with your local setup and isolate a remote-only failure one variable at a time.

**Example task** · The build works locally, but GitHub Actions on Linux cannot find a component. I attached the failing step’s logs.

> Share sanitized logs around the first failing step, the command that passes locally, and the commit ID.

```text
Find the first command that actually failed in CI. Separate its original error from cascading failures. Compare the local and CI commit, working directory, runtime, lockfile, and build flags. Check only whether environment variables exist. Keep their values out of the output.

Use the logs to choose the most likely difference. Design a local reproduction that changes just that condition. Once the cause is confirmed, make the smallest fix that preserves all quality checks. Never skip tests or delete the lockfile to hide the failure.

Rerun the original command. Report before and after results and which steps still need a CI run. If evidence is missing, name the exact step and smallest additional log excerpt needed.
```

[↑ Back to index](#index)

<a name="single-context"></a>

### [Narrow the code search ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-context)

Find the few files that explain a problem. Use paths and symbols to keep the chat focused.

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

Turn the actual diff into user-facing changes, upgrade steps, and known limitations.

**Example task** · Summarize changes from v1.3.0 to the release candidate. Explain how the new export format affects existing users.

> Give the start and end tags or commit IDs and the intended audience. Use “Unreleased” if the version is still open.

```text
Review the commits and actual diff across the requested range. Combine revisions of the same feature and omit reverted changes and internal cleanup. If the starting point is unclear, first tell me which tag or commit ID you need.

Write concise Markdown release notes for users. Group entries into new features, changes to existing behavior, fixes, and upgrade notes. Skip empty sections. Explain who is affected and what they can do now. For breaking changes, include any steps to take before upgrading and how to verify the result.

Add a short, separate checklist for maintainers linking key changes to commits or files. Use performance numbers only when measured. Leave the date off unreleased versions.
```

[↑ Back to index](#index)

<a name="single-spacing"></a>

### [Give text room to breathe ↗](https://iphsiibl.github.io/vibecue/?lang=en#single-spacing)

Fix dense paragraphs, awkward line lengths, and tight spacing while keeping actions in reach.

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

Keep the brand recognizable while improving contrast, action hierarchy, and status cues.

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

Show what the product does with a clear headline, a credible visual, and one obvious next step.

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

Choose informative visuals and bring consistency to crops, composition, and icon strokes.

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

Show where content went, let people act again immediately, and respect reduced motion.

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

Organize metrics, tables, and filters so people can compare values and spot exceptions quickly.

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

Group fields in a natural order and help people find missing details, fix mistakes, and submit.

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

Get precise visual annotations, explain their impact on use, and prioritize the next edits.

**Example task** · My portfolio feels generic. Review only the opening screen and tell me what draws attention away from the work.

> Share a screenshot or accessible page, the intended audience, the feeling you want, and a detail you want to keep.

```text
Review the visuals only. Leave code and design files unchanged. Look at the screenshot or rendered page and name the first three elements that attract attention. Compare that order with the page goal. If no visual is available, ask for the specific view and state you need.

Identify one distinctive detail worth keeping. Give up to five annotations in order of impact. Locate each by region and visible copy. Describe the evidence, the effect on understanding or use, a specific edit, and a way to check it. Name the edges that should align or the group that should recede. Separate observations, taste, and assumptions that need testing.

Finish with the order you would choose if limited to three edits. Explain what comes first and what can wait. Flag interaction and performance questions a screenshot cannot answer.
```

[↑ Back to index](#index)
