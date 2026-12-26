[简体中文](toolkit.md) · **English** · [Open the toolkit](https://iphsiibl.github.io/vibecue/?lang=en#tools)

# How to ask a coding agent to add favorites to a reading list

Pick the tool that fits your current problem. Fill in your details, copy the prompt, and send it to a coding assistant with access to your project. The examples follow one reading list through a few changes. **Already stuck fixing a bug? Start with the rescue kit.**

| What's happening? | Open this tool | Bring one detail |
| --- | --- | --- |
| I have an idea but can't explain what “done” means. | [Prompt enhancer](https://iphsiibl.github.io/vibecue/?lang=en#enhance) | An action and the result you expect |
| I want one small change without breaking anything else. | [Precision edits](https://iphsiibl.github.io/vibecue/?lang=en#scope) | What can change and what must keep working |
| My agent keeps trying the same failed fix. | [AI rescue kit](https://iphsiibl.github.io/vibecue/?lang=en#rescue) | How to reproduce the issue and what you've tried |
| I keep repeating how I want my agent to work. | [Agent presets](https://iphsiibl.github.io/vibecue/?lang=en#presets) | How you want it to make decisions, test, or report back |

## Turn “add favorites” into a testable request

Put the goal and a concrete example into the prompt enhancer. You can select several options. Pick only those relevant to this task. You can also send this example directly to your agent.

```text
Add favorites to the existing reading list. Readers can star a book and tap again to remove the star.
Save favorites in this browser only. Keep accounts and cloud sync out of scope.

Test with two books. Star The Odyssey, reload, and check that only The Odyssey has a star.
Remove the star and reload again. Neither book should have a star.
Tell me where I can try this myself.
```

## Fix just the tap behavior on mobile

Suppose favorites work, but tapping the star also opens the book details. Select the relevant limits in Precision edits and describe **the action that should change and the one that should stay the same**.

```text
Limit the change to how a book card handles clicks. On mobile, tapping the star should only
toggle the favorite. Tapping the title should still open the book details.
Preserve the card's appearance, saved favorites, and storage format. Keep the existing card.
Try both actions by touch, repeat with a keyboard, and report what actually happened.
```

## When stars still disappear after two attempted fixes

Pick the closest of the eight situations in the rescue kit. Replace the reproduction steps and earlier attempts below with what you actually observed. Keep guesses separate from facts.

```text
Pause edits. Open the reading list, star the first book, and reload. The star disappears.
We already changed the icon and then the click handler. The result was the same both times.

Reproduce this on a test list. Check whether the click saves the record, whether the page reads it
on reload, and whether the star matches the saved state. Leave existing favorites intact.
Report the first point where results diverge, the evidence, and a proposed next step.
If you can't reproduce the issue, tell me what you're missing.
```

Once the agent finds the cause, bring **the confirmed cause and original steps** into Precision edits. Repeat the same steps to check the fix.

## Choose how you want the agent to work

Pick one of eight Agent presets. Copy it on its own or use it with a tool, workflow, or the [design studio](https://iphsiibl.github.io/vibecue/?lang=en#design). Set a favorite as the default in this browser or skip the preset for a particular task. **Explicit task instructions take priority.** Even if you usually prefer independent implementation, the diagnostic request above asks the agent to wait before editing.

The toolkit assembles prompts locally in your browser without calling a model. Form entries stay in the current tab. Save a separate copy if you need it later, and remove secrets and personal details from logs before pasting.
