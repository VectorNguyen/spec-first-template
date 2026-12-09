---
description: Phase 1. Discover and write the spec for a feature, one question at a time. No code.
argument-hint: <feature or product idea>
---
Run Phase 1 of docs/workflow.md for: $ARGUMENTS

1. Read AGENTS.md, docs/constitution.md, docs/DECISIONS.md, docs/LESSONS.md and the existing code that relates to this idea. Print the session check.
2. Ask me ONE important question at a time. Give 2–3 options with trade-offs and say which you recommend. Cover: who uses it and why, main flows, roles and permissions, data and its states, conflicts, edge cases, and what is NOT in the MVP.
3. Do not write code, create source files or create issues.
4. When I have answered, pick the next free number NNN in specs/ and copy specs/_template/spec.md to specs/NNN-<slug>/spec.md. Fill it in: user stories ranked P1/P2/P3 (each testable on its own) and acceptance criteria AC-01, AC-02… in "WHEN … THE SYSTEM SHALL …" or "Given/When/Then" form. Mark anything still unknown as [NEEDS CLARIFICATION: …].
5. If I settled a rule that applies beyond this feature, propose an entry for docs/DECISIONS.md.
6. Stop and ask me to review the spec. Suggest /clarify next.
