export const singles = [
  {
    id: 'single-mvp',
    title: 'Scope the first release',
    desc: 'Turn a rough idea into one user journey. Decide what the MVP needs and what can wait.',
    category: '新建项目',
    tags: ['MVP', 'Requirements', 'Acceptance criteria'],
    example: 'Build a quoting tool for freelance illustrators. I want to try it with my first client this weekend.',
    tip: 'Describe your first user and when they need the tool. Name the milestone after something you can demonstrate, like “Export a first quote.”',
    prompt: `Help me scope the smallest useful version of this idea. Hold off on coding. Start with one sentence describing who needs what outcome and when. Ask up to two questions only if the answers would change the core journey. Label any other assumptions.

Walk me through one demo from first launch to a useful result. Try removing each feature. Keep it only if the journey breaks or the result becomes unreliable without it. List the ideas to defer and when to revisit each one.

Finish with three pass/fail acceptance criteria, including recovery from invalid input. Keep the whole answer to one screen.`,
  },
  {
    id: 'single-change',
    title: 'Define a feature request',
    desc: 'Compare a request with current behavior to uncover regressions and missing acceptance criteria.',
    category: '功能迭代',
    tags: ['Impact analysis', 'User stories', 'Regression'],
    example: 'Add bulk archiving to the task list. Keep the active filters and the option to archive one task at a time.',
    tip: 'Describe what happens now, what should change, and what must stay the same. Include a real example.',
    prompt: `Turn this request into a ticket a developer can pick up. Start at the user action and inspect only the relevant code and tests. Verify my description of current behavior against the implementation. Flag anything you cannot confirm.

Make a table showing each action, its current result, its expected result, and the behavior to preserve. Write a regression case for the existing feature most at risk. Give acceptance examples for a successful run and a cancellation or failure.

Identify the smallest set of modules involved and what we can reuse. Ask only about decisions that affect data, permissions, or interactions. Recommend a default for each. Leave the code unchanged.`,
  },
  {
    id: 'single-polish',
    title: 'Polish the visual hierarchy',
    desc: 'Make the main action easy to find. Compare spacing and alignment at the same viewport size.',
    category: '界面设计',
    tags: ['UI', 'Visual hierarchy', 'Spacing'],
    example: 'Make the amount due and the Pay button easy to spot on the order details page. Keep our brand colors.',
    tip: 'Attach a screenshot or page path. Say what users should notice first and where they should click next.',
    prompt: `Polish this page around its primary action. Inspect the rendered page or screenshot and identify the three biggest distractions in the reading order. Explain how each one draws attention away. If you cannot see the page, first list what needs visual inspection.

Edit the affected component styles using the existing fonts, palette, and spacing variables. Prioritize baseline alignment, spacing between groups, text contrast, and the distinction between primary and secondary actions. Preserve business logic and the meaning of the copy.

Compare before and after using identical data and viewport sizes. Check long text, narrow screens, and keyboard focus. Include comparison screenshots when possible. Otherwise, give review steps and identify what remains unverified.`,
  },
  {
    id: 'single-debug',
    title: 'Pinpoint the root cause',
    desc: 'Trace the first useful error, reproduce it, and verify a small fix with a repeatable check.',
    category: '调试修复',
    tags: ['Bug', 'Error logs', 'Reproduction'],
    example: 'After I save a new nickname, the field sometimes goes blank until I refresh. I attached a redacted stack trace and response.',
    tip: 'Share the shortest reproduction steps, expected and actual results, and logs around the first error. Remove tokens and personal details.',
    prompt: `Start with the first exception that explains the symptom. Give the shortest reproduction steps and expected result. Follow only relevant calls in the stack trace. Suggest at most two causes supported by evidence and one cheap check that could rule out each.

Reproduce the failure before making the smallest change that addresses a confirmed cause. Avoid masking it by swallowing errors, increasing retries, or disabling validation. If you cannot reproduce it, stop at the next check most likely to distinguish the causes. Specify the smallest redacted excerpt you still need.

Rerun the original input and one related case that normally works. Summarize the trigger, fault location, fix, and observed results. Separate completed checks from pending ones.`,
  },
  {
    id: 'single-tests',
    title: 'Add missing edge cases',
    desc: 'Cover risky boundaries, failure paths, and past bugs without duplicating existing tests.',
    category: '代码质量',
    tags: ['Test generation', 'Boundary values', 'Regression'],
    example: 'Add coupon calculation tests for the minimum spend threshold, rounding, and refunds.',
    tip: 'Name a function or user action and supply its business rules. Name each test after the condition, action, and observable outcome.',
    prompt: `Read the public contract for this behavior and the closest related tests. Identify which rules already have coverage. Use the fewest input combinations that cover the riskiest branches. Consider exact thresholds, adjacent values, retries after failure, and known defects where relevant.

Add cases in the existing test framework. Name each one after the condition and expected result. Assert observable behavior and control time, randomness, and network access. Derive expected values independently from the business rules. Never use the code under test to calculate its own expected result.

Change only tests and run the relevant cases. If the implementation conflicts with a rule, preserve a reproducible example and report the discrepancy. Keep the expected result intact.`,
  },
  {
    id: 'single-handoff',
    title: 'Prepare a chat handoff',
    desc: 'Condense a long chat into a brief for your next session with key decisions and one next step.',
    category: '部署交付',
    tags: ['Context', 'Token savings', 'Handoff'],
    example: 'I’ll continue working on search suggestions in a new chat. Keep the debounce trade-offs, uncommitted changes, and failing tests.',
    tip: 'Use this in the old chat. Save the result as “Project name · Next step” or paste it directly into the new chat.',
    prompt: `Write a handoff I can paste into a fresh session to continue this task. Review the current changes and latest verification results without editing anything. If you cannot inspect the repository, say that the chat is your only source.

Cover the goal and completion criteria, confirmed constraints and reasons for decisions, key files and symbols, uncommitted changes, checks run and results, then unresolved questions. End with the smallest useful next action and how to tell it worked. Distinguish user requirements, your assumptions, and superseded plans.

Return only the handoff. Aim for fewer than 200 words. Skip the trial-and-error history and full code blocks. Link to logs by path. Omit secrets, personal information, and unrelated changes.`,
  },
  {
    id: 'single-stack',
    title: 'Choose your tech stack',
    desc: 'Compare two viable stacks, estimate upkeep, and defer dependencies you can live without.',
    category: '新建项目',
    tags: ['Tech stack', 'Architecture', 'Maintenance'],
    example: 'I’m building an internal event signup page on my own for about 200 signups a month. I need simple hosting and maintenance.',
    tip: 'List familiar tools, budget, hosting options, and hard-to-reverse decisions. Leave unknowns open.',
    prompt: `Recommend a stack within the project constraints. Start with the nonnegotiables. Compare at most two viable approaches, including one that reuses the current environment where possible. Assess each for initial deployment effort, data storage, routine maintenance, and the cost of switching. Flag unknown pricing or capacity.

Pick one approach. Explain the immediate problem each new component solves. List components we can defer and the observable signal that would justify adding each one.

Finish with an inexpensive experiment to test the shakiest assumption. Define a passing result and what to do if it fails. Leave dependencies untouched for now.`,
  },
  {
    id: 'single-trace',
    title: 'Trace an unfamiliar feature',
    desc: 'Follow one action through the code to find where to make a change and what must keep working.',
    category: '功能迭代',
    tags: ['Code reading', 'Call chain', 'Existing projects'],
    example: 'I inherited an admin app. Where does the data go when I click Export report, and where could I add a column?',
    tip: 'Start with something easy to find in the code, such as a button label, endpoint name, or command.',
    prompt: `Trace this action without editing files. Locate the entry point by name or visible text, then follow direct calls to the final observable result. Stop once you have enough evidence to answer the question. Skip the file-by-file project tour.

Show the key steps in one chain linked by arrows. Give the file path and function name at each step. Mark where input gets validated, state changes, and errors reach the user. Flag branches that need runtime verification.

Recommend the best place to make the requested change. Identify code we can reuse and behavior we must preserve. End with one local test or manual check and its expected result.`,
  },
  {
    id: 'single-reference',
    title: 'Build from a screenshot',
    desc: 'Turn a reference image into working components, then compare the result at the original size.',
    category: '界面设计',
    tags: ['Screenshot to code', 'Layout', 'Component reuse'],
    example: 'Build the podcast details page from the attached desktop mockup. Reuse our player and Subscribe button.',
    tip: 'Include a reference you can use, the original viewport width, and the target route. Note what must match and where there is room to adapt.',
    prompt: `Confirm you can see the reference image. If it is missing, ask for the image or enough layout detail to build from. Work from the overall content width and grid down to whitespace, type hierarchy, and reusable components. Mark any estimated measurements.

Build the page using the existing project structure and style variables. Keep text selectable, use semantic controls, and render repeated items from data. Flag missing assets. Never use the whole screenshot as a substitute for the page.

Compare each region at the original viewport size. Fix the two most visible differences first, then check narrow screens. Explain any remaining discrepancies. If you cannot capture screenshots, list the areas that need manual comparison.`,
  },
  {
    id: 'single-performance',
    title: 'Diagnose a sluggish page',
    desc: 'Measure what slows down one interaction, then benchmark a targeted fix under the same conditions.',
    category: '调试修复',
    tags: ['Performance', 'Rendering', 'Benchmarks'],
    example: 'Typing in search lags with 2,000 rows. Find out whether filtering or rendering takes longer.',
    tip: 'Specify the action, data volume, and device where you see the slowdown. Attach a short performance trace if available.',
    prompt: `Turn the slowdown into a repeatable benchmark. Keep the build mode, dataset size, device, and cache conditions fixed. Pick one metric that captures what the user feels. Define its start and end points, run the baseline several times, and record the variation.

Use the available profiling tools to separate network delays, computation, and rendering. Find the largest cost we can control. Make one small change aimed at the measured bottleneck. Avoid speculative caching or new libraries.

Repeat the benchmark under identical conditions. Report the sample count, before and after medians, variation, and any added costs. Check that behavior is unchanged. If you cannot measure it, provide only the sampling method and decision criteria. Make no speedup claims.`,
  },
  {
    id: 'single-review',
    title: 'Review the current diff',
    desc: 'Rank reproducible issues by impact. Include the trigger, code location, and smallest viable fix.',
    category: '代码质量',
    tags: ['Code review', 'Git', 'Regression risk'],
    example: 'Review the cart merge logic on this branch. Check whether a guest’s item quantities can double when they sign in.',
    tip: 'Specify a base branch or commit range. For uncommitted changes, ask for a review of the working tree.',
    prompt: `Review the requested changes without editing files. Confirm the comparison range first. If none is specified, inspect both staged and unstaged changes. If there is no diff to inspect, identify the missing baseline and avoid guessing.

Follow only the callers and tests needed to understand the changes. Focus on boundary inputs, state consistency, recovery from failures, and compatibility with existing usage. Report only issues introduced by this diff that have a concrete impact. Skip style preferences.

Order findings by impact. For each one, give the file and line or symbol, trigger, expected and actual behavior, smallest fix, and how to verify it. If you find no clear defects, say so. List any untested risks separately.`,
  },
  {
    id: 'single-readme',
    title: 'Write a tested README',
    desc: 'Check setup commands against the project and help a new user get a concrete first result.',
    category: '部署交付',
    tags: ['README', 'Documentation', 'Quickstart'],
    example: 'Update the English README for our open-source image compressor so a new user can compress a sample image.',
    tip: 'Identify the reader, such as an end user or a contributor. Describe what success looks like on the first run.',
    prompt: `Update the README for someone using this project for the first time. Check the existing docs, manifests, lockfiles, and sample configuration to confirm the entry point, runtime, and package manager. Preserve contributor credits, licensing, and instructions that still apply.

Open with what the project does and a result the reader can see. Give prerequisites, the shortest startup sequence, example input, and expected output in order. Add test commands and troubleshooting for common failures. Use variable names and safe sample values only. Keep real credentials out.

Run each safe, side-effect-free command locally where possible. Skip anything that publishes or overwrites data. In the handoff, separate verified steps from those you could not check and explain why.`,
  },
  {
    id: 'single-model',
    title: 'Design a lean data model',
    desc: 'Use sample records to define fields and test what happens to duplicates and deleted records.',
    category: '新建项目',
    tags: ['Data modeling', 'Field names', 'Business rules'],
    example: 'Design a library app with multiple copies of each title. Keep the borrowing history after a reader returns a copy.',
    tip: 'Give one typical record and one exception. Distinguish display names from stable, unique identifiers.',
    prompt: `Work backward from the user actions to the smallest useful data model. Keep only what current reads and writes require. Show how one realistic fictional record changes from creation through an update. Then describe the entity relationships, key fields, types, required values, and uniqueness constraints.

Follow the project’s naming conventions. Distinguish stable identifiers, editable properties, historical snapshots we must keep, and values we can derive. Specify units for time, money, and other ambiguous fields.

Test the rules against a duplicate submission and deletion of a related object. Identify any information that could be lost. Return only the model draft and business decisions that need confirmation. Do not create tables or run migrations.`,
  },
  {
    id: 'single-migrate',
    title: 'Keep older data working',
    desc: 'Compare old and new records, plan a safe retry, and test recovery from a failed upgrade.',
    category: '功能迭代',
    tags: ['Compatibility', 'Data migration', 'Rollback'],
    example: 'Replace each local note’s single category with multiple tags. Users upgrading must keep their existing categories.',
    tip: 'Share a redacted sample of each format. Mention whether older clients will continue writing records.',
    prompt: `Find where the app reads and writes data. Compare field types, defaults, and meanings in redacted samples of both versions. Walk through the new app reading an old record, retrying an interrupted upgrade, and handling writes from a client still on the old version.

Favor a compatibility plan we can roll out gradually. Show input and output examples, conflict rules, the result of running the conversion twice, and when to halt the upgrade. Explain what cannot be reconstructed and how to preserve the originals.

Verify record counts and key fields only in isolated tests or in-memory samples. Leave real data untouched. Provide test results and recovery steps someone can follow. Flag anything unverified.`,
  },
  {
    id: 'single-mobile',
    title: 'Fix the mobile layout',
    desc: 'Find clipped content, keep key actions reachable on small screens, and recheck desktop layouts.',
    category: '界面设计',
    tags: ['Responsive design', 'Mobile', 'CSS'],
    example: 'The product table overflows on phones and hides the action buttons. Preserve the desktop column widths.',
    tip: 'Give the narrowest target width, a long piece of real content, and the action people use most on mobile.',
    prompt: `Start at the screen width where the layout breaks. Reproduce it with a long item. Inspect the overflowing element and its parents for fixed widths, intrinsic minimum sizes, positioning, or wrapping rules that cause the problem.

Make a local adjustment using the existing breakpoints. Keep text readable and the main action within reach. If a wide table needs horizontal scrolling, confine it to the table region. Avoid hiding overflow globally or shrinking all text to remove the scrollbar.

Check the target width, both sides of each affected breakpoint, and desktop. Include long text, overlays, and key actions with the on-screen keyboard open. Report the changed locations and observed results by width. List devices you could not simulate separately.`,
  },
  {
    id: 'single-race',
    title: 'Track down a race condition',
    desc: 'Replay slow requests, repeated clicks, and navigation in a controlled order to isolate stale state.',
    category: '调试修复',
    tags: ['Race conditions', 'Async requests', 'State management'],
    example: 'Switching quickly between projects sometimes shows details from the previous project, especially on a slow connection.',
    tip: 'List the actions in order, the incorrect state, and what restored it. Attach a redacted request timeline.',
    prompt: `Build a short timeline of the intermittent issue. Include user actions, request starts and completions, state writes, and UI reads. Identify which operation should be allowed to update the current state. Separate observed events from inferred timing.

Use the existing test tools or controlled mock responses to complete two operations in both normal and reverse order. Avoid fixed delays where possible. Find the first point where the state violates the expected rule.

If the issue reproduces reliably, fix it where that state is owned and add a deterministic regression test. Otherwise, leave the code alone. Identify the fewest safe, redacted observations to collect and the next action that will distinguish possible causes.`,
  },
  {
    id: 'single-refactor',
    title: 'Untangle a complex function',
    desc: 'Separate calculations from side effects. Use the same inputs to verify that behavior stays intact.',
    category: '代码质量',
    tags: ['Refactoring', 'Technical debt', 'Maintainability'],
    example: 'Extract discount calculations from form handling and order submission in checkout. Keep the public interface unchanged.',
    tip: 'Name a function you often need to change but hesitate to touch. Specify which behavior must stay exactly the same.',
    prompt: `Inspect the target function and its direct callers. Find where overlapping responsibilities make one behavior especially hard to test in isolation. Record inputs, return values, errors, and the order of external side effects. Capture current behavior with normal, boundary, and failure examples. Note possible existing bugs separately.

Extract one well-defined piece of logic. Pass its dependencies explicitly and name it in business terms. Keep the public interface and observable behavior stable. Avoid unrelated cleanup, new frameworks, or fixes for other problems.

Compare the same examples before and after, then run the relevant tests. Explain what can now change independently, which dependencies remain, and how to revert this change on its own.`,
  },
  {
    id: 'single-release',
    title: 'Check release readiness',
    desc: 'Verify the candidate build, identify launch blockers, and prepare a concrete rollback plan.',
    category: '部署交付',
    tags: ['Release checks', 'Build', 'Rollback'],
    example: 'We’re publishing a static site under a repository subpath. Check asset URLs, page refreshes, and how to restore the last version.',
    tip: 'Specify the target environment, last known good version, and most important user journey. Share configuration keys only.',
    prompt: `Check release readiness without triggering a production deployment. Identify the candidate and the last known good version. Inspect the actual build scripts and target platform configuration. Check only the asset paths, environment settings, data compatibility, and dependencies affected by this diff.

Run local checks that you can confirm make no external writes. Where possible, exercise one core user journey against the built output. Group commands or evidence into passed checks, release blockers, and pending checks. Omit configuration values.

Give a smoke test to run immediately after launch, concrete rollback triggers, steps to restore the previous version, and a way to confirm recovery. Explain where missing information limits the assessment.`,
  },
  {
    id: 'single-prototype',
    title: 'Build a clickable prototype',
    desc: 'Test one product assumption with an interactive local demo and realistic sample data.',
    category: '新建项目',
    tags: ['Prototyping', 'User testing', 'Mock data'],
    example: 'Can a first-time user plan a week of meals in under a minute? Let them pick dishes, swap them, and view the list.',
    tip: 'Start with “I want to see whether users can…” and describe one small task they can complete on their own.',
    prompt: `Build an interactive local prototype around the single user behavior most worth testing. First define the observable result that would support the hypothesis. Reuse existing components when available. In an empty directory, choose the simplest runnable setup.

Use a few realistic fictional records to connect the starting screen, key choice, and result. Every clickable control on the main path should provide feedback. Let the user go back, change a choice, and reset the demo. Label simulated data and actions that will not send or save anything. Defer unrelated account and backend work.

Run through the demo yourself and record the outcome. Include startup instructions, a trial task that gives away no steps, and two places to watch for hesitation.`,
  },
  {
    id: 'single-api',
    title: 'Replace mocks with an API',
    desc: 'Map API fields to the UI in one place and handle missing values, errors, and retries.',
    category: '功能迭代',
    tags: ['API', 'Integration', 'Mock data'],
    example: 'Switch the orders list to a paginated API. Amounts come back in cents and the shipping address can be null.',
    tip: 'Include API documentation and one success and one error response with credentials removed. Note units and nullable fields.',
    prompt: `Compare the page’s data model with the documented API contract. List field mappings, type and unit conversions, and defaults. Flag missing details that could change the business meaning before proceeding. Never invent endpoints, permissions, or response values.

Connect the API through the existing request layer. Centralize conversions so presentation components keep a stable data shape. Distinguish loading, a valid empty result, a failed request, and a malformed response. Handle stale responses and prevent duplicate writes on retry.

Use sanitized samples for success, empty results, and errors. Check what the page actually displays. Report what the mocks verified and what still needs testing against the live service.`,
  },
  {
    id: 'single-states',
    title: 'Fill gaps in UI feedback',
    desc: 'Guide users through first use, loading, errors, and recovery with a clear next action.',
    category: '界面设计',
    tags: ['Interaction design', 'Empty states', 'Accessibility'],
    example: 'Improve file uploads from selection to success. After a network interruption, keep the selected file and allow a retry.',
    tip: 'Describe the full interaction. Mention what input to preserve after a failure and whether users can cancel.',
    prompt: `Trace this interaction through its initial, loading, success, empty, failure, and recovery states. Keep only states that can actually occur. For each, list the trigger, visible feedback, available actions, and next state. Highlight gaps.

Use existing components to fill those gaps. Prevent duplicate submissions while waiting. After a failure, preserve input that is safe to reuse and explain the next action in one specific sentence. Distinguish first use from filters with no matches. Make feedback available to assistive technology and move keyboard focus predictably.

Test with a simulated slow response and a failure followed by a successful retry. Keep the server contract unchanged. Include the observed state transitions and steps to reproduce them.`,
  },
  {
    id: 'single-ci',
    title: 'Debug a failing CI build',
    desc: 'Compare CI with your local setup and isolate a remote-only failure one variable at a time.',
    category: '调试修复',
    tags: ['CI', 'Build failures', 'Environment'],
    example: 'The build works locally, but GitHub Actions on Linux cannot find a component. I attached the failing step’s logs.',
    tip: 'Share sanitized logs around the first failing step, the command that passes locally, and the commit ID.',
    prompt: `Find the first command that actually failed in CI. Separate its original error from cascading failures. Compare the local and CI commit, working directory, runtime, lockfile, and build flags. Check only whether environment variables exist. Keep their values out of the output.

Use the logs to choose the most likely difference. Design a local reproduction that changes just that condition. Once the cause is confirmed, make the smallest fix that preserves all quality checks. Never skip tests or delete the lockfile to hide the failure.

Rerun the original command. Report before and after results and which steps still need a CI run. If evidence is missing, name the exact step and smallest additional log excerpt needed.`,
  },
  {
    id: 'single-context',
    title: 'Narrow the code search',
    desc: 'Find the few files that explain a problem. Use paths and symbols to keep the chat focused.',
    category: '代码质量',
    tags: ['Token savings', 'Context', 'Code search'],
    example: 'This repo is huge. I need to know what clears the cart on a language change. First list the files worth reading.',
    tip: 'Provide one searchable clue, like a UI label, error fragment, function name, or request path.',
    prompt: `Prepare a minimal reading list for this question. Leave the code unchanged. Search for the most distinctive clue first. Prioritize symbol definitions, direct call sites, and nearby tests. Read short excerpts around matches and expand only to fill specific gaps. Skip build output, dependencies, and unrelated logs.

List up to five locations in reading order, identified by file path and symbol. For each, explain what question it answers, what the evidence shows, and what is still missing. Stop early once you have enough evidence.

End with a single recommended next action. If you cannot access the project, ask for the one small code excerpt that would help most and explain how to locate it. Avoid requesting the entire repository.`,
  },
  {
    id: 'single-changelog',
    title: 'Write clear release notes',
    desc: 'Turn the actual diff into user-facing changes, upgrade steps, and known limitations.',
    category: '部署交付',
    tags: ['Changelog', 'Versioning', 'User docs'],
    example: 'Summarize changes from v1.3.0 to the release candidate. Explain how the new export format affects existing users.',
    tip: 'Give the start and end tags or commit IDs and the intended audience. Use “Unreleased” if the version is still open.',
    prompt: `Review the commits and actual diff across the requested range. Combine revisions of the same feature and omit reverted changes and internal cleanup. If the starting point is unclear, first tell me which tag or commit ID you need.

Write concise Markdown release notes for users. Group entries into new features, changes to existing behavior, fixes, and upgrade notes. Skip empty sections. Explain who is affected and what they can do now. For breaking changes, include any steps to take before upgrading and how to verify the result.

Add a short, separate checklist for maintainers linking key changes to commits or files. Use performance numbers only when measured. Leave the date off unreleased versions.`,
  },
  {
    id: 'single-spacing',
    title: 'Give text room to breathe',
    desc: 'Fix dense paragraphs, awkward line lengths, and tight spacing while keeping actions in reach.',
    category: '界面设计',
    tags: ['Typography', 'White space', 'Paragraph spacing'],
    example: 'Instructions in the prompt dialog run together. Make them easy to scan and keep Copy within reach on a laptop.',
    tip: 'Point out the hardest passage to read. Include your longest real sample and the actions that must stay visible.',
    prompt: `Open the densest view and inspect the rendered font, line length, line height, and paragraph gaps. Look at headings, hints, body text, and actions together. Identify which two levels are hard to distinguish. Limit changes to this area and reuse the existing type and spacing scales.

Keep related text close and separate groups. Limit the reading width, break text into meaningful paragraphs, and check Chinese punctuation and English wrapping separately. Avoid global tracking changes or shrinking body text. Use one source for reading and editing so visual spacing never changes the copied text.

Compare the same long passage on a wide screen, a short laptop screen, and a phone. Verify that both ends are reachable, the footer covers no text, and controls work with enlarged text. Report key style values before and after, actual results, and any checks you could not run.`,
  },
  {
    id: 'single-color',
    title: 'Give color a clear role',
    desc: 'Keep the brand recognizable while improving contrast, action hierarchy, and status cues.',
    category: '界面设计',
    tags: ['Color palette', 'Contrast', 'Brand color'],
    example: 'Orange is everywhere in my app. Make Generate stand out and keep links, warnings, and selected items distinct.',
    tip: 'Name the brand color to keep and one action to emphasize. A screenshot of the busiest view helps.',
    prompt: `Sample the colors actually rendered on this page. Group them by background, surfaces, body text, secondary content, primary action, and status. Identify competing accents and preserve a distinctive brand cue. Inspect a grayscale view to see whether tone and weight still communicate the hierarchy.

Consolidate similar colors in existing style variables and reserve the strongest accent for the primary action. Reinforce selection, success, and errors with text, shapes, or outlines. Keep changes scoped so identical values used for different purposes can evolve independently.

Measure contrast for body text, secondary labels, and focus rings against their rendered backgrounds. Check hover, selection, and errors. Repeat in dark mode if supported. List key color pairs before and after, measured results, and remaining issues.`,
  },
  {
    id: 'single-hero',
    title: 'Redesign the hero section',
    desc: 'Show what the product does with a clear headline, a credible visual, and one obvious next step.',
    category: '界面设计',
    tags: ['Landing page', 'Hero layout', 'Call to action'],
    example: 'Our tool helps photographers deliver client galleries. Show a real gallery and let visitors explore a sample.',
    tip: 'Describe your audience, the outcome you can deliver, and where the button should lead. Include a real example if available.',
    prompt: `Redesign the opening screen. In plain language, state who the product helps and what they can accomplish. Choose a compelling visual, such as actual output, a key interaction, or the product in use. Let the shape of the asset and its visual focus guide the placement of the headline. Explain the choice briefly, then implement it.

Lead with a short outcome and use one supporting line to address the main hesitation. Emphasize one working action and give secondary links less weight. Use existing brand type and colors to connect the headline breaks, image focal point, and button. Never invent customers, metrics, or quotes.

Inspect desktop and mobile screenshots for readable copy and a visible subject. Follow the primary action and report where it leads. Only claim conversion gains with measured experiment results.`,
  },
  {
    id: 'single-assets',
    title: 'Unify imagery and icons',
    desc: 'Choose informative visuals and bring consistency to crops, composition, and icon strokes.',
    category: '界面设计',
    tags: ['Photos and illustration', 'Icons', 'Asset selection'],
    example: 'Our guesthouse photos have different proportions and the amenity icons vary in weight. Show daylight and space while keeping each room accurate.',
    tip: 'Share available photos, illustrations, or an asset directory. Identify one strong reference and subjects that must stay visible.',
    prompt: `Review the photos, illustrations, and icons on this page. Explain what each communicates. Choose one strong brand reference and identify its composition, lighting, palette, or line quality. Remove redundant decoration and use the key placements to show actual product features or appearance.

Prefer existing assets or material cleared for use. For missing images, provide a specific shot or illustration brief and aspect ratio. Mark empty slots clearly and never pass a mockup off as the real product. Implement consistent containers, focal crops, icon strokes, and optical sizes. Give informative images useful alt text and hide decorative images from screen readers.

Reserve space to prevent layout shifts. Check the subject, sharpness, and failed loads at narrow and wide widths. List asset paths and outstanding needs.`,
  },
  {
    id: 'single-motion',
    title: 'Make motion explain change',
    desc: 'Show where content went, let people act again immediately, and respect reduced motion.',
    category: '界面设计',
    tags: ['Microinteractions', 'Motion design', 'Reduced motion'],
    example: 'After I drag a task into Done, I often lose track of it. Make the landing spot clear and let me undo immediately.',
    tip: 'Describe the view before and after an action and the moment you wonder whether it worked.',
    prompt: `Find the point where someone is most likely to lose track of what changed. Sketch the starting state, transition, and final state. Identify what should stay still and what needs attention. Use motion only to explain a cause or show where something went.

Implement a short transition using the existing motion conventions. Choose timing based on travel distance and how frequently the action repeats. Acknowledge input immediately and show success only after confirmation. Allow reversal mid-transition. Prevent queued animations, layout jumps, and lost focus. For reduced motion, use a static highlight or a text cue.

Test rapid repeats, undo, a failed request, and keyboard input. Check that the final view matches the data. Include a short recording or replay steps and identify any untested cases.`,
  },
  {
    id: 'single-dashboard',
    title: 'Make dashboards scannable',
    desc: 'Organize metrics, tables, and filters so people can compare values and spot exceptions quickly.',
    category: '界面设计',
    tags: ['Dashboards', 'Tables', 'Information density'],
    example: 'Support staff scan hundreds of refunds for approaching deadlines. Eight summary cards push all orders below the fold.',
    tip: 'Name a question you ask every day. Provide a few sanitized rows and say which fields you compare side by side.',
    prompt: `Organize the dashboard around the first decision someone makes on arrival. Separate essential figures, supporting context, and occasional detail. Inspect the initial viewport with sanitized data at realistic volumes. Put frequently compared values in the same line of sight.

Update the existing components. Combine redundant summaries and make it clear which filters apply to which results. Align numeric columns by place value and label units, time ranges, and comparison baselines. Use text or symbols to flag exceptions. Preserve sorting, filters, exports, drill-downs, and metric definitions.

Check long names, large numbers, zeroes, and missing values. Compare visible row counts at the same viewport size and count the steps needed to locate an exception. Confirm that a narrow screen still shows which record each key number belongs to.`,
  },
  {
    id: 'single-form',
    title: 'Simplify a long form',
    desc: 'Group fields in a natural order and help people find missing details, fix mistakes, and submit.',
    category: '界面设计',
    tags: ['Forms', 'Grouping', 'Error recovery'],
    example: 'Event attendees scroll past a full page of company details even when registering as individuals. Errors are hard to find after submission.',
    tip: 'Describe a typical applicant, conditional questions, and any required fields that must stay mandatory.',
    prompt: `Walk through the form as a typical user. Identify fields people can fill out in sequence, details they must look up, and questions that depend on earlier answers. Group fields in the order people gather the information. Hide irrelevant groups only where existing business rules allow it. Keep required fields and the submission format intact.

Update layout and copy. Keep labels visible after entry, size inputs to suggest the expected content, and place related fields together. Pair inline errors with a summary that links to each affected field. Make it clear when the next action submits the form. Preserve eligible input across section changes and validation failures.

Test completion and a failed attempt followed by correction using both a keyboard and a phone. Check that the virtual keyboard and fixed footer leave the focused error visible. Use test data or simulated submissions and report what you observed.`,
  },
  {
    id: 'single-ui-review',
    title: 'Critique a page design',
    desc: 'Get precise visual annotations, explain their impact on use, and prioritize the next edits.',
    category: '界面设计',
    tags: ['Screenshot annotations', 'Design critique', 'Visual review'],
    example: 'My portfolio feels generic. Review only the opening screen and tell me what draws attention away from the work.',
    tip: 'Share a screenshot or accessible page, the intended audience, the feeling you want, and a detail you want to keep.',
    prompt: `Review the visuals only. Leave code and design files unchanged. Look at the screenshot or rendered page and name the first three elements that attract attention. Compare that order with the page goal. If no visual is available, ask for the specific view and state you need.

Identify one distinctive detail worth keeping. Give up to five annotations in order of impact. Locate each by region and visible copy. Describe the evidence, the effect on understanding or use, a specific edit, and a way to check it. Name the edges that should align or the group that should recede. Separate observations, taste, and assumptions that need testing.

Finish with the order you would choose if limited to three edits. Explain what comes first and what can wait. Flag interaction and performance questions a screenshot cannot answer.`,
  },
]
