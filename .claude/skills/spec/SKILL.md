---
name: spec
description: "Turn agreed decisions into specs/NNN-feature/spec.md with ranked user stories and numbered acceptance criteria. No code."
when_to_use: "Use after a grilling session, or when the user asks to write or update a spec."
argument-hint: "<feature or product idea>"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Write the spec for: $ARGUMENTS

1. Read AGENTS.md, docs/constitution.md, docs/DECISIONS.md, docs/LESSONS.md, docs/glossary.md and the code that relates to this idea. Print the session check.
2. If this conversation has no /grill summary yet, run the /grill rules first: one question at a time, each with your recommended answer; never ask what you can look up.
3. Do not write code, create source files or create issues.
4. Pick the next free number NNN in specs/ and copy specs/_template/spec.md to specs/NNN-<slug>/spec.md. Fill it in from the agreed decisions: user stories ranked P1/P2/P3 (each testable on its own) and acceptance criteria AC-01, AC-02… in "WHEN … THE SYSTEM SHALL …" or "Given/When/Then" form. Use the glossary's terms only. Mark anything still unknown as [NEEDS CLARIFICATION: …].
5. Add new terms to docs/glossary.md. Propose entries for docs/DECISIONS.md for rules that apply beyond this feature.
6. Stop and ask me to review the spec. Suggest /clarify next.
