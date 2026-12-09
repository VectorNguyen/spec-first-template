---
name: build
description: "Implement one GitHub issue test-first on its own branch and open a PR with the template filled in."
when_to_use: "Use when the user asks to implement, code or work on a specific issue or task."
argument-hint: "#<issue number>"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Implement issue $ARGUMENTS. This session handles this issue only.

1. Read AGENTS.md and every file its section 1 lists, plus the issue and its feature folder. Print the session check.
2. Create branch feat/<issue>-<slug> (or fix/…) from an up-to-date main.
3. Before creating anything new, search the code for components, hooks, services and utilities to reuse.
4. For each acceptance criterion in the issue: write the failing test, run it and show it fails, implement, run it and show it passes, then refactor.
5. No hard-coded data in place of real persistence. No weakened tests. Stay inside the issue's scope; note other problems under "Follow-ups".
6. Run the checks from docs/verification.md for this kind of change. Update the feature's verification.md rows for the criteria you covered.
7. If I settled a new rule, add it to docs/DECISIONS.md. If you made a mistake that cost time, add it to docs/LESSONS.md.
8. Commit, push and open the PR with .github/pull_request_template.md filled in completely. Then stop; I review and merge.
