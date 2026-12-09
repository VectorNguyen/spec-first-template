---
name: clarify
description: "Scan a draft spec for gaps and ask up to 5 targeted questions, writing answers back into the spec."
when_to_use: "Use right after a spec is drafted, before planning, or when a spec has [NEEDS CLARIFICATION] markers."
argument-hint: "[specs/NNN-feature]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Clarify the spec in $ARGUMENTS (or the most recent specs/NNN-* folder if none is given).

1. Read the spec, docs/constitution.md, docs/DECISIONS.md and docs/glossary.md.
2. Walk the spec through specs/_template/clarify-checklist.md. For each area decide Clear / Partial / Missing (keep this map to yourself unless there is nothing to ask).
3. Ask at most 5 questions, ONE at a time, biggest impact first. Each question is multiple choice (2–4 options, your recommendation first) or a short answer.
4. After each answer, write it into the spec right away: fix the affected section and add a line under "Clarifications" with today's date. Remove the matching [NEEDS CLARIFICATION] marker.
5. Do not change acceptance criteria numbers that already exist; add new ones at the end.
6. Report what changed and whether the spec is ready for /plan.
