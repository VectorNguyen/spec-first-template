---
name: quick
description: "Quick track for a bug or a small change: short bugfix note or new criteria, failing test, fix, verify, one PR."
when_to_use: "Use when the user reports a bug or asks for a small change with no new screen, data, role or decision."
argument-hint: "<bug or small change> [#issue]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Quick track for: $ARGUMENTS

1. Check it qualifies (docs/workflow.md, "Choose a track"): no new screen, no new data or role, no change to an agreed decision, about a day of work. If it does not qualify, say why and suggest /grill instead. Stop.
2. Read AGENTS.md and the files it lists. Print the session check.
3. For a bug: copy specs/_template/bugfix.md into the folder of the spec it breaks (or specs/NNN-<slug>/ if none) and fill in current, expected and unchanged behaviour. Find the root cause by tracing, not guessing.
   For a small change: add the new acceptance criteria (next free AC numbers) to the existing spec, with a changelog line, and show them to me. Wait for my OK.
4. Write the failing test first, then the fix. Add a test for each "unchanged behaviour" item.
5. Run the checks in docs/verification.md, update verification.md, and open the PR with the template.
6. If the mistake could happen again, add it to docs/LESSONS.md.
