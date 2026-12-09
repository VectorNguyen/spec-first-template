---
name: analyze
description: "Read-only consistency check across spec, plan and tasks before any code is written."
when_to_use: "Use after tasks.md is written and before building, or when the user asks whether the spec, plan and tasks agree."
argument-hint: "[specs/NNN-feature]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Analyze $ARGUMENTS. This command is READ-ONLY: do not modify any file.

Read spec.md, plan.md, tasks.md, docs/constitution.md, docs/DECISIONS.md and docs/glossary.md, then report in a table (ID, severity, where, finding, suggested fix):

- Coverage: acceptance criteria with no task; tasks that map to no criterion.
- Constitution: anything breaking a MUST principle (always CRITICAL).
- Decisions: anything contradicting an agreed decision.
- Inconsistency: the same thing named differently (or differently from docs/glossary.md), conflicting numbers, tasks in the wrong order.
- Ambiguity: vague words with no measure ("fast", "secure", "simple"); leftover [NEEDS CLARIFICATION] or TODO.
- Duplication: near-identical requirements or tasks.

Severity: CRITICAL (blocks build) · HIGH · MEDIUM · LOW. End with the counts, whether it is safe to start /build, and offer to apply the fixes only if I approve.
