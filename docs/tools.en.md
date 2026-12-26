[简体中文](tools.md) · **English** · [Open the coding toolkit ↗](https://iphsiibl.github.io/vibecue/?lang=en#tools)

# 15 tools for common coding problems

Need to change one thing safely? Start with [Precision edits](https://iphsiibl.github.io/vibecue/?lang=en#scope). Switching chats? Save a [project record](https://iphsiibl.github.io/vibecue/?lang=en#memory). Unsure whether a feature actually works? Run through [Acceptance checks](https://iphsiibl.github.io/vibecue/?lang=en#acceptance).

**First visit?** Select **Try example** to see what the tool adds to the preview, then replace the example with your task. Choose **Copy prompt** and paste it into an assistant that can access your project. VibeCue builds prompts and estimates in your browser. Your coding agent handles project inspection, edits, and verification.

## Choose a tool by task

### Essentials

| What is happening? | Open | Try this first |
| --- | --- | --- |
| Repeated fixes leave the same bug | [AI rescue kit](https://iphsiibl.github.io/vibecue/?lang=en#rescue) | Pick the closest symptom. Include the original steps, attempts, and evidence of failure. |
| You have a rough request but no success criteria | [Prompt enhancer](https://iphsiibl.github.io/vibecue/?lang=en#enhance) | Paste the request and select **Clear goal** and **Check results**. Say explicitly if you want analysis only. |
| A small change could break unrelated features | [Precision edits](https://iphsiibl.github.io/vibecue/?lang=en#scope) | Separate what may change from what must stay intact. Include an example of each. |
| You keep repeating how you prefer to work | [Agent presets](https://iphsiibl.github.io/vibecue/?lang=en#presets) | Copy a preset or set it as the browser default. Choose **Off for this task** for an exception. |

### Planning & design

| What is happening? | Open | Try this first |
| --- | --- | --- |
| You are unsure what belongs in the first release | [Product interview](https://iphsiibl.github.io/vibecue/?lang=en#interview) | Choose **Rough idea** and **One at a time**. Have the agent ask about real use and finish with three acceptance examples. |
| An agent recommended a confusing technical change | [Tech decisions](https://iphsiibl.github.io/vibecue/?lang=en#decision) | Paste the redacted reply. Select **How urgent is it?** and **Can we simplify?** |
| A generic layout hides the primary action | [UI polish](https://iphsiibl.github.io/vibecue/?lang=en#polish) | Choose **Review only** and send a current screenshot alongside the prompt. To explore styles, try the [design studio](https://iphsiibl.github.io/vibecue/?lang=en#design). |
| Growth could put you over budget | [Cost planner](https://iphsiibl.github.io/vibecue/?lang=en#cost) | Set one currency and a monthly budget. Separate fixed, usage-based, and one-time charges. |

### Collaboration

Open [Projects](https://iphsiibl.github.io/vibecue/?lang=en#projects) on the homepage and import a past round into Project memory. Name the project and choose **Save snapshot** to keep all fields and the preset choice in this browser. Each save adds a new snapshot. You can undo a load. Clearing local data removes all snapshots. Export JSON to move the record between devices.

| What is happening? | Open | Try this first |
| --- | --- | --- |
| A new chat has forgotten a key decision | [Project memory](https://iphsiibl.github.io/vibecue/?lang=en#memory) | Pick **One-page handoff**. Record the goal, rejected approaches, evidence, and next step. |
| A long chat contains repeated logs | [Token optimizer](https://iphsiibl.github.io/vibecue/?lang=en#tokens) | Choose **Compress context**. Keep only relevant excerpts and compare character counts after folding. |
| Several agents want to edit the same file | [Agent teams](https://iphsiibl.github.io/vibecue/?lang=en#team) | Start with **Plan only**. Assign one writer to each shared file and name the integration owner. |
| You need a second design while preserving the first | [Git checkpoints](https://iphsiibl.github.io/vibecue/?lang=en#checkpoint) | Choose **Try a new version** and **Review and plan only**. Check whether the first design is saved before proceeding. |

### Quality & release

| What is happening? | Open | Try this first |
| --- | --- | --- |
| Small changes ripple across a working project | [Project health check](https://iphsiibl.github.io/vibecue/?lang=en#audit) | Select **Duplication** and **Maintainability**. Review the read-only evidence before choosing one fix. |
| A success message appears, but did the action work? | [Acceptance checks](https://iphsiibl.github.io/vibecue/?lang=en#acceptance) | Specify the starting state, action, and expected result. Look for evidence behind Verified, Partially verified, Unverified, and Failed. |
| A page works locally but returns 404 on reload | [Deployment guide](https://iphsiibl.github.io/vibecue/?lang=en#deploy) | Choose **Troubleshoot**, your platform, and **404 on reload**. Compare in-app navigation with a direct request. |

## Leave the next session a useful record

Imagine a podcast editor that occasionally drops the last sentence of a transcript. Open **Project memory** and select **One-page handoff**. These paths and observations are fictional examples.

| Field | Example |
| --- | --- |
| Goal and scope | Export this episode as TXT. Leave the caption editor unchanged. |
| Files and entry points | `src/export.js` builds the text. Export tests live in `tests/export.test.js`. |
| Rejected approaches | Renaming the download did not help. The last sentence was already missing from the preview. |
| Verification | Two sentences export correctly when both have end times. Remove the second end time and only the first sentence exports. Mobile untested. |
| Next step | Keep both sentences identical, vary only the final end time, and locate the first point where a line disappears. |

Choose the output that fits your next task.

- **Resume editing later.** Choose **Save project record** to download `VibeCue-context.json` with all project fields. Use **Load record** to restore it. Save before switching projects and keep a separate file for each.
- **Share a document.** Choose **Download Markdown** to get the selected document, such as `HANDOFF.md`. Selecting **Decision log** includes just the project name, decisions, and rejected approaches. You can also prepare `AGENTS.md`, `CLAUDE.md`, and other documents. A download leaves your repository untouched. Check existing instructions before merging.
- **Have a new agent verify the record.** Switch the preview from **Markdown** to **Prompt** and choose **Copy prompt**. The instructions ask the agent to check the current revision, flag stale claims, restate the goal, last checks, and next step, then propose a document diff for your approval.

## Shorten logs without losing evidence

In **Token optimizer**, choose **Compress context**. You can leave the source blank when using the prompt in the original conversation. For a new chat, select **Include the project record from this tab** and paste only the relevant redacted logs. Review the full record first. The option can include nonempty fields beyond those visible in the current Markdown preview.

```text
export: cue without end time
export: cue without end time
export: cue without end time
export: stopped
```

Select **Fold consecutive duplicate log lines**. The first three lines become `export: cue without end time ×3` and the final line stays intact. With no trailing newline, these four lines shrink from **102 to 47 source characters**. Folding applies only to consecutive identical lines when the result is shorter. Lines with different timestamps stay separate.

The sliders control reply length, decisions, edit scope, and verification. Reporting modes such as **Handoff** lock the scope to **Read only**. When ready to change code, start a separate **Incremental edits** task with **Minimal** scope and **Edge cases** verification.

VibeCue counts characters and folds logs locally. Your agent writes the actual summary. Instructions and optional project details increase the final prompt length. Check the model's usage report for actual token counts.

## Which monthly scenario exceeds the budget?

Open **Cost planner** and choose **Try example**. All prices, usage figures, and sources in this example are fictional. The monthly budget is 30 USD, hosting costs 12 USD a month, and a separate one-time expense costs 40 USD. The API charges 0.02 USD per unit of 1,000 tokens with 100 units free each month.

| Scenario | Units per month | API cost | Including hosting | Budget impact |
| --- | ---: | ---: | ---: | ---: |
| Small | 50 | 0 | 12 | 18 left |
| Typical | 600 | 10 | 22 | 8 left |
| Growth | 1,600 | 30 | 42 | 12 over |

Hosting is the largest typical expense at 12 USD. At growth volume, the API alone costs 30 USD. Check the average number of calls per episode before deciding whether to limit repeat transcriptions. One-time expenses stay separate.

- Match usage and pricing units. In this example, enter `600` for 600,000 tokens. Switching currency does not convert amounts.
- Leave an unknown price or usage figure blank. The report shows a known subtotal and flags missing data. A blank free allowance counts as zero. Expand **Price source and date** to record your basis. Account for tiered prices and taxes separately.
- **Copy report** saves the figures to your clipboard. **Copy prompt** includes the report and asks your agent to check omissions, budget warnings, and alternatives. The page neither fetches bills nor purchases services or enforces limits.

## Combine tools to recover the missing sentence

1. In **AI rescue kit**, choose **Same approach every time**. Supply the two inputs and ask where the line first disappears.
2. Take the confirmed evidence to **Precision edits**. If the export filter is responsible, limit changes to TXT export and preserve the editor and caption format.
3. Use **Acceptance checks** to inspect the downloaded file itself. Both sentences should appear exactly once and in order. Check that the original caption export stays unchanged. Mark unavailable device tests explicitly.
4. Record the observations in **Project memory**, save the JSON, and use **Token optimizer** to prepare the next handoff.

Project memory and Token optimizer share a record within this tab. Carry relevant conclusions into other tools manually. Save anything you need before closing the tab. Remove secrets, signed links, and personal information before pasting or exporting. Switching languages preserves your own text.

[Open the toolkit](https://iphsiibl.github.io/vibecue/?lang=en#tools) · [Try four essential tools on a reading list](toolkit.en.md) · [Frontend design examples](frontend.en.md)
