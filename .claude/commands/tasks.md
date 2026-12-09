---
description: Phase 3. Break the approved plan into small, verifiable tasks grouped by user story.
argument-hint: [specs/NNN-feature]
---
Create tasks.md for $ARGUMENTS from its approved spec.md and plan.md.

1. Copy specs/_template/tasks.md into the feature folder.
2. Phases: Setup → Foundations (blocks everything) → one phase per user story in priority order (P1 first, marked MVP).
3. Every task: ID (T001…), [P] if it can run in parallel, [USn], the AC IDs it covers, the files, and how it is verified. For each criterion, the test task comes before the implementation task.
4. Every acceptance criterion must appear in at least one task. List any that do not.
5. Copy specs/_template/verification.md into the folder with one row per AC.
6. Then run the /analyze check and show me its report. Do not create GitHub issues until I approve; when I do, draft them with .github/ISSUE_TEMPLATE/task.yml and show me the drafts first.
