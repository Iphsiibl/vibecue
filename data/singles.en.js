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
    title: 'Find the root cause',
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
    example: 'I’m moving search suggestions to a fresh chat. Keep the debounce trade-offs, uncommitted changes, and failing tests.',
    tip: 'Use this in the old chat. Save the result as “Project name · Next step” or paste it directly into the new chat.',
    prompt: `Write a handoff I can paste into a fresh session to continue this task. Review the current changes and latest verification results without editing anything. If you cannot inspect the repository, say that the chat is your only source.

Cover the goal and completion criteria, confirmed constraints and reasons for decisions, key files and symbols, uncommitted changes, checks run and results, then unresolved questions. End with the smallest useful next action and how to tell it worked. Distinguish user requirements, your assumptions, and superseded plans.

Return only the handoff. Aim for fewer than 200 words. Skip the trial-and-error history and full code blocks. Link to logs by path. Omit secrets, personal information, and unrelated changes.`,
  },
  {
    id: 'single-stack',
    title: 'Choose a tech stack',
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
    example: 'Review the cart merge logic on this branch. Check whether signing in as a guest can double item quantities.',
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
]
