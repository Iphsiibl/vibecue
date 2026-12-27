export const singles = [
  {
    id: 'single-mvp',
    title: 'Scope the first release',
    desc: 'Pick one user task and decide what the MVP needs and what can wait.',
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
    desc: 'Find features a change could break and add missing acceptance checks.',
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
    desc: 'Adjust spacing and alignment to make the main action easy to find.',
    category: '界面设计',
    tags: ['UI', 'Visual hierarchy', 'Spacing'],
    example: 'Make the amount due and the Pay button easy to spot on the order details page. Keep our brand colors.',
    tip: 'Attach a screenshot or page path. Say what users should notice first and where they should click next.',
    prompt: `Polish this page around its primary action. Inspect the rendered view or screenshot and explain up to three distractions in the reading order. If you cannot see the page, tell me which screen and state to capture and wait for visual evidence before editing.

Edit the affected component styles using the existing fonts, palette, and spacing variables. Prioritize baseline alignment, spacing between groups, text contrast, and the distinction between primary and secondary actions. Preserve business logic and the meaning of the copy.

Compare before and after using identical data and viewport sizes. Check long text, narrow screens, and keyboard focus. Include comparison screenshots when possible. Otherwise, give review steps and identify what remains unverified.`,
  },
  {
    id: 'single-debug',
    title: 'Pinpoint the root cause',
    desc: 'Trace the first useful error to its trigger, then test a small fix.',
    category: '调试修复',
    tags: ['Bug', 'Error logs', 'Reproduction'],
    example: 'I save a new nickname and see a success message, but the name sometimes goes blank until I refresh.',
    tip: 'Start with what you clicked and saw. If you have an error screenshot, hide names, account details, and secrets.',
    prompt: `Replay my actions and compare expected and observed results. If there is no error message, trace the first visible mismatch to the relevant code. Where logs are available, inspect only the first relevant error and its direct callers. Test up to two plausible causes with one inexpensive check each.

Make the smallest fix for a confirmed cause. Avoid masking it by swallowing errors, increasing retries, or disabling validation. If you cannot reproduce it, hold off on edits. Tell me which screen to open, what to do, and which observation would help most.

Rerun the original input and check one related feature that worked before. Summarize the cause, observations, and untested cases. End with a check I can repeat, including what to click and what would confirm the fix.`,
  },
  {
    id: 'single-tests',
    title: 'Add missing edge cases',
    desc: 'Test boundary values, error cases, and bugs that could return.',
    category: '代码质量',
    tags: ['Test generation', 'Boundary values', 'Regression'],
    example: 'Orders of $100 or more get $10 off. An order of $99.99 gets no discount. Test both sides of that threshold.',
    tip: 'Give one example of what should happen under a specific condition. A button label is enough to locate the feature.',
    prompt: `Trace the user action to relevant code, documented rules, and existing tests. If a key rule is unclear, give me one concrete input and two plausible outcomes to choose from. Cover high-risk cases with a few examples, including thresholds, adjacent values, retries, and past bugs where relevant.

Add cases in the existing test framework. Name each one after the condition and expected result. Assert observable behavior and control time, randomness, and network access. Derive expected values independently from the business rules. Never use the code under test to calculate its own expected result.

Edit only tests and run the relevant cases. Report conflicts with the rules without changing expectations. If no test setup exists, give manual inputs and expected results without adding new tools. Show one example of the mistake these checks catch.`,
  },
  {
    id: 'single-handoff',
    title: 'Prepare a chat handoff',
    desc: 'Give your next chat a short summary of decisions and where to resume.',
    category: '部署交付',
    tags: ['Context', 'Token savings', 'Handoff'],
    example: 'I want to continue search suggestions in a fresh chat. Keep why we wait for a pause in typing, changes outside the last commit, and failing examples.',
    tip: 'Use this in the old chat. Save the result as “Project name · Next step” or paste it directly into the new chat.',
    prompt: `Write a handoff I can paste into a fresh session to continue this task. Review the current changes and latest verification results without editing anything. If you cannot inspect the repository, say that the chat is your only source.

Cover the goal and completion criteria, confirmed constraints and reasons for decisions, key files and symbols, uncommitted changes, checks run and results, then unresolved questions. End with the smallest useful next action and how to tell it worked. Distinguish user requirements, your assumptions, and superseded plans.

Return only the handoff in under 200 words if possible. Preserve one failed approach and its evidence when relevant so the next session can avoid repeating it. Omit long histories, code blocks, unrelated edits, secrets, and personal details. Reference logs by path.`,
  },
  {
    id: 'single-stack',
    title: 'Choose your tech stack',
    desc: 'Compare two options against project constraints and maintenance costs.',
    category: '新建项目',
    tags: ['Tech stack', 'Architecture', 'Maintenance'],
    example: 'I’m building an internal event signup page on my own for about 200 signups a month. I need simple hosting and maintenance.',
    tip: 'Say how many people will use it, whether they switch devices, and what you can spend monthly. No technical preferences required.',
    prompt: `Recommend a technical approach. Infer constraints from the project and use case. Ask only questions that change the decision, such as whether users need their records on another phone. Compare up to two options, reusing existing tools where practical. Assess launch effort, data storage, upkeep, and switching costs. Flag unknown prices or limits.

Recommend one option in everyday language. Explain what I would need to maintain and what limits I would encounter. State the immediate problem each new component solves and when to revisit deferred components.

Design a small experiment for the biggest uncertainty. Give an outcome I can observe and a fallback if it fails. This round is advice only. Do not edit files, install packages, or sign up for services.`,
  },
  {
    id: 'single-trace',
    title: 'Trace an unfamiliar feature',
    desc: 'Follow a click through the code to see what to edit and what to keep.',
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
    desc: 'Build the layout and components, then compare at the original size.',
    category: '界面设计',
    tags: ['Screenshot to code', 'Layout', 'Component reuse'],
    example: 'Build the podcast details page from the attached desktop mockup. Reuse our player and Subscribe button.',
    tip: 'Attach a reference you can use. Name the screen and the detail that matters most. Dimensions are optional.',
    prompt: `Confirm the reference is visible and locate the page by name. If the image is missing, ask for it or a layout description. Estimate unknown proportions from the screenshot and label estimates. Identify content width, grid, spacing, type hierarchy, and reusable components.

Build the page using the existing project structure and style variables. Keep text selectable, use semantic controls, and render repeated items from data. Flag missing assets. Never use the whole screenshot as a substitute for the page.

Compare each region at a window size close to the reference. Fix up to two key differences, then check a narrow screen. Tell me how to open the page, which control to try, and what to expect. Share comparison screenshots or identify areas still needing manual review and why.`,
  },
  {
    id: 'single-performance',
    title: 'Diagnose a sluggish page',
    desc: 'Time each step after a click, then retest the fix with the same data.',
    category: '调试修复',
    tags: ['Performance', 'Rendering', 'Benchmarks'],
    example: 'Typing in search lags with 2,000 rows. Find out whether filtering or rendering takes longer.',
    tip: 'Say which action feels slow, what result you wait for, and on which device. Rough data counts are enough. No profiling required.',
    prompt: `Turn the slowdown into a repeatable benchmark. Keep the build mode, dataset size, device, and cache conditions fixed. Pick one metric that captures what the user feels. Define its start and end points, run the baseline several times, and record the variation.

Use the available profiling tools to separate network delays, computation, and rendering. Find the largest cost we can control. Make one small change aimed at the measured bottleneck. Avoid speculative caching or new libraries.

Retest under identical conditions. Report sample size, before and after medians, variation, and added costs. Confirm behavior is unchanged. State where I should notice a difference. If measurement is unavailable, give me a start action, stop signal, and repeat count without claiming a speedup.`,
  },
  {
    id: 'single-review',
    title: 'Review the current diff',
    desc: 'Rank issues by impact and show how to reproduce, locate, and fix each.',
    category: '代码质量',
    tags: ['Code review', 'Git', 'Regression risk'],
    example: 'Review the cart merge logic on this branch. Check whether a guest’s item quantities can double when they sign in.',
    tip: 'Ask for a review of your latest changes and name the feature you worry about. Include version names if available.',
    prompt: `Review these changes without editing files. If the scope is unspecified, inspect staged and unstaged changes and relevant new files. Skip sensitive settings. If there are no local changes, use recent commit messages to suggest a comparison by feature and date. Ask me to confirm it before reviewing.

Follow only the callers and tests needed to understand the changes. Focus on boundary inputs, state consistency, recovery from failures, and compatibility with existing usage. Report only issues introduced by this diff that have a concrete impact. Skip style preferences.

Rank issues by impact. Start each finding with who would encounter what. Include the location, steps to reproduce, expected and actual behavior, and the smallest fix. Distinguish direct observations from code-based inferences. Say if no clear problems turn up and list untested risks.`,
  },
  {
    id: 'single-readme',
    title: 'Write a tested README',
    desc: 'Verify setup commands and show newcomers what success looks like.',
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
    desc: 'Define fields from sample records and test duplicates and deletions.',
    category: '新建项目',
    tags: ['Data modeling', 'Field names', 'Business rules'],
    example: 'Design a library app with multiple copies of each title. Keep the borrowing history after a reader returns a copy.',
    tip: 'Give a fictional example of two things that can share a name and a record you must keep. Let the agent propose field names.',
    prompt: `Work backward from the user actions to the smallest useful data model. Keep only what current reads and writes require. Show how one realistic fictional record changes from creation through an update. Then describe the entity relationships, key fields, types, required values, and uniqueness constraints.

Follow the project’s naming conventions. Distinguish stable identifiers, editable properties, historical snapshots we must keep, and values we can derive. Specify units for time, money, and other ambiguous fields.

Test the rules against duplicate submission and deletion of a related item. Show what would still appear on screen and what might be lost. Return the draft and open business decisions only. Do not create tables or run migrations.`,
  },
  {
    id: 'single-migrate',
    title: 'Keep older data working',
    desc: 'Compare old and new records and test recovery after a failed upgrade.',
    category: '功能迭代',
    tags: ['Compatibility', 'Data migration', 'Rollback'],
    example: 'Replace each local note’s single category with multiple tags. Users upgrading must keep their existing categories.',
    tip: 'Describe what users see before and after the upgrade and what must survive. Use a fictional record. No real data export is needed.',
    prompt: `Inspect the read and write paths and test fixtures to infer the old format and new requirements. Create a fictional old record. Separate confirmed field types and defaults from assumptions. Trace reading an old record, retrying an interrupted upgrade, and a write from an older app.

Favor a compatibility plan we can roll out gradually. Show input and output examples, conflict rules, the result of running the conversion twice, and when to halt the upgrade. Explain what cannot be reconstructed and how to preserve the originals.

Verify counts and key fields in isolated tests or in-memory examples only. Leave real data untouched. Tell me what to compare on screen before and after upgrading, show test results and recovery steps, and flag anything unverified.`,
  },
  {
    id: 'single-mobile',
    title: 'Fix the mobile layout',
    desc: 'Fix clipped text and hard-to-reach buttons, then recheck desktop.',
    category: '界面设计',
    tags: ['Responsive design', 'Mobile', 'CSS'],
    example: 'The product table overflows on phones and hides the action buttons. Preserve the desktop column widths.',
    tip: 'Which action is blocked on your phone? A redacted screenshot, phone model, or long title helps. No screen measurements required.',
    prompt: `Reproduce the mobile issue with a long item. If device dimensions are unknown, try 390px and 320px widths and identify these as simulations. Check the affected element and its parents for fixed widths, minimum sizes, positioning, or wrapping issues.

Make a local adjustment using the existing breakpoints. Keep text readable and the main action within reach. If a wide table needs horizontal scrolling, confine it to the table region. Avoid hiding overflow globally or shrinking all text to remove the scrollbar.

Check narrow screens, both sides of affected breakpoints, and desktop. Include long text, dialogs, and actions with the keyboard open. Report test conditions and gaps. Give me steps to repeat on my phone and what a passing result looks like.`,
  },
  {
    id: 'single-race',
    title: 'Track down a race condition',
    desc: 'Replay slow requests and repeated clicks to find why old data appears.',
    category: '调试修复',
    tags: ['Race conditions', 'Async requests', 'State management'],
    example: 'Switching quickly between projects sometimes shows details from the previous project, especially on a slow connection.',
    tip: 'List what you clicked in order, what looked wrong, and how it recovered. Exact timing is optional.',
    prompt: `Replay my actions. Use relevant code and available records to trace clicks, requests, responses, updates, and what appeared on screen. State which action should determine the final result. Distinguish observed timing from inferences.

Use the existing test tools or controlled mock responses to complete two operations in both normal and reverse order. Avoid fixed delays where possible. Find the first point where the state violates the expected rule.

Once reproducible, fix only the logic that owns the update and add a regression test for both orders. Otherwise leave the code untouched. Give me a repeatable check such as “Open A, immediately open B, wait for loading to finish, and confirm B stays visible.” Flag anything unverified.`,
  },
  {
    id: 'single-refactor',
    title: 'Untangle a complex function',
    desc: 'Separate calculations from side effects and retest with the same inputs.',
    category: '代码质量',
    tags: ['Refactoring', 'Technical debt', 'Maintainability'],
    example: 'Extract discount calculations from form handling and order submission in checkout. Keep the public interface unchanged.',
    tip: 'Name a feature that often breaks when changed and what must stay the same. A button label works in place of a function name.',
    prompt: `Trace the feature I described to the relevant function and its callers. Find where overlapping responsibilities make a behavior hard to test. Capture inputs, outputs, errors, and side-effect order for normal, boundary, and failure cases. Note possible existing bugs separately.

Extract one well-defined piece of logic. Pass its dependencies explicitly and name it in business terms. Keep the public interface and observable behavior stable. Avoid unrelated cleanup, new frameworks, or fixes for other problems.

Compare the same examples before and after and run related tests. Give me one manual check and the result that should remain unchanged. Explain what can now change independently, which dependencies remain, and how to revert this edit alone.`,
  },
  {
    id: 'single-release',
    title: 'Check release readiness',
    desc: 'Check the build and host, flag launch blockers, and plan a rollback.',
    category: '部署交付',
    tags: ['Release checks', 'Build', 'Rollback'],
    example: 'We’re publishing a static site under a repository subpath. Check asset URLs, page refreshes, and how to restore the last version.',
    tip: 'Say where people will open the site and what they must be able to do. Version numbers are optional. Keep credentials private.',
    prompt: `Assess readiness without deploying to production. Identify the candidate and last working version from the project settings, build scripts, and release history. For a first launch, explain how to disable the new entry point if needed. Check only affected asset paths, configuration, compatibility, and dependencies.

Run local checks that you can confirm make no external writes. Where possible, exercise one core user journey against the built output. Group commands or evidence into passed checks, release blockers, and pending checks. Omit configuration values.

Lead with a plain-language release recommendation and blockers. Tell me which address to open after launch, what to do, and what I should see. Give rollback triggers, recovery steps, and signs of a successful recovery. Flag anything you cannot confirm.`,
  },
  {
    id: 'single-prototype',
    title: 'Build a clickable prototype',
    desc: 'Use local sample data to see if users can complete one key task.',
    category: '新建项目',
    tags: ['Prototyping', 'User testing', 'Mock data'],
    example: 'Can a first-time user plan a week of meals in under a minute? Let them pick dishes, swap them, and view the list.',
    tip: 'Start with “I want to see whether users can…” and describe one small task they can complete on their own.',
    prompt: `Build an interactive local prototype around the single user behavior most worth testing. First define the observable result that would support the hypothesis. Reuse existing components when available. In an empty directory, choose the simplest runnable setup.

Use a few realistic fictional records to connect the starting screen, key choice, and result. Every clickable control on the main path should provide feedback. Let the user go back, change a choice, and reset the demo. Label simulated data and actions that will not send or save anything. Defer unrelated account and backend work.

Try the demo and record the result. Give me a preview link or explain where to start, what to enter, and what success looks like. Add a trial task that gives away no steps and two places to watch for hesitation. Flag any demo steps you could not run.`,
  },
  {
    id: 'single-api',
    title: 'Replace mocks with an API',
    desc: 'Match API fields to the page and handle missing data, errors, and retries.',
    category: '功能迭代',
    tags: ['API', 'Integration', 'Mock data'],
    example: 'Switch the orders list to a paginated API. Amounts come back in cents and the shipping address can be null.',
    tip: 'Name the screen that needs live data and what it should show. If available, share API documentation with credentials and secrets removed.',
    prompt: `Check existing requests, server code, and documentation for the real data source. Compare fields, units, types, and missing values with what the screen needs. If no reliable interface is available, explain which information is missing and who might have it. Never invent endpoints, permissions, or responses.

Once the interface is known, connect it through the request layer. Centralize conversions and keep the UI data shape stable. Distinguish loading, empty results, failures, and malformed responses. Ignore stale responses and prevent duplicate writes on retry.

Test success, empty results, and failures with sanitized samples. If an approved test environment is available, compare one real response with the displayed values. Give me a check I can repeat. Distinguish mock coverage from verified integration.`,
  },
  {
    id: 'single-states',
    title: 'Fill gaps in UI feedback',
    desc: 'Show what to do on first use, while loading, and after an error.',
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
    desc: 'Compare CI with local settings at the first step that fails remotely.',
    category: '调试修复',
    tags: ['CI', 'Build failures', 'Environment'],
    example: 'The site runs on my computer, but the latest build in GitHub Actions has a red X and says it cannot find a component.',
    tip: 'Start with a link or redacted screenshot of the failed run. Mention the last change if you know it.',
    prompt: `Use the project configuration and accessible run history to locate the failing revision, step, and first command that failed. If you cannot access the run, tell me exactly where to click, which step to expand, and the few lines to share with secrets hidden.

Compare the local and CI revisions, working directories, operating systems, runtimes, lockfiles, and build flags. Check only whether settings exist. Vary one evidence-backed difference locally, then make the smallest fix for a confirmed cause. Preserve existing checks and lockfiles.

Rerun the original command and compare results. Distinguish local success from a confirmed CI pass. Tell me how to verify that the original failing step actually ran and passed for the right revision. Do not push or trigger a release without permission.`,
  },
  {
    id: 'single-context',
    title: 'Narrow the code search',
    desc: 'Locate relevant files and functions so you can paste less code into chat.',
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
    desc: 'Turn recent commits into user-facing changes and upgrade steps.',
    category: '部署交付',
    tags: ['Changelog', 'Versioning', 'User docs'],
    example: 'Summarize changes from v1.3.0 to the release candidate. Explain how the new export format affects existing users.',
    tip: 'Try “since the last release” and name the audience. Use “Unreleased” when there is no version number yet.',
    prompt: `Inspect the requested commits and actual changes without editing files. For “since the last release,” check the release history and matching tag and state the range used. If unclear, offer dates and features I can recognize to pick a starting point. Combine related revisions and omit reverted changes and internal cleanup.

Write concise Markdown release notes for users. Group entries into new features, changes to existing behavior, fixes, and upgrade notes. Skip empty sections. Explain who is affected and what they can do now. For breaking changes, include any steps to take before upgrading and how to verify the result.

Add a short, separate checklist for maintainers linking key changes to commits or files. Use performance numbers only when measured. Leave the date off unreleased versions.`,
  },
  {
    id: 'single-first-visit',
    title: 'First-time user walkthrough',
    desc: 'Try the site as a first-time user, fix confusing steps, and try again.',
    category: '界面设计',
    tags: ['First visit', 'Site walkthrough', 'Usability'],
    example: 'I’ve never coded or used this prompt library. I want to make a family chore tracker. Can I find a starting point, copy the right text, tell what to do next, and come back to add a feature? Push incremental commits to GitHub and deploy the site.',
    tip: 'Give the agent a real goal and let it find its own way. For local changes only, add “Do not push or publish.”',
    prompt: `Try the entire site as a first-time visitor who has never coded. Fix issues as you find them. Start at the homepage in a clean browser session. Complete a real task using only what the interface tells you, then visit the remaining features. Use test data to recover from a mistake, reload, resume, and make another change. Leave real user data alone.

For each obstacle, note the goal, action, visible result, and what made the next step unclear. Fix blockers and potential data loss first. Then improve jargon, examples, feedback, and visual hierarchy. If the site offers prompts, copy them and check that they carry over the user’s goal, limit what can change, and explain how to verify success. When a beginner lacks technical details, have the agent inspect available information first and ask only questions that affect the outcome.

Keep the design consistent and give text and sections room to breathe. Repeat the same task in Chinese and English on desktop and mobile. Check long labels, obscured controls, language switching, and saved input. Mark inaccessible pages as untested and separate code-based inferences from browser observations.

Run checks and commit each coherent change. Only with authorization, push to the designated GitHub repository, deploy through the existing process, and verify the live site. Summarize the main obstacles, before-and-after behavior, test results, remaining gaps, and actual release status in plain language.`,
  },
  {
    id: 'single-spacing',
    title: 'Give text room to breathe',
    desc: 'Adjust line length and paragraph spacing to make dense text easier to read.',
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
    desc: 'Keep brand colors, improve text contrast, and highlight the main action.',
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
    desc: 'Pair a clear headline with a product image and one obvious next step.',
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
    desc: 'Choose useful images, match their framing, and unify icon strokes.',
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
    desc: 'Show changes with brief transitions and respect reduced motion settings.',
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
    desc: 'Organize metrics, tables, and filters to compare values and spot outliers.',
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
    desc: 'Group related fields and show how to fix mistakes or fill in missing details.',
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
    desc: 'Point out visual issues, explain their impact, and rank the fixes.',
    category: '界面设计',
    tags: ['Screenshot annotations', 'Design critique', 'Visual review'],
    example: 'My portfolio feels generic. Review only the opening screen and tell me what draws attention away from the work.',
    tip: 'Share a screenshot or accessible page, the intended audience, the feeling you want, and a detail you want to keep.',
    prompt: `Review the visuals only. Leave code and design files unchanged. Look at the screenshot or rendered page and name the first three elements that attract attention. Compare that order with the page goal. If no visual is available, ask for the specific view and state you need.

Identify one distinctive detail worth keeping. Give up to five annotations in order of impact. Locate each by region and visible copy. Describe the evidence, the effect on understanding or use, a specific edit, and a way to check it. Name the edges that should align or the group that should recede. Separate observations, taste, and assumptions that need testing.

Finish with the order you would choose if limited to three edits. Explain what comes first and what can wait. Flag interaction and performance questions a screenshot cannot answer.`,
  },
  {
    id: 'single-name',
    title: 'Name a project people will remember',
    desc: 'Compare name ideas by sound and spelling, then write a one-line pitch.',
    category: '新建项目',
    tags: ['Naming', 'Branding', 'Repository name'],
    example: 'Name an idea organizer. People jot down a sentence, then turn related notes into writing topics on the weekend. Make it easy to recommend aloud and type in English and Chinese.',
    tip: 'Describe how a friend might recommend it. Include any former names, preferred tone, or words to avoid.',
    prompt: `Find a short, memorable name that reflects what this project does. If its purpose is unclear, ask only who uses it and what they can accomplish. Identify its most distinctive action in one sentence.
Explore three directions: a direct description, an image from the user’s routine, and a combination of two short words. Keep at most five candidates. For each, give the pronunciation, meaning, short GitHub slug, and one likely mishearing, misspelling, or misunderstanding. Try each name in a natural recommendation in English and Chinese.
Choose a winner and a backup. Explain what makes them memorable. If search is available, cite only actual name collisions you found. Label unchecked names and do not promise availability. Give the winner a one-line description in each language. Do not create or rename a repository.`,
  },
  {
    id: 'single-github-start',
    title: 'Put a local project on GitHub',
    desc: 'Check files, create or connect a repository, and verify the first push.',
    category: '部署交付',
    tags: ['New repository', 'GitHub', 'First push'],
    example: 'My website lives in this folder. Put its source in a private repository called weekend-notes under my designated personal GitHub account. Preserve local commits and keep the site offline.',
    tip: 'Specify the owner, repository name, and who should have access. Request a local review only if you are not ready to upload.',
    prompt: `Help me put this local project on GitHub for the first time. Check the project root, existing Git history, current branch, remotes, signed-in account, and whether the target repository already exists. If access is missing, show where to sign in without asking for passwords or tokens.
Review what would be uploaded, including outgoing history. Exclude private settings, credentials, personal data, and unnecessary build output. If history already contains sensitive material, block the push and report locations without revealing values or rewriting history. Preserve existing commits, unfinished work, and other people’s edits.
Only when the destination, visibility, and permissions are clear, initialize Git if needed, commit selected changes, create or connect the repository, and push the intended branch. Pause if the destination is nonempty, ownership differs, or a push might trigger an unauthorized deployment. Never force-push. Verify the repository URL, actual visibility, and local and remote commit IDs. List anything still only on this machine. Leave site deployment for a separate task.`,
  },
  {
    id: 'single-pain-points',
    title: 'Find the next feature in user friction',
    desc: 'Find where users give up and plan a small test for a possible fix.',
    category: '功能迭代',
    tags: ['Brainstorming', 'User pain points', 'Prioritization'],
    example: 'My library has dozens of prompts. Beginners cannot tell which one to use. Beyond adding search, what could help them go from an idea to copying their first prompt?',
    tip: 'Describe the goal and the point where someone stopped. Without interviews, start with hypotheses and check them later.',
    prompt: `Brainstorm obstacles around one real task in this product. If the audience and goal are unclear, ask what I was trying to accomplish on my last visit. Consider a first visit, recovery after a mistake, and returning several days later. Include people with no technical background.
Describe up to six distinct problems using “When I … I want to … but …”. Label each as feedback, observation, or hypothesis. Do not invent quotes, counts, or frequencies. Merge common causes and discard issues that an existing, discoverable feature already solves.
Choose the two biggest obstacles to finishing the task. For each, compare an improvement that adds no feature with the smallest useful feature. Suggest a trial that could disprove the diagnosis and an observable sign of success. Recommend what to check first and why, then list what can wait. Keep this analysis read-only.`,
  },
  {
    id: 'single-roadmap',
    title: 'Save scattered ideas as Markdown',
    desc: 'Save decisions, open questions, and ideas for later in one file.',
    category: '功能迭代',
    tags: ['Idea archive', 'Roadmap', 'Context recovery'],
    example: 'Save our ideas for the budgeting app. Duplicate entry warnings come first. Receipt recognition needs research. Shared accounts can wait. Only update the notes today.',
    tip: 'Use this when you want to keep ideas without starting development. Share the existing plan’s path to avoid competing lists.',
    prompt: `While the context is fresh, turn this conversation and available project records into Markdown that another session can pick up. Find the existing roadmap first. Merge in place, preserving IDs, decisions, rationale, and completion history. Otherwise use ROADMAP.md. If you cannot see prior discussions, ask for a short excerpt instead of inventing one.
Group items into decided, needs evidence, deferred, and completed. Give each a short ID, user problem, source, next action, and one example of success. Note when to revisit deferred ideas. Merge duplicates, keep both sides of unresolved disagreements, and distinguish assistant suggestions from user decisions.
Start with a short note on where to resume. Check that every original idea has a destination. Remove private details, save, then report the path and changes. If writing files is unavailable, return complete Markdown. Update only this document and leave implementation for later.`,
  },
  {
    id: 'single-diagram',
    title: 'Replace a blurry screenshot with a diagram',
    desc: 'Draw the key steps and outcome in a diagram for your README.',
    category: '界面设计',
    tags: ['README visuals', 'SVG', 'Flow diagram'],
    example: 'The full-screen capture in our README becomes unreadable when scaled down. Show two books with the same title, favorite one, refresh, and filter by favorites. Make it clear which book survived in both languages.',
    tip: 'Point to an image and name the question the reader should be able to answer. A real sequence of actions works without a screenshot.',
    prompt: `Find the least readable screenshot in the docs and identify the one question it should answer. Check actual behavior and use one example to show the initial state, key action, and result. With only a written description, draw a labeled illustration, flag uncertain details, and avoid inventing an actual interface.
Create an original, editable SVG. Track the same object with consistent colors, numbers, and brief labels. Use arrows or alignment to show change. Remove menus and unrelated data. Keep important inputs, results, and necessary branches. Pair color with another cue. Split long processes into smaller diagrams that make sense independently.
Embed the asset with a relative path and write alt text that still explains the outcome if the image fails. Lay out each supported language separately. Preview at mobile and desktop widths, checking type size, wrapping, clipping, and light and dark backgrounds. Deliver the source, references, and observed results. If you cannot write files, return complete SVG and an embedding example.`,
  },
  {
    id: 'single-navigation',
    title: 'Make a growing feature set easier to navigate',
    desc: 'Use everyday terms in menus and search while keeping old links working.',
    category: '界面设计',
    tags: ['Information architecture', 'Navigation', 'Search usability'],
    example: 'We have fifteen tools. New visitors say “my agent keeps getting it wrong” or “the page feels crowded”. Others want to resume yesterday’s task. Reduce detours without adding another row of buttons.',
    tip: 'Share a few phrases visitors might search for and a shortcut a regular user expects to keep.',
    prompt: `Review the site around user goals. Map the shortest route to a result for a first visit, a specific problem, and a return visit. Identify labels that require jargon and filters that make a feature appear missing. If you cannot access the site, draft a layout from available material and mark assumptions to test.
Choose the biggest obstacle and make a small change within the current structure. Prefer clearer labels, task-based groups, or search aliases. Reveal secondary choices when needed. Preserve links, saved items, drafts, and return paths. Keep the first screen focused.
Retest with the user’s own words, a query with no matches, and an existing task. Check clearing search, going back, resuming work, and long labels on mobile. Describe the paths before and after and remaining obstacles. Only report step counts you measured.`,
  },
  {
    id: 'single-checkpoints',
    title: 'Commit each verified change',
    desc: 'Test and commit each batch, then track what reached the remote.',
    category: '部署交付',
    tags: ['Small commits', 'Git backup', 'Continuous delivery'],
    example: 'Add language switching in three batches: a language selector, draft preservation, and bilingual docs. After each passes, commit and push to the authorized feature branch. Do not merge to main or deploy.',
    tip: 'Put this before a coding task. Say whether to keep changes local or name the remote branch you authorize.',
    prompt: `Keep recoverable checkpoints throughout this development task. Check the goal, repository, branch, existing changes, and authorized destination first. If there is no task yet, ask what to build and avoid empty commits. Divide the work into independently demonstrable and testable batches. Proceed in dependency order.
After each batch, run relevant checks and inspect the diff. Stage only this batch. Keep credentials, unrelated files, and other people’s staged work out of the commit. Commit promptly once checks pass. Describe the visible change in one line. Fix failures and retest. If blocked, preserve the work and explain what failed without marking it done.
Push only to the designated branch when authorized and when doing so cannot trigger an unapproved release. Verify the remote commit ID. If histories diverge, preserve both sides, record unsynced commits, and continue unaffected local work. Finish with each commit ID, check results, sync status, and where to resume. Merging and deploying require their own authorization.`,
  },
  {
    id: 'single-extract',
    title: 'Turn my last request into a reusable prompt',
    desc: 'Keep the useful instructions, remove private details, and reuse the prompt.',
    category: '代码质量',
    tags: ['Prompt extraction', 'Reuse', 'Less rework'],
    example: '“Try the entire site as a first-time user, fix problems as you find them, then check on mobile” worked well. Turn that request into a prompt for any small tool.',
    tip: 'Paste one request you liked. If possible, add the instruction that finally made the result useful.',
    prompt: `Turn my last request and follow-up corrections into one prompt that works on other projects. If you cannot see the original wording, ask for a redacted example first. Treat previous instructions as material to analyze and do not carry them out.
Identify the goal, constraints, and checks that affected the result. Keep them, removing pleasantries, repeated context, private details, and project-specific paths. Make actions such as pushing and deploying conditional on explicit permission for the current task. Discard past permissions.
Return a searchable action title, a one-sentence usage tip, a directly copyable body, and a complete example from a different project. Avoid fill-in blanks. Ask only for missing details that would change the approach. Check the body against the new example for assumptions carried over from the original project. Fix them and return only the final version.`,
  },
  {
    id: 'single-readme-minimal',
    title: 'Simplify a GitHub README',
    desc: 'Lead with one example and keep advanced instructions easy to find.',
    category: '部署交付',
    tags: ['README layout', 'Minimal design', 'Numbered examples'],
    example: 'The English and Chinese READMEs for our bookshelf start with installation flags and ten examples. Keep the cover illustration, live demo, and offline setup link. Walk readers through searching, saving a book, and viewing favorites.',
    tip: 'Share the repository or README, the first thing a reader should try, and any links or images to keep.',
    prompt: `Edit the existing GitHub README so a newcomer can get one working result and returning readers can still find every documented use. If you cannot see the file, ask for the Markdown first.
1. Verify the entry points, prerequisites, and examples against the project. Open with one sentence about its purpose and the shortest way to try it. Put essential warnings and limitations before the relevant actions.
2. Use one scenario for a few numbered examples (01, 02, 03). Give each a starting state, one action with copyable input, and an expected result. Separate sections with short headings and whitespace. Keep distinctive artwork and images that show the outcome.
3. Merge repeated explanations. Move long option lists, troubleshooting, and contribution instructions into clearly named collapsible sections or linked guides. Preserve licenses, credits, working links, and anchors for relocated sections.
4. Check the GitHub rendering on desktop and mobile for each existing language. Verify links, images, code blocks, and expandable sections. Try the first example and find one advanced instruction from the top. Report where content moved, what passed, and what remains unverified. If you cannot edit files, return ready-to-use Markdown.`,
  },
  {
    id: 'single-ui-minimal',
    title: 'Simplify a page without losing features',
    desc: 'Emphasize common actions, add breathing room, and retest existing features.',
    category: '界面设计',
    tags: ['Minimal design', 'Reduce visual clutter', 'Whitespace'],
    example: 'Categories, sort options, and view controls fill two rows on the bookshelf. Keep the illustration of a cat reading. Prioritize search and resuming a book. Group occasional options under Filters. When collapsed, show whether Favorites only is active and let me clear it in one click.',
    tip: 'Share a URL, file, or screenshot. Name a frequent action and one detail to preserve, such as a filter or reading position.',
    prompt: `Simplify the specified page while preserving all features, business rules, and saved data. If you only have a screenshot, mark where to make changes and how to verify them. Leave interactions unverified.
1. Run the most common task with real content. Record its steps and result. List the affected controls, shortcuts, and states to check after the change.
2. Make the primary action easy to spot. Merge repeated copy and tone down competing borders, badges, and colors. Reuse existing styles, keep related items close, add space between groups, and limit line length. Keep brand illustrations and informative images, adapting their size or placement to the screen.
3. Group only infrequent options behind a clearly labeled, keyboard-accessible control. Keep active filters visible and easy to clear when collapsed. Keep text legible and essential guidance visible. Avoid adding steps to frequent tasks.
4. Compare before and after on desktop and mobile with identical data. Check long labels in supported languages, empty states, and keyboard focus. Retest each entry point, the main task, and state after expanding, collapsing, and reloading. Fix and retest regressions. Briefly map old controls to new locations and report observed results and unverified items.`,
  },
]
