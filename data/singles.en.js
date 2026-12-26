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
]
