[简体中文](playbook.md) · **English**

# From your first prompt to the next feature

Use a **standalone prompt** to add a test, explain an error, or review a change. Choose a **workflow** when each step depends on the last, such as adding a feature to an existing app. Copy one step at a time into your coding assistant and check the result before continuing.

This walkthrough adds favorites to a reading list. The file names and test results are examples. Replace them with evidence from your own project.

![Use a workflow for dependent steps or a standalone prompt for a single task](images/en/choose.svg)

## 1. Describe something you can try

Give the task a name you can find later, such as “Bookshelf · Keep favorites after a refresh.” Open the [MVP workflow](https://iphsiibl.github.io/vibecue/?lang=en#mvp) and add this to the first step.

```text
Readers can mark a book as a favorite and click again to remove it.
Refreshing the page should preserve their last choice.
Start in src/books/. Reuse local storage. Leave accounts and cloud sync out of scope.
Test with two books that have the same title but different IDs.
Marking one as a favorite must leave the other book’s label and state unchanged.
```

That last check catches a design mistake early. If the app stores favorites by title, both books will change together. A concrete edge case can do more than a long list of implementation instructions. See [OpenAI’s guide to prompting Codex](https://learn.chatgpt.com/docs/prompting#prompting-codex).

## 2. Fill in the gaps

If your assistant can read the repository, point it to the entry point and mention decisions it cannot infer from the code. If it cannot see the files, paste the relevant function, its call site, and a sample input.

For a failed run, include the command, the first useful error, and a few surrounding lines. Remove secrets and personal data first. See [Claude Code best practices](https://code.claude.com/docs/en/best-practices#tell-claude-what-it-cant-see) and [OpenAI’s guidance on trimming tool output](https://developers.openai.com/cookbook/examples/codex/codex_prompting_guide#tool-response-truncation).

## 3. Ask for evidence

Append this to an implementation step or send it on its own to check an existing change.

```text
Use the project’s existing tests to check adding a favorite, removing it, and refreshing.
For both books with the same title, compare expected and observed results.
If you can only run unit tests, list the browser behaviors you could not verify
and give me the shortest steps to check them.
Review the diff for changes to sorting, the storage format, or project dependencies.
```

Try **favorite → refresh → remove → refresh** yourself. If the favorite returns after the second refresh, paste that sequence into the [debugging workflow](https://iphsiibl.github.io/vibecue/?lang=en#debug). Keep the case as a regression test for future storage changes. See [how to give Claude Code a check to run](https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run).

## 4. Hand off a short summary

![Keep the goal, constraints, files, decisions, checks, and next action. Leave out repeated logs.](images/en/handoff.svg)

In the same conversation, continue with the next step. Before switching sessions or assistants, use the [handoff prompt](https://iphsiibl.github.io/vibecue/?lang=en#single-handoff) to summarize progress. Ask the next assistant to check the summary against the current code and test records before picking up the remaining work.

```text
[Goal] Adding or removing a favorite survives a refresh.
[Decision] Identify books by ID and reuse local storage.
[Files] src/books/favorites.ts and its adjacent tests.
[Verified] The unit test for toggling two same-title books independently passed.
[Pending] Check persistence after a browser refresh. Start here.
```

Keep only facts that affect the next step. Leave full logs where they are and mark skipped checks as “not run.” See [OpenAI’s guide to iterating on development workflows](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex).

## 5. Specify what changes and what stays

Once the first version passes its checks, send this follow-up in the same conversation or take it into the [feature workflow](https://iphsiibl.github.io/vibecue/?lang=en#feature) with your handoff.

```text
Add a “Favorites only” toggle. Leave it off by default.
When enabled, show only favorite books. Keep existing favorites, sort order, and title search.
The toggle and search must work together.

Mark books A and B as favorites. Search for A, then enable the toggle. Only A should appear.
Remove A from favorites. The list should show an empty state.
Clear the search. Only B should appear.

Reuse the existing favorites data. Add a test for this sequence, then rerun
the refresh and duplicate-title checks.
```
