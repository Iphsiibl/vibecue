// Tips stay in the UI. When switching chats, include a short handoff from the previous step.
export const flows = [
  {
    id: 'mvp',
    title: 'Build an MVP from scratch',
    desc: 'Turn an idea into a working first release. Test the core task and decide what comes next.',
    category: '新建项目',
    tags: ['Requirements', 'Prototype', 'MVP'],
    example: 'Build a local income tracker for freelancers. Enter an amount and a client, see monthly totals, and keep the records after a refresh.',
    steps: [
      {
        title: 'Define the scope',
        tip: 'Describe who will use it, when, and the one thing they need to accomplish. The tech stack can wait.',
        prompt: `Narrow this idea to a first release one person can try in a few minutes. Hold off on coding.
Describe the user, trigger, and observable outcome in one sentence. Map the shortest path to that outcome. Separate essentials from work that can wait for the next release.
Give three acceptance examples covering normal use, no data, and a user mistake. Specify the starting state, action, and expected result for each.
Ask up to two questions only if the answers would change the core flow or how data is saved. Label other assumptions and finish with a short scope checklist.`,
      },
      {
        title: 'Choose an approach',
        tip: 'Include the scope and acceptance examples. For an existing project, add the entry point or start command.',
        prompt: `Plan the shortest path from input to result within the agreed scope. Read only the project guidance, dependency list, and relevant entry points. For an empty project, choose a low-maintenance approach suited to the target environment.
Trace how one input gets validated, stored, and displayed. Identify the decision most likely to cause rework and the cheapest way to test it.
Propose two or three small changes in order. Name the files, visible outcome, and verification method for each. Reuse existing components and dependencies where possible and justify additions. Deliver the plan before editing any files.`,
      },
      {
        title: 'Build the core flow',
        tip: 'Use this once the plan looks feasible. Include a realistic input with sensitive details removed.',
        prompt: `Implement the main use case from the agreed plan. Inspect the working tree first and preserve uncommitted work. Test the riskiest assumption early. Trace one concrete input through the UI, business rules, and actual data destination.
Edit only files needed for this path. If an external service needs a mock, isolate it at the call boundary. Mark what remains disconnected and keep mock results separate from live verification.
Start the project and complete the core task. Report only the start command, sample input, observed output, and any gaps. If you cannot run it, explain why and give the shortest steps to verify it.`,
      },
      {
        title: 'Cover edge cases',
        tip: 'List anything that broke in the main flow or confused you on your first try.',
        prompt: `Check the implementation against the first release's acceptance examples. Address anything blocking the core task first. Then test empty data, invalid input, and retrying after failure. If data should persist, check it after a refresh or restart.
Reproduce each gap and fix only what affects acceptance. Give users a clear recovery action and preserve their input. Add a test that catches a violation of the business rule most likely to regress.
Rerun affected checks. Return a compact checklist of observed results, evidence of failures or reasons for skipped checks, and any trade-offs that still need a decision.`,
      },
      {
        title: 'Plan the next release',
        tip: 'Try it yourself. If you saw a first-time user get stuck, describe what happened.',
        prompt: `Review the first release as a new user. Follow the instructions to launch it and complete one core task with isolated test data. Keep existing user data intact. Fill any gaps in the existing setup, trial, or data storage instructions.
Summarize what works, what remains blocked, and what is unverified, with brief evidence. If feedback is available, choose one change that directly improves the core task. Write a follow-up request with current and desired behavior, what must stay intact, and one acceptance example.
If no feedback exists, suggest one concrete observation to make during a trial. Never invent feedback. Leave implementation for the next round.`,
      },
    ],
  },
  {
    id: 'feature',
    title: 'Extend an existing app',
    desc: 'Trace the code, scope a new feature, then test it alongside the behavior users rely on.',
    category: '功能迭代',
    tags: ['New feature', 'Impact analysis', 'Regression tests'],
    example: 'Add a customer filter to the order list. Combine it with the date filter and keep the date range when the customer filter is cleared.',
    steps: [
      {
        title: 'Define the change',
        tip: 'Describe what happens today, what should change, and one behavior you need to preserve.',
        prompt: `Translate this request into specific changes to existing behavior. Check the relevant page or entry point and nearby tests for similar cases. Label anything you cannot verify as an assumption.
Make a three-row before-and-after comparison for the new use case, an existing use case, and one edge case. Use concrete inputs and outputs. If the new and old rules conflict, identify the decision I need to make.
Leave the code untouched. Finish with what changes, what stays the same, and what is outside this task.`,
      },
      {
        title: 'Trace the impact',
        tip: 'Include the behavior comparison and the path to a similar feature if you know one.',
        prompt: `Trace one real action from its entry point through state updates, data reads and writes, and rendering. Search by symbol and expand only the definitions and callers that affect a decision.
Name the key files and functions, similar code to reuse, the smallest change points, and existing entry points at risk. If an interface or storage format changes, explain how older data and callers will keep working.
Order the plan by dependency. Provide one check per change and flag modules that can stay untouched. Do not edit code yet.`,
      },
      {
        title: 'Add the feature',
        tip: 'Include the affected areas and examples. For data migrations, establish compatibility and recovery steps first.',
        prompt: `Implement the agreed behavior and plan. Review outstanding edits and record the baseline for the most relevant existing tests. Add a case for the new behavior using current test tools and confirm it fails for the expected reason before changing the implementation. If there is no harness, document repeatable manual steps and the baseline.
Follow the surrounding code and make the smallest change that passes the new case. Preserve public interfaces and defaults for older data. Skip unrelated moves, formatting changes, and new frameworks.
Rerun new and existing cases. Report only behavior changes, key files, and observed results. If a scope conflict emerges, preserve completed work and explain the conflict and options.`,
      },
      {
        title: 'Check for regressions',
        tip: 'Attach the changed files or diff. List any new ideas separately at the end.',
        prompt: `Review this change against the new, existing, and edge cases. Test old and new features together, then check state after undoing or retrying an action. Exercise at least one other caller of shared logic.
For a regression introduced here, capture a reproducible example, apply a focused fix, and retest. Record pre-existing issues separately. Update affected usage instructions following project conventions.
Deliver a short acceptance report with passed, failed, and skipped checks. Turn extra requests into a separate follow-up task that preserves the constraints just verified. Keep those requests outside this change.`,
      },
    ],
  },
  {
    id: 'debug',
    title: 'Find and fix a bug',
    desc: 'Reproduce a failure, isolate its cause with evidence, and verify the fix against nearby cases.',
    category: '调试修复',
    tags: ['Debugging', 'Root cause', 'Regression tests'],
    example: 'On a slow network, tapping Save twice quickly creates duplicate entries. A single action should create just one record.',
    steps: [
      {
        title: 'Reproduce the bug',
        tip: 'Share expected and actual results, the environment, and minimal steps. Remove tokens and personal data from logs.',
        prompt: `Try to reproduce the failure before editing application logic. Capture the trigger, shortest steps, expected result, and actual result. Read only relevant error excerpts and entry points. Use isolated test data to avoid real charges, emails, or production writes.
Find a working control case that differs by just one condition if possible. For intermittent failures, count both attempts and failures.
Give a command or steps I can replay and the results you observed. If the bug does not reproduce, specify the smallest missing detail or next observation point. Keep hypotheses separate from confirmed causes.`,
      },
      {
        title: 'Isolate the cause',
        tip: 'Include failing and passing inputs, or the first relevant stack trace and how often it occurs.',
        prompt: `Trace the reproduction to the first point where the data diverges from expectations. Compare the failing and working paths there. Propose up to two explanations and an observation that would rule out each one.
Run the cheapest experiment that best distinguishes them first. Keep temporary instrumentation in the test environment and remove any logging added for this investigation. Show only evidence that affects the conclusion.
Identify the trigger, earliest fault, how it reaches the user, and the rule a fix must restore. If evidence is insufficient, state what to capture next. Leave the implementation unchanged.`,
      },
      {
        title: 'Apply a focused fix',
        tip: 'Use this once evidence supports the cause. Include the failing steps and the rule the fix must restore.',
        prompt: `Check that repeatable evidence supports the diagnosis. If the cause is uncertain, stop after an experiment that distinguishes the hypotheses. Avoid speculative fixes.
Turn the minimal reproduction into a regression test and confirm the old implementation fails for this reason. Without suitable tooling, keep a repeatable script or manual record. Fix the earliest violation of the rule while preserving normal behavior and error handling. Avoid hiding the problem with fixed delays, swallowed exceptions, or disabled checks.
Run the original failure and working control. Report before-and-after results, the change location, and why similar inputs should now work.`,
      },
      {
        title: 'Verify the fix',
        tip: 'Share the diff and test results. For intermittent issues, keep the same network or timing conditions.',
        prompt: `Review the patch as a maintainer seeing it for the first time. Replay the original conditions, vary one nearby input or condition, then exercise another normal path through shared code. For intermittent issues, report failures and attempts before and after under comparable conditions. One successful run is inconclusive.
Check for leftover logs, debug flags, and unrelated edits. Verify that the regression test catches the original fault. Resolve only omissions introduced in this change.
Return a brief issue update covering reproduction, cause, fix, verification evidence, and residual risk. If failures remain, identify the smallest starting point for further investigation.`,
      },
    ],
  },
]
