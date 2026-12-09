---
description: Phase 6. Prove every acceptance criterion in the running app and list what is still missing.
argument-hint: [specs/NNN-feature or #issue]
---
Verify $ARGUMENTS.

1. Start the app locally (or use the preview URL). Using Playwright or a real browser at phone size (390×844) and desktop size, run: the happy path, each error path, and each role, for every acceptance criterion in scope. Check that data really persists.
2. On any failure or console error, find the root cause before changing code. Do not guess and retry.
3. Update verification.md: each AC gets how it was proven, ✅/❌/⏳, the date and the evidence. ⏳ needs a reason.
4. Converge: compare the code with spec.md, plan.md and tasks.md. For anything not yet met, append a task under "Phase N: Convergence" in tasks.md. Never edit the spec or plan to match the code, and never rewrite existing tasks.
5. Run node scripts/check-ac.mjs and report its output.
6. Report a table AC | result | evidence. Do not say "done" unless every P1 criterion is ✅.
