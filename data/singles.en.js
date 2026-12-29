const handsOn = 'Operate the interface with computer-use. Try any authorized feature locally or in an approved test environment. Use test data and simulate payments, outbound messages, deletions, and publishing.'
const observeFirst = 'Stay in character and leave the project unchanged throughout the walkthrough. Log the entry point, action, expected and actual results, and impact of each issue. If blocked, note why and try other paths. If you cannot use the interface, explain what you need. Only fix issues you observed directly.'

export const singles = [
  {
    id: 'single-mvp',
    title: 'What goes in the first release?',
    desc: 'Keep one complete user journey and decide what can wait.',
    category: '新建项目',
    tags: ['MVP', 'Requirements', 'Acceptance criteria'],
    example: 'Build a quoting tool for freelance illustrators. I want to try it with my first client this weekend.',
    tip: 'Use this where you discussed the idea. It narrows the scope before coding.',
    prompt: `Scope the smallest first release someone can try. Hold off on coding. Use our discussion and the existing project to identify who needs what outcome and when. If the goal itself is unclear, give me one concrete example to confirm.

Trace the shortest demo from opening the product to getting that outcome. Remove features one at a time. Keep only those whose removal breaks the journey or makes the result unreliable. Pick one feature worth deferring and explain when to revisit it.

Fit the demo and three pass/fail examples on one screen. Include recovery from invalid input and label unconfirmed assumptions.`,
  },
  {
    id: 'single-change',
    title: 'What could this feature affect?',
    desc: 'Find the old behavior most at risk and how to check both versions.',
    category: '功能迭代',
    tags: ['Impact analysis', 'User stories', 'Regression'],
    example: 'Add bulk archiving to the task list. Keep the active filters and the option to archive one task at a time.',
    tip: 'Use this before implementation. The assistant checks existing behavior and tests for you.',
    prompt: `Assess the feature we just discussed without editing code. Follow the user action through the relevant screens, implementation, and tests. Look for other actions sharing the same data or logic. Give a concrete example of the existing behavior most at risk and distinguish evidence from assumptions.

Summarize where a change is needed, what we can reuse, and what must keep working. Give steps and expected results for a successful use, a cancellation or failure, and the old behavior.

If a decision affects data, permissions, or how someone uses the feature, ask the single most important question and recommend an option with a reason.`,
  },
  {
    id: 'single-polish',
    title: 'Make this page feel polished',
    desc: 'Draw attention to the key information and next action while keeping the brand.',
    category: '界面设计',
    tags: ['UI', 'Visual hierarchy', 'Spacing'],
    example: 'Make the amount due and the Pay button easy to spot on the order details page. Keep our brand colors.',
    tip: 'Use this in the page’s development chat. A redacted screenshot helps if the assistant cannot open the page.',
    prompt: `Open the page we’re working on or inspect the available screenshot. Use the actual content to identify what people need to see first and do next. Find what interferes, such as a secondary button overshadowing the main action or unrelated items grouped together. If you cannot see the page, tell me which state to capture before editing.

Fix the most distracting styles directly. Use existing typography, alignment, spacing, and contrast to clarify the hierarchy. Preserve the brand, meaning of the copy, and behavior. Avoid wrapping every group in another card.

Compare the same data at the same viewport size before and after. Check long text, narrow screens, and keyboard focus. Share comparison screenshots where possible or tell me which details to check manually and how.`,
  },
  {
    id: 'single-debug',
    title: 'Fix this bug',
    desc: 'Reproduce the issue, find its cause, and retest the same action.',
    category: '调试修复',
    tags: ['Bug', 'Error logs', 'Reproduction'],
    example: 'I clicked Save once and got two entries. It still happens after two attempted fixes.',
    tip: 'Use this for a first error or after failed attempts. The original chat already has the history.',
    prompt: `Fix the issue I just reported. Review the original description, relevant errors, and current changes. If a previous fix failed, find what it missed and avoid repeating it. If you cannot see the issue description, ask only what I did and what I saw.

Reproduce the action with test data and trace the first difference from a working case. Run a small test to distinguish likely causes. For example, if one click adds two rows, count requests, writes and visible rows before and after a reload. If you cannot reproduce it, leave the code alone and tell me what to watch for next time.

Make the smallest fix supported by the evidence. Avoid swallowing errors, adding fixed delays, or disabling checks. Show the same case failing before and passing after, then retest a related feature that worked before. Explain the cause and observed results in plain language, flag untested cases, and give me one check I can repeat.`,
  },
  {
    id: 'single-tests',
    title: 'Test the cases most likely to fail',
    desc: 'Catch mistakes near thresholds and when someone retries.',
    category: '代码质量',
    tags: ['Test generation', 'Boundary values', 'Regression'],
    example: 'Orders of $100 or more get $10 off. An order of $99.99 gets no discount. Test both sides of that threshold.',
    tip: 'Use this after the feature works. Only tests change, and any disagreement with the rules is reported.',
    prompt: `Read the rules, implementation, and tests for the feature we discussed. Pick a few cases most likely to produce a wrong result or duplicate an action, such as hitting a threshold exactly, falling one unit short, or retrying after failure. If the rule is ambiguous, offer two possible outcomes for one input.

Change only tests. Use existing tools to verify observable results and control time, randomness, and network access. Derive expectations from the rules independently of the code under test.

Run the relevant cases and show what mistake the new tests would catch. Report conflicts without adjusting expectations to match the code. If tests cannot run, give me manual inputs and expected results without adding tools.`,
  },
  {
    id: 'single-handoff',
    title: 'Continue in a new chat',
    desc: 'Carry over progress, decisions, and failed attempts in a paste-ready note.',
    category: '部署交付',
    tags: ['Context', 'Token savings', 'Handoff'],
    example: 'I want to continue search suggestions in a fresh chat. Keep why we wait for a pause in typing, changes outside the last commit, and failing examples.',
    tip: 'Send this in the old chat, then paste the resulting summary into a new one.',
    prompt: `Write a handoff I can paste directly into a new chat. Check current changes and the latest verification results without editing anything. Flag what comes only from the conversation if you cannot inspect the repository.

Lead with the goal, completion criteria, and smallest next action. Keep only essential decisions and reasons, file paths and functions, uncommitted changes, test results, and open questions. Preserve the most relevant failed attempt and evidence so the next chat can avoid repeating it. Distinguish confirmed requirements, assumptions, and superseded plans.

Return only the handoff, ideally under 200 words. Omit long code blocks, unrelated history, secrets, and personal information. Refer to logs by path.`,
  },
  {
    id: 'single-stack',
    title: 'Which tools fit this project?',
    desc: 'Pick a practical approach and explain what to maintain and when to switch.',
    category: '新建项目',
    tags: ['Tech stack', 'Architecture', 'Maintenance'],
    example: 'I’m building an internal event signup page on my own for about 200 signups a month. I need simple hosting and maintenance.',
    tip: 'Works with an idea or an existing project. Advice only, with no installs or signups.',
    prompt: `Recommend a technical approach I can maintain given our discussion and the existing project. Lead with your choice and why. Reuse available tools where practical and justify each new component with an immediate need.

Ask one concrete question only if it would change the decision, such as whether records must follow a user to another phone. Compare the closest alternative on launch steps, data storage, upkeep, and switching costs. Flag unknown prices and limits.

Identify the assumption most likely to overturn the choice. Give me a small experiment, a pass condition, and a fallback. Leave files, packages, and service accounts untouched.`,
  },
  {
    id: 'single-trace',
    title: 'What happens when I click this?',
    desc: 'Follow an action through the code to see where a change belongs.',
    category: '功能迭代',
    tags: ['Code reading', 'Call chain', 'Existing projects'],
    example: 'I inherited an admin app. Where does the data go when I click Export report, and where could I add a column?',
    tip: 'Explore an unfamiliar project from a button, endpoint, or command without changing files.',
    prompt: `Trace the action we discussed without editing files. Locate its entry point from UI text, an endpoint, or a command. Follow direct calls to the user-visible result. If you cannot find a starting point, ask for one recognizable label.

Show the key steps as a chain of arrows with a file path and function name at each step. Note where input is validated, data changes, and errors reach the user. Distinguish code evidence from branches that need a live run.

If I described a change, identify where it belongs, what we can reuse, and what must keep working. Finish with one local check and its expected result.`,
  },
  {
    id: 'single-reference',
    title: 'Build the page in this image',
    desc: 'Reuse working controls and compare the result at the reference size.',
    category: '界面设计',
    tags: ['Screenshot to code', 'Layout', 'Component reuse'],
    example: 'Build the podcast details page from the attached desktop mockup. Reuse our player and Subscribe button.',
    tip: 'Use this in the chat with your mockup or screenshot. No measurements needed.',
    prompt: `Build the target page from the reference in this chat. Locate the page and infer content width, alignment, spacing, and type hierarchy. Label estimated sizes. If the image is unavailable, use an existing layout brief or ask for the image if neither is available.

Reuse project components and style variables. Make text selectable, use working semantic controls, and render repeated items from data. Flag missing assets. Never substitute the entire screenshot for the page.

Compare each section near the original viewport size. Fix the differences that affect reading and interaction most, then try a narrow screen. Give me the page entry point, one action to try, and what I should see. Include comparison screenshots or explain what you could not verify.`,
  },
  {
    id: 'single-performance',
    title: 'Why does this page feel slow?',
    desc: 'Measure the delay, improve the bottleneck, and rerun the same check.',
    category: '调试修复',
    tags: ['Performance', 'Rendering', 'Benchmarks'],
    example: 'Typing in search lags with 2,000 rows. Find out whether filtering or rendering takes longer.',
    tip: 'Use this where you described the lag. The assistant will choose what to measure.',
    prompt: `Measure the slowdown we discussed from the user’s action to a usable result. Keep the device, build mode, dataset size, and cache conditions constant. Run several trials and record the median and spread.

Separate network wait, computation, and rendering with existing tools. Make one small change aimed at the largest measured delay we can control. If you cannot measure it, leave the code alone and give me a start action, stop signal, and repeat count.

Repeat under identical conditions. Show trial counts, medians, variation, and added costs before and after. Check that the results are still correct. If the difference falls within normal variation, say the benefit is unclear.`,
  },
  {
    id: 'single-review',
    title: 'Did the fix break anything else?',
    desc: 'Verify the original issue and a nearby feature without changing code.',
    category: '代码质量',
    tags: ['Code review', 'Git', 'Regression risk'],
    example: 'The assistant says cart merging is fixed. Check that signing in no longer doubles quantities and existing carts still work.',
    tip: 'Use this after a completion claim. No commit ID required. It will leave your code alone.',
    prompt: `Review the latest change against my original request without editing code. Inspect the relevant staged, unstaged, and new files. Skip sensitive configuration. If already committed, identify the revision from our discussion and history. Ask only if the scope is unclear.

Using test data, retry the original action, vary one condition likely to expose a bug, then check a related feature that worked before. Compare expected and actual results. Even if the first result looks right, check whether another entry point bypasses the fix and whether the result holds after a reload or retry.

Lead with what passed, failed, or could not be checked. Rank new problems by impact and include reproduction steps, location, and the smallest fix. Label inferences separately. Never mark an unrun check as passed. Say if you found no clear issues.`,
  },
  {
    id: 'single-readme',
    title: 'Help newcomers run the project',
    desc: 'Check the real startup commands and write a working README example.',
    category: '部署交付',
    tags: ['README', 'Documentation', 'Quickstart'],
    example: 'Update the English README for our open-source image compressor so a new user can compress a sample image.',
    tip: 'Use this inside the project. Existing licenses and contributor credits stay intact.',
    prompt: `Update the README for a first-time user. Confirm the entry point, runtime, and package manager against manifests, lockfiles, existing docs, and example configuration. Preserve credits, licensing, and instructions that still apply.

Open with one useful result. Starting in a fresh directory, walk through prerequisites, the shortest startup sequence, sample input, and expected output. Add the test command and a remedy for the most likely stumbling block. Use only safe configuration examples.

Check each side-effect-free command locally. Look for dependencies on files present only on this machine. Avoid publishing or overwriting data. Tell me what you ran and what you could not check.`,
  },
  {
    id: 'single-model',
    title: 'How should we store this data?',
    desc: 'Try a rename, a duplicate submission, and a deletion with sample records.',
    category: '新建项目',
    tags: ['Data modeling', 'Field names', 'Business rules'],
    example: 'Design a library app with multiple copies of each title. Keep the borrowing history after a reader returns a copy.',
    tip: 'Work out business rules before creating tables. The assistant drafts the fields.',
    prompt: `Derive the minimum data to store from the actions we discussed. Follow the project’s naming conventions. Show one fictional record being created and edited. Explain relationships, field types, required values, and uniqueness rules.

Give two records the same name, then rename one. Identify what keeps each record distinct, which historical values must survive, and what we can calculate. Specify units for time, money, and other ambiguous values.

Show what stays on screen after a duplicate submission and after a related item is deleted. List business decisions I still need to make. Return a draft only. Do not create tables or run migrations.`,
  },
  {
    id: 'single-migrate',
    title: 'Will the upgrade keep my data?',
    desc: 'Test older records and a retry after an interrupted upgrade.',
    category: '功能迭代',
    tags: ['Compatibility', 'Data migration', 'Rollback'],
    example: 'Replace each local note’s single category with multiple tags. Users upgrading must keep their existing categories.',
    tip: 'Review the plan before upgrading. No private records or exports needed.',
    prompt: `Inspect the affected read and write paths and existing tests. Recreate an old record with fictional data. Separate confirmed fields and defaults from assumptions. Try reading it with the new version, retrying an interrupted conversion, and writing from an older version.

Use before-and-after examples to propose a gradual rollout. Check whether running the conversion twice duplicates records or drops fields. Explain conflict handling, when to stop, what cannot be reversed, and how to preserve originals.

Check counts and key values only in isolated tests or in memory. Leave real data untouched. Show what I can compare on screen, observed results, remaining gaps, and recovery steps.`,
  },
  {
    id: 'single-mobile',
    title: 'Content gets cut off on mobile',
    desc: 'Restore clipped text and hard-to-reach buttons, then check desktop.',
    category: '界面设计',
    tags: ['Responsive design', 'Mobile', 'CSS'],
    example: 'The product table overflows on phones and hides the action buttons. Preserve the desktop column widths.',
    tip: 'No screen measurements needed. The assistant can start with two narrow layouts.',
    prompt: `Open the page we discussed and use a long title or record to reproduce clipping, overflow, or unreachable buttons. If the device size is unknown, simulate widths of 390px and 320px. Trace the affected element and its parents to find the width, positioning, or wrapping rule that causes the problem.

Fix the local layout using existing breakpoints. Keep primary actions reachable and text readable. Confine wide table scrolling to the table region. Avoid global clipping or shrinking all text.

Recheck the target width, both sides of affected breakpoints, and desktop. For inputs, check actions with the keyboard open. Distinguish real-device checks, simulations, and untested behavior. Give me a phone check and its expected result.`,
  },
  {
    id: 'single-race',
    title: 'Switching fast shows the previous item',
    desc: 'Reverse two responses to see when an older result replaces the latest one.',
    category: '调试修复',
    tags: ['Race conditions', 'Async requests', 'State management'],
    example: 'Switching quickly between projects sometimes shows details from the previous project, especially on a slow connection.',
    tip: 'Use this for stale search suggestions, tabs, or details. Request timings are optional.',
    prompt: `Investigate why switching quickly leaves stale content on screen. Use the chat, relevant code, and available records to identify what I selected last and what appeared. Ask for that pair only if you cannot determine it.

With test data, select A and then B. Control the responses so A finishes first in one run and B finishes first in another. Trace which update changes the screen. Both runs should end on B. Avoid hiding timing problems with a fixed delay.

Once the issue is reproducible, fix only the responsible update logic and add regression tests for both orders. Otherwise leave the code alone. Report what appeared in each run, what remains unverified, and how I can recheck it on screen.`,
  },
  {
    id: 'single-refactor',
    title: 'Make this code easier to change',
    desc: 'Extract one testable piece and compare behavior with identical inputs.',
    category: '代码质量',
    tags: ['Refactoring', 'Technical debt', 'Maintainability'],
    example: 'Extract discount calculations from form handling and order submission in checkout. Keep the public interface unchanged.',
    tip: 'Use this when changing a calculation also risks breaking a save or display action.',
    prompt: `Trace the feature we discussed to the function and its direct callers. Find one place where mixed responsibilities make testing difficult. Record return values, errors, and read/write order for normal, boundary, and failure cases. Note suspected existing bugs separately.

Extract just that piece. Pass dependencies explicitly and name it for the business rule it handles. Preserve the public interface and observable behavior. Skip unrelated cleanup and new frameworks.

Compare results with the same examples and run related tests. Explain what can now change independently, what still depends on it, how I can verify unchanged behavior, and how to undo this edit alone.`,
  },
  {
    id: 'single-release',
    title: 'Is this ready to launch?',
    desc: 'Try a real task in the built app and identify launch blockers.',
    category: '部署交付',
    tags: ['Release checks', 'Build', 'Rollback'],
    example: 'We’re publishing a static site under a repository subpath. Check asset URLs, page refreshes, and how to restore the last version.',
    tip: 'Checks readiness and recovery only. No deployment or credentials required.',
    prompt: `Assess whether this version is ready without deploying. Identify the candidate and last working release from project settings, build scripts, and release history. Check affected asset paths, configuration, dependencies, and compatibility with existing data.

Run only local checks known to avoid external writes. Where possible, open the built output at the actual user entry point and complete one key task. Check configuration presence without exposing values.

Lead with a release recommendation and blockers. Show the results of checks you ran and list pending checks separately. Include a post-launch address, action, and expected result. Explain when to roll back, how to recover, and how to confirm success. For a first launch, explain how to disable the new entry point.`,
  },
  {
    id: 'single-prototype',
    title: 'Build a demo I can click through',
    desc: 'Try one task with local examples and see where someone might get stuck.',
    category: '新建项目',
    tags: ['Prototyping', 'User testing', 'Mock data'],
    example: 'Can a first-time user plan a week of meals in under a minute? Let them pick dishes, swap them, and view the list.',
    tip: 'Use this to try an idea before committing to a full build.',
    prompt: `Turn the idea we discussed into a local interactive prototype. Choose one task worth trying and define an observable success condition. Reuse existing components or choose the simplest runnable setup in an empty directory.

Connect the entry point, key choice, and result with a few realistic fictional records. Give every main action feedback. Allow backtracking, changes, and a reset. Label simulated data and actions that do not actually send or save anything. Defer unrelated accounts and backend work.

Try the demo. Share where to start, what you did, and what happened. Flag any step you could not run. Write a task for a tester that gives the goal without revealing the click sequence. Separately name two moments to watch for hesitation.`,
  },
  {
    id: 'single-api',
    title: 'Replace sample data with a live API',
    desc: 'Connect the page and check units, missing values, and retries.',
    category: '功能迭代',
    tags: ['API', 'Integration', 'Mock data'],
    example: 'Switch the orders list to a paginated API. Amounts come back in cents and the shipping address can be null.',
    tip: 'Let the assistant find the existing API first. Remove credentials from any docs you share.',
    prompt: `Connect the current page to its real API. Check existing requests, server code, and docs. Map each displayed value to its field, units, type, and missing-value behavior. If the contract is unclear, ask for the missing detail instead of guessing endpoints, permissions, or responses.

Convert data in the existing request layer so the page keeps its expected structure. Distinguish loading, empty results, failed requests, and malformed data. Prevent stale responses from overwriting newer results and retries from duplicating writes.

Use sanitized samples to test success, empty results, and retry after failure. In an authorized test environment, compare one real response with the displayed values. Tell me which checks used mocks, which verified a real connection, and how to repeat one.`,
  },
  {
    id: 'single-states',
    title: 'Did my click work?',
    desc: 'Show progress, success, and errors so people know when to retry.',
    category: '界面设计',
    tags: ['Interaction design', 'Empty states', 'Accessibility'],
    example: 'Improve file uploads from selection to success. After a network interruption, keep the selected file and allow a retry.',
    tip: 'Useful for silent buttons, lost form inputs after an error, or searches with no matches.',
    prompt: `Follow the interaction we’re working on from the first click through waiting, success, empty results, failure, and retry. Fix only situations that can occur here and leave the user unsure what to do.

Use existing components. Prevent duplicate submissions while waiting, preserve safe input after failure, and explain how to recover. Distinguish an empty first visit from a filter with no matches. Keep keyboard focus predictable and make status changes available to screen readers. Leave the server contract unchanged.

Simulate a slow response and a failure followed by a successful retry. Check that the action takes effect only once. Report the steps, feedback you observed, and anything you could not verify.`,
  },
  {
    id: 'single-ci',
    title: 'It works locally. Why did CI fail?',
    desc: 'Find the first failing command, compare environments, and retest the fix.',
    category: '调试修复',
    tags: ['CI', 'Build failures', 'Environment'],
    example: 'The site runs on my computer, but the latest build in GitHub Actions has a red X and says it cannot find a component.',
    tip: 'Let the assistant check the build history first. A few redacted log lines can fill any gap.',
    prompt: `Diagnose the failing CI build from project settings and available run history. Locate the revision, first failing command, and earliest relevant error. Look beyond the final exit code. If logs are missing, tell me which step to expand and which few redacted lines to share.

Compare revisions, working directories, filename case, operating systems, runtimes, lockfiles, and build flags. Check only whether environment variables exist. Reproduce one likely difference locally, then make the smallest fix for a confirmed cause. Preserve checks and lockfiles.

Rerun the original command and compare results. Distinguish local success from a CI pass. Show how to confirm that the failing step actually ran and passed on the right commit. Do not push or publish without authorization.`,
  },
  {
    id: 'single-context',
    title: 'Where should I look in the code?',
    desc: 'Trace the action to the files and functions that control the result.',
    category: '代码质量',
    tags: ['Token savings', 'Context', 'Code search'],
    example: 'This repo is huge. Where does switching languages clear the shopping cart?',
    tip: 'Send this in the conversation about the issue. Even a label from the screen can help locate the code.',
    prompt: `Trace the issue we just discussed without editing anything. Pick a distinctive clue from the conversation or error, such as a button label, request path, or function name. Follow the action from its entry point to the reads and writes that control the result. Check nearby tests. Read short excerpts, expanding only to answer a specific question. Skip dependencies and build output.

List up to five locations in execution order. Give the path, symbol, and what each explains. Mark where the evidence ends. Recommend one next check. If you cannot access the project, tell me what to search for and which small, redacted excerpt would help.`,
  },
  {
    id: 'single-changelog',
    title: 'Write release notes for users',
    desc: 'Explain what changed and how existing users can upgrade.',
    category: '部署交付',
    tags: ['Changelog', 'Versioning', 'User docs'],
    example: 'Write release notes, especially how to open older files now that the export format has changed.',
    tip: 'Use this in the project. It starts at the last release by default and labels changes that have yet to ship.',
    prompt: `Read the version diff and draft Markdown release notes for users. Leave files untouched. Use the range from this conversation or compare the most recent release tag with the current commit. State the range and distinguish shipped work from unreleased changes. If several release branches could apply, ask me to choose by version or feature.

Group revisions by user action and check the final behavior. Omit reverted work and internal cleanup. Explain who is affected, what used to happen, and what they can do now. For breaking changes, put preparation steps first and include one way to check that existing data still works.

Give maintainers a separate list linking key changes to commits or files. Omit unmeasured performance figures and unconfirmed release dates.`,
  },
  {
    id: 'single-first-visit',
    title: 'First-time user walkthrough',
    desc: 'Try a real task from the homepage, fix what gets in the way, and retry.',
    category: '界面设计',
    tags: ['First visit', 'Site walkthrough', 'Usability'],
    example: 'I’m new to this prompt library. Can I find what to copy for a family chore tracker and come back later to change it?',
    tip: 'Use this where the assistant can run the site. Let it find the entry point and verify locally by default.',
    prompt: `Start at the homepage in a clean browser session as a first-time user. Follow the task we discussed to the first usable result, or try the most prominent action on the homepage. Rely on the interface alone at first. Note where you hesitate or take a wrong turn. Try the remaining entry points. Use test data to recover from a mistake, reload, resume, and edit again.

Fix blockers, lost input, and unclear feedback. Keep the design consistent and remove unnecessary steps first. For copy actions, paste into a blank local text field. Verify the content is ready to use, retains the goal, and excludes unrelated examples.

Repeat the original path on desktop and mobile in supported languages. Report the obstacles, before-and-after results, and untested pages. Check and commit independent fixes in batches. Push to the designated GitHub repository or deploy only with permission for each action. If deployed, verify the live result.`,
  },
  {
    id: 'single-design-tour',
    title: 'Review every page as a front-end designer',
    desc: 'Check what draws the eye and where to click next. Fix recurring issues after the tour.',
    category: '界面设计',
    tags: ['Role play', 'Computer Use', 'Sitewide design review'],
    example: 'Try the bookshelf homepage, search results, details, and favorites. Does a long title push the favorite button off a phone screen?',
    tip: 'Use this when individual pages look good but people have to find the same action all over again.',
    prompt: `You’re the senior front-end designer responsible for the whole product experience. Use type, space, and color to guide the eye. List every page from the navigation and routes. Add secondary entry points and dialogs as you discover them. ${handsOn}

Try the main action on each page at desktop and phone widths. Compare what catches your eye first with what the user needs to do. Is the next step clear? Can you tell what happened afterward? Compare button placement, styling, and feedback across pages. Try long text, empty lists, and recovery from errors. Save redacted screenshots or quote the relevant interface text.

${observeFirst}

After the full tour, fix blocked actions, misleading controls, and recurring inconsistencies first. Then refine type sizes, spacing, and contrast. Reuse existing components and preserve the brand and business logic. List matters of taste separately. Repeat the paths with the same data and viewport sizes. Show before-and-after comparisons and list pages covered and gaps.`,
  },
  {
    id: 'single-business-demo',
    title: 'Demo the full process as the business lead',
    desc: 'Follow one case across teams and show the whole company who acts next and where the result appears.',
    category: '功能迭代',
    tags: ['Role play', 'Computer Use', 'Business demo'],
    example: 'Rehearse a leave request for the all-hands. A manager sends it back, the employee adds details, the manager approves it, and both can find the outcome.',
    tip: 'Rehearse before a presentation. The assistant narrates the demo, fixes issues afterward, and leaves a script you can reuse.',
    prompt: `You’re the business lead rehearsing a company-wide demo of this project. Open with one sentence about who needs help, what they struggle with, and what everyone will see by the end. ${handsOn}

Follow one test case through the core business process from the initial request to delivery and finding the outcome again. Narrate each key action for nontechnical colleagues. Explain who acts, what changes on screen, and who takes over. Check each handoff from the receiving role with authorized access. Also demonstrate recovery from a returned request, cancellation, or failure the product supports.

${observeFirst}

Only after the presentation, fix confirmed gaps in order of impact, such as a submitted request missing from the next person’s queue. Flag unclear rules and preserve approval policies and permissions. Run the same demo again. Give me a short script pairing each action with a spoken line and a visible result. Separately list before-and-after findings and any steps you could not demonstrate.`,
  },
  {
    id: 'single-ops-shift',
    title: 'Work a queue as an operations specialist',
    desc: 'Work through five items and count repeated filters, lost places, and duplicate typing.',
    category: '功能迭代',
    tags: ['Role play', 'Computer Use', 'Task efficiency'],
    example: 'On page two, find five submissions due today. Review four and leave one for follow-up. Can I pick up where I left off each time?',
    tip: 'For repetitive admin work. Compare the actual steps needed to handle the same batch before and after.',
    prompt: `You’re an operations specialist on shift. Work through five similar items in a queue without missing any or changing the wrong one. ${handsOn}

Choose a frequent task in this product and write down the five IDs and their target states. Filter, open, process, and return as usual. Skip one item for later. Leave the queue midway and come back to find the next item. Count clicks, repeated entries, and times you have to find your place again.

${observeFirst}

After the entire batch, reduce the most costly repeated steps. Keep necessary checks, confirmations, and permissions. Restore the same test conditions and repeat the batch. Compare counts and check each final state, including the skipped item. Report steps saved, unintended changes, and untested cases.`,
  },
  {
    id: 'single-support-recovery',
    title: 'Trace a submission as a support agent',
    desc: 'Help someone find out whether a submission worked before deciding if a retry is safe.',
    category: '调试修复',
    tags: ['Role play', 'Computer Use', 'Customer support'],
    example: 'I closed the page right after registering for an event. How can I tell if I have a spot without signing up twice?',
    tip: 'For situations where a user cannot tell what happened and worries a second click will create a duplicate.',
    prompt: `You’re a support agent. A user asks, “I left the page right after submitting. Should I click again?” Choose the corresponding action in this product. ${handsOn}

Submit successfully once. Note an ID or detail that identifies this attempt. Leave, return, and find the result using only cues available to the user. With a separate sample, try a submission that clearly fails and see how to correct it and continue. When the outcome is uncertain, look for the original record before retrying.

${observeFirst}

After both cases, fix the most confusing feedback or cause of duplicate submissions you observed. Repeat the paths. Check that the success case produced exactly one record and that a failed attempt retains input and allows a safe retry. Report before-and-after results and gaps. Draft a short reply explaining where to check, when to retry, and when to ask for help. Leave it unsent.`,
  },
  {
    id: 'single-keyboard',
    title: 'Can a keyboard user finish the task?',
    desc: 'Leave the mouse aside. Check visible focus, dialog exits, and where focus returns.',
    category: '界面设计',
    tags: ['Role play', 'Computer Use', 'Keyboard accessibility'],
    example: 'Choose an event, open registration, correct a missing field, and submit by keyboard. Can I continue to the next event after closing the dialog?',
    tip: 'Useful for custom controls, forms, and dialogs. Keyboard checks cover one aspect of accessibility.',
    prompt: `You rely entirely on the keyboard. Pick a common task in this product and go from the entry point to a result you can confirm. ${handsOn}

Move forward and backward with Tab and Shift+Tab. Use arrow keys, Enter, Space, and Esc. Check focus visibility and order at each step. Correct an error in a form where available. Open, cancel, and reopen any dialogs. Note the last keys and focus position before each obstacle. Keep the test keyboard-only, without mouse or script shortcuts.

${observeFirst}

After the walkthrough, fix unreachable controls, traps, and lost focus first. Prefer native controls. Retry the same key sequence, then check reverse navigation and where focus lands after a dialog closes. Report the shortest sequence to reproduce each issue, focus before and after, whether you finished the task, and any gaps.`,
  },
  {
    id: 'single-data-check',
    title: 'Reconcile reports as a data analyst',
    desc: 'Use a small sample you can count by hand to find which filter causes a mismatch.',
    category: '代码质量',
    tags: ['Role play', 'Computer Use', 'Data reconciliation'],
    example: 'Three people registered today and one of them canceled. One more registered yesterday. Today’s active count, details, and export should all show two people.',
    tip: 'Use when a dashboard total differs from the list. Check what each figure counts before treating the difference as an error.',
    prompt: `You’re a data analyst explaining a report to your team. Choose a key metric with underlying records. Confirm what it counts, the time range, eligible statuses, and how duplicates are handled. ${handsOn}

Prepare a few identifiable samples including one just outside the range and another with a different status. Work out the expected IDs and total by hand. Change one filter at a time. Compare the summary, details across all pages, and any existing export. At the first discrepancy, identify the extra or missing records.

${observeFirst}

After reconciliation, fix calculations or displays that contradict confirmed rules. Explain any intentional differences in what the views count and preserve them. Rerun the original samples, then change one status and retest. For each filter, report the expected value and actual values before and after, open questions, and gaps.`,
  },
  {
    id: 'single-spacing',
    title: 'Give text room to breathe',
    desc: 'Make long passages readable and keep their actions within reach.',
    category: '界面设计',
    tags: ['Typography', 'White space', 'Paragraph spacing'],
    example: 'The paragraphs in my prompt dialog run together. On a laptop I have to scroll to the bottom to copy.',
    tip: 'Use on the current page. The assistant checks wrapping and controls with existing long copy.',
    prompt: `Open the page we discussed. Use its longest real passage to find the hardest section to scan. Look for headings, hints, body text, and actions that run together. Adjust only that area. Reuse existing type and spacing scales, keep related text close, separate groups, and limit long lines. Keep body text legible.

Confine layout changes to presentation. Where copying or editing is supported, compare the actual text and line breaks before and after. Test the same passage on a wide display, a short laptop screen, and a phone. Enlarge text, reach both ends, and check that controls cover no words. Show the most useful comparison and flag untested cases.`,
  },
  {
    id: 'single-color',
    title: 'Make the main button stand out',
    desc: 'Keep the brand color and distinguish actions, selections, and errors.',
    category: '界面设计',
    tags: ['Color palette', 'Contrast', 'Brand color'],
    example: 'Orange is everywhere, and now I can barely find the Generate button.',
    tip: 'Use when brand accents compete for attention. Includes grayscale and contrast checks.',
    prompt: `Identify the main action on this page and which headings, labels, or backgrounds compete with it. View the page in grayscale to find actions and states that rely on color alone.

Keep the brand palette and reuse existing style variables. Reserve the strongest accent for the main action. Reinforce selection, success, and errors with text, shape, or an outline. Change colors by purpose so unrelated uses of the same value stay intact.

Measure contrast for body text, secondary labels, and focus rings against their rendered backgrounds. Check hover, keyboard focus, selection, and errors. Repeat in dark mode if supported. Report before-and-after measurements for key pairs and flag any gaps.`,
  },
  {
    id: 'single-hero',
    title: 'Make the next step obvious on the homepage',
    desc: 'Show a real outcome and connect the main button to a working task.',
    category: '界面设计',
    tags: ['Landing page', 'Hero layout', 'Call to action'],
    example: 'Our tool helps photographers deliver client galleries. Show a real gallery and let visitors explore a sample in one click.',
    tip: 'Try this when the homepage promises a lot but shows little. It starts with a result the product can deliver.',
    prompt: `Redesign the opening screen of the homepage. Follow its main action first to see what visitors can accomplish. Show that outcome through real output, a key interaction, or the product in use. If artwork is missing, build a working example from existing content. Never invent customers, metrics, or quotes.

Write one short headline naming the outcome. Keep the brand type and colors. Position line breaks and the button around the visual subject. Emphasize one action that starts a real task and keep other links available.

Compare desktop and phone screenshots for readable copy and unwanted cropping. Click the main button and report whether its destination fulfills the promise. Flag anything untested.`,
  },
  {
    id: 'single-assets',
    title: 'Make images and icons feel consistent',
    desc: 'Match crops and icon strokes while keeping important details visible.',
    category: '界面设计',
    tags: ['Photos and illustration', 'Icons', 'Asset selection'],
    example: 'Our guesthouse photos vary in size and the amenity icons have different weights. Bring out the daylight and keep the room layouts accurate.',
    tip: 'Starts with project assets and describes exactly what to shoot or draw if an image is missing.',
    prompt: `Review the page and its assets. Choose the image that best shows the product in use. Use its composition, lighting, palette, or line quality as the reference for other images and icons. Remove redundant decoration. Preserve originals and use only existing or approved material. For missing images, mark the gap and specify the shot or drawing and aspect ratio needed.

Set a focal crop for each subject. Unify container ratios, icon strokes, and optical sizes. Reserve space during loading. Give informative images useful alt text and hide decoration from screen readers.

Check for lost details on phones and desktops. Simulate a failed image and verify the content still makes sense and the layout stays put. Report asset paths, gaps, and observed results.`,
  },
  {
    id: 'single-motion',
    title: 'Show whether an action worked',
    desc: 'Make progress, completion, and recovery clear without distracting motion.',
    category: '界面设计',
    tags: ['Microinteractions', 'Motion design', 'Reduced motion'],
    example: 'I lose track of a task after dragging it into Done. Make its landing spot clear and let me undo right away.',
    tip: 'For working actions that feel unresponsive. Checks for real failures before changing the feedback.',
    prompt: `Repeat the action we discussed using test data. Compare what appears on screen with what actually happened. If the action fails, report the failure point and evidence. Never cover it with a success animation.

If the feedback is unclear, improve that interaction. Acknowledge input immediately and show success after confirmation. Use one short transition to show what moved or changed. Preserve keyboard focus, allow a reversal mid-transition, and avoid queued animations. Respect reduced motion with a static highlight or text.

Test rapid repeats, undo, slow responses, and recovery after failure. Check that the final view matches the data. Give brief replay steps and identify untested cases.`,
  },
  {
    id: 'single-dashboard',
    title: 'Help me spot exceptions in this dashboard',
    desc: 'Bring the records that need attention into view and clarify filters.',
    category: '界面设计',
    tags: ['Dashboards', 'Tables', 'Information density'],
    example: 'Support staff scan hundreds of refunds for approaching deadlines. Eight summary cards push all the orders below the fold.',
    tip: 'For dashboards used every day. Compares the same record and values before and after the change.',
    prompt: `Use the current dashboard, filters, and row actions to identify the first decision someone makes here. With sanitized data at a realistic volume, count the steps from opening the page to finding one exception.

Adjust existing components to place comparable fields together, consolidate duplicate summaries, and keep active filters visible. Align numbers by place value. Label units, periods, and comparison baselines. Distinguish zero from missing data. Flag exceptions with text or symbols. Preserve metric definitions, sorting, filtering, exports, and detail views.

Find the same record at the same viewport size and compare steps and key values. Check long names, large numbers, and narrow screens so each figure clearly belongs to its row. Report actual results and gaps.`,
  },
  {
    id: 'single-form',
    title: 'Fix a long form that loses my input',
    desc: 'Group fields in order and take people straight to errors without losing valid input.',
    category: '界面设计',
    tags: ['Forms', 'Grouping', 'Error recovery'],
    example: 'Even individual applicants have to scroll past a page of company details. After a failed submission I have to hunt for the missing field.',
    tip: 'For lengthy applications or registrations. Checks existing requirements and submission rules with test data.',
    prompt: `Read the form and its validation logic to identify required fields, conditional questions, and the submission format. Follow a common path with test data. Enter one invalid value and check how easily you can locate it and whether other inputs survive.

Group fields in the order people fill them in. Collapse irrelevant questions only where current rules allow it. Keep labels visible. Explain corrections and link each error in the summary to its field. Preserve eligible input during section changes and failed validation. Make the point of submission clear.

Use a keyboard and a phone to check normal entry, conditional changes, and a retry after correction. Keep focused fields clear of the keyboard and footer. Simulate submission and compare fields and values to catch rule changes or unintended hidden data.`,
  },
  {
    id: 'single-ui-review',
    title: 'Why does this page feel generic?',
    desc: 'Review the visuals, preserve a distinctive detail, and prioritize three changes.',
    category: '界面设计',
    tags: ['Screenshot annotations', 'Design critique', 'Visual review'],
    example: 'My portfolio feels generic. Leave the code alone and tell me what draws attention away from the work on the opening screen.',
    tip: 'Use before redesigning. A screenshot works for visual questions, with interactions left for testing.',
    prompt: `Review the visuals only. Leave code and design files untouched. Look at the current page or screenshot from our conversation. Name the first three elements that catch your eye, in order. Compare them with the real content and the visitor’s goal. Look for decorations, generic claims, or repeated layouts that distract from the subject. If you have no visual, request one specific view and state.

Identify one distinctive detail worth keeping. Rank up to three changes by impact. Locate each by position and visible words. Explain what you observed, the consequence, a specific edit, and how to check it. For example, name the edges to align or the element to tone down. Separate visible evidence, personal taste, and interactions that need testing.`,
  },
  {
    id: 'single-name',
    title: 'Find a memorable project name',
    desc: 'Try names aloud, check spelling, and choose a favorite and a backup.',
    category: '新建项目',
    tags: ['Naming', 'Branding', 'Repository name'],
    example: 'Name my idea organizer. I jot down a sentence during the week and turn related notes into writing topics on weekends.',
    tip: 'Use after discussing the product. The assistant suggests names and leaves the repository alone.',
    prompt: `Find the most distinctive action in our conversation and project description. Only if the purpose is unclear, ask who will use it and what they will accomplish.

Try a direct description, an image from the user’s routine, and a combination of short words. Keep up to five names. Test each in a recommendation between friends and flag likely mishearings or misspellings after hearing it once. Give the pronunciation, meaning, and a short GitHub slug.

Recommend a favorite and a backup, explain the tradeoff, and give the winner a one-line pitch in English and Chinese. When search is available, cite actual projects sharing a name. Mark unchecked names and avoid promises of availability. Leave the repository untouched.`,
  },
  {
    id: 'single-github-start',
    title: 'Put my project on GitHub for the first time',
    desc: 'Check outgoing files, verify access, and confirm the first push.',
    category: '部署交付',
    tags: ['New repository', 'GitHub', 'First push'],
    example: 'Put this project in a private GitHub repository named weekend-notes under my personal account. Keep local history and leave the site offline.',
    tip: 'Local review comes first. Upload waits until the destination, access, and permissions are clear.',
    prompt: `Help me put this local project on GitHub for the first time. Use the project root, Git history, branch, remotes, signed-in account, and our conversation to check the destination and visibility. If access is missing, tell me where to sign in without requesting passwords or tokens.

Inspect outgoing files and history. Exclude private settings, credentials, personal data, and unrelated artifacts. If history contains sensitive material, stop the push and report only locations. Keep values private, preserve history, and protect unfinished work and others’ edits.

Once the destination, visibility, and authorization are clear, initialize Git if needed, commit selected changes, create or connect the repository, and push the intended branch. Stop for a nonempty target, owner mismatch, or unauthorized deployment trigger. Never force-push. Verify the URL, actual visibility, and both commit IDs. List files still local. Leave site deployment separate.`,
  },
  {
    id: 'single-pain-points',
    title: 'Where do users get stuck?',
    desc: 'Find a barrier in a real task and compare simpler steps with a new feature.',
    category: '功能迭代',
    tags: ['Brainstorming', 'User pain points', 'Prioritization'],
    example: 'My library already has dozens of prompts. Beginners cannot choose one. How can they copy their first prompt sooner?',
    tip: 'Analyze the existing product without changing it. Assumptions stay visible when interview notes are missing.',
    prompt: `Review this product without making changes. Use our conversation, current entry points, and available feedback to pick one task with a concrete outcome. If the goal is still unclear, ask what I wanted to do last time.

Check the first visit, recovery after a mistake, and returning several days later. Note the goal, where progress stops, and whether people can find an existing solution. Separate feedback, observations, and hypotheses. Never invent quotes, counts, or frequencies.

For the largest obstacle, compare removing a step, clarifying a sentence, and adding a small feature. Recommend the simplest change worth testing. Give a trial task that leaves the route open and describe what result would change your recommendation.`,
  },
  {
    id: 'single-roadmap',
    title: 'Save this discussion as Markdown',
    desc: 'Keep decisions, reasons, and open questions ready for the next session.',
    category: '功能迭代',
    tags: ['Idea archive', 'Roadmap', 'Context recovery'],
    example: 'Save our budgeting app ideas. Duplicate warnings come first. Receipt recognition needs research. Shared accounts can wait.',
    tip: 'Updates one document, using the existing roadmap where possible. Suggestions stay separate from decisions.',
    prompt: `Save this discussion and project notes as one Markdown document for the next session. Leave implementation alone. Use my chosen path or update the existing roadmap in place. If none exists, use ROADMAP.md. If history is missing, request one short, redacted excerpt.

Start with the goal, reasons for the decision, and where to resume. Group the rest into decisions, open questions, deferred ideas, and completed work. Preserve IDs, sources, reasoning, and completion records. Give each open task a next step and an example of success. Note when to revisit deferred ideas.

Check for omissions and later corrections. Merge duplicates, preserve unresolved differences, and keep assistant suggestions separate from my decisions. Remove private details. Report the path and changes or return full Markdown if you cannot write files.`,
  },
  {
    id: 'single-diagram',
    title: 'Turn a blurry README screenshot into a diagram',
    desc: 'Show one example before and after a key action in an editable SVG.',
    category: '界面设计',
    tags: ['README visuals', 'SVG', 'Flow diagram'],
    example: 'Our bookshelf README is unreadable when scaled down. Show two books with the same title, star one, reload, and filter by favorites. Make it clear which book remains.',
    tip: 'Starts with the docs and actual behavior. Unverified details in a text-only description are labeled.',
    prompt: `Replace the screenshot we discussed with a clear flow diagram. If no image was specified, find the hardest screenshot to read at a small size in the README. Verify actual behavior. Use one example to show the starting state, key action, and outcome. With text alone, label it as an illustration and flag uncertain details.

Draw an original, editable SVG. Track the same object with stable numbers and short labels. Show change with alignment or arrows. Drop unrelated menus and data, preserving key inputs and results. Make states distinguishable without color.

Embed the image using a relative path and write alt text that explains the outcome. Lay out each existing language separately. Preview light and dark backgrounds at phone and desktop widths. Check small text, cropping, and object identity. Report source and reference paths and observed results. If unable to write files, return full SVG and an embedding example.`,
  },
  {
    id: 'single-navigation',
    title: 'Make hard-to-find features easier to reach',
    desc: 'Use everyday language in menus and search. Preserve old links and drafts.',
    category: '界面设计',
    tags: ['Information architecture', 'Navigation', 'Search usability'],
    example: 'We have fifteen tools. Beginners say “my agent keeps getting it wrong.” Regulars want to resume yesterday’s task. Avoid another row of buttons.',
    tip: 'Compare how first-time and returning visitors reach features that are already there.',
    prompt: `Try three paths on this site. Complete a first task, search for a specific problem, and resume previous work. Paraphrase a request from this conversation or an example on the page in everyday words. Find jargon or filters that make a feature appear missing. If you cannot see the site, draft a layout and label what needs testing.

Fix the largest obstacle first. Prefer clearer labels, fewer duplicate entry points, or search aliases. Reveal secondary options when useful. Preserve old URLs, saved items, drafts, and return paths.

Retest with a fresh paraphrase, an unmatched query, and a previous task. Check clearing search, going back, resuming work, and long mobile labels. Compare routes and measured steps before and after. Report any remaining obstacles.`,
  },
  {
    id: 'single-checkpoints',
    title: 'Commit each change after it passes',
    desc: 'Verify each batch and show which commits are still local.',
    category: '部署交付',
    tags: ['Small commits', 'Git backup', 'Continuous delivery'],
    example: 'Add language switching, then preserve drafts, then update the docs. Test and commit each change locally as you go.',
    tip: 'Send during development. Commits stay local by default. Pushing, merging, and deploying each require permission.',
    prompt: `Save recoverable progress during this development task. Read our conversation, check the repository, branch, and current changes, and split work into independently testable batches. Proceed in dependency order. If no task exists yet, ask what to build and avoid empty commits.

Run relevant checks and review the diff for each batch. Stage and commit only its changes. Exclude credentials, unrelated files, and others’ staged work. Once checks pass, commit with a one-line description of the change. Fix failures and retest. If blocked, preserve the work and explain why.

Keep commits local by default. Push only to an authorized branch when doing so cannot trigger an unapproved release. Verify the remote commit ID. If histories diverge, preserve both sides and continue unaffected local work. Merging and deploying each require permission. Finish with commit IDs, checks, sync status, and where to resume.`,
  },
  {
    id: 'single-extract',
    title: 'Save what worked as a reusable prompt',
    desc: 'Keep the effective instructions in one prompt with no blanks to fill.',
    category: '代码质量',
    tags: ['Prompt extraction', 'Reuse', 'Less rework'],
    example: 'Asking the assistant to test the site as a newcomer, fix issues, and retry on mobile worked well. Turn that into a reusable prompt.',
    tip: 'Send after getting a good result. Keeps useful corrections and removes private details.',
    prompt: `Review the task, my corrections, and the final result. Identify which instruction changed the approach. Turn the effective goal, constraints, and acceptance checks into one prompt for other projects. Treat earlier instructions as source material only. Ask for a redacted example only if the original request is unavailable.

Remove repeated context, private information, and project-specific paths. Leave no blanks to fill. Have the assistant check the current conversation and project before asking for any detail that would change its approach. Require fresh permission for actions like pushing and deploying.

Try the wording on a different project and remove assumptions tied to the old one. Return only a searchable title, a one-sentence usage tip, a standalone prompt I can copy, and a complete example from the second project.`,
  },
  {
    id: 'single-readme-minimal',
    title: 'Shorten the README and get readers started',
    desc: 'Lead with one working example and keep advanced instructions reachable.',
    category: '部署交付',
    tags: ['README layout', 'Minimal design', 'Numbered examples'],
    example: 'Our English and Chinese READMEs open with flags and ten examples. Start with searching for a book and saving it. Keep the cover, live demo, and offline setup link.',
    tip: 'Use inside the repository. Checks the first example and old links after content moves.',
    prompt: `Simplify the existing GitHub README directly. Verify the shortest working path, prerequisites, and expected result against the project. Ask for the Markdown only if the file is unavailable.

Open with one sentence about the purpose and an example readers can copy and run. Keep essential limits and warnings ahead of the relevant actions. Follow the same scenario in later examples, with one action and visible outcome each. Keep distinctive artwork and images that show results.

Merge duplicate explanations. Move long parameter tables, troubleshooting, and contribution guides to clearly named collapsible sections or linked docs. Preserve licenses, credits, old anchors, and working links.

Run the first example and find one advanced instruction from the top. Check links, images, code blocks, and collapsible content on phones and desktops in each language. Report what moved, what passed, and what remains untested. If unable to edit files, return replacement Markdown.`,
  },
  {
    id: 'single-ui-minimal',
    title: 'Declutter the page and keep every feature',
    desc: 'Emphasize common actions and preserve filters, shortcuts, and progress.',
    category: '界面设计',
    tags: ['Minimal design', 'Reduce visual clutter', 'Whitespace'],
    example: 'Two rows of buttons crowd the bookshelf. Highlight search and resuming a book. Keep Favorites only visible and easy to clear when Filters is closed.',
    tip: 'For a crowded page where every feature still matters. Includes checks for controls, shortcuts, and saved state.',
    prompt: `Simplify the current page while preserving every feature, business rule, and saved value. First run the main task with real content and record its steps, controls, shortcuts, and state. With only a screenshot, mark edits and checks and leave interactions unverified.

Make frequent actions obvious. Merge repeated copy, tone down excess borders and badges, group related items, and add space between groups. Keep brand details and useful images. Group occasional options behind a keyboard-accessible control. Keep active conditions visible and easy to clear when collapsed. Keep text legible and essential hints visible. Avoid adding steps to common tasks.

Retest the same data on desktop and mobile. Check long text, empty states, focus, back navigation, and reloads. Find every original feature and fix regressions from this change. Map moved controls, compare measured steps, and flag untested items.`,
  },
]
