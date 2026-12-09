---
name: verify
description: "Prove every acceptance criterion in the running app, update verification.md, and append tasks for anything still missing."
when_to_use: "Use after an issue or feature is built, before saying it is done, or when the user asks to test or verify."
argument-hint: "[specs/NNN-feature or #issue]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Verify $ARGUMENTS.

1. Start the app locally (or use the preview URL). Using Playwright or a real browser at phone size (390×844) and desktop size, run: the happy path, each error path, and each role, for every acceptance criterion in scope. Check that data really persists.
2. On any failure or console error, find the root cause before changing code. Do not guess and retry.
3. Update verification.md: each AC gets how it was proven, ✅/❌/⏳, the date and the evidence. ⏳ needs a reason.
4. Converge: compare the code with spec.md, plan.md and tasks.md. For anything not yet met, append a task under "Phase N: Convergence" in tasks.md. Never edit the spec or plan to match the code, and never rewrite existing tasks.
5. Run node scripts/check-ac.mjs and report its output.
6. Report a table AC | result | evidence. Do not say "done" unless every P1 criterion is ✅.
