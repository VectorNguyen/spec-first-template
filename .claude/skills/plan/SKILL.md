---
name: plan
description: "Write the technical plan for an approved spec: approaches, architecture, data model, interfaces, risks. No code, no issues."
when_to_use: "Use when the user approves a spec and asks how to build it, or asks for a plan."
argument-hint: "[specs/NNN-feature] [stack notes]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Write the plan for $ARGUMENTS.

1. Refuse if spec.md is not marked Approved or still has [NEEDS CLARIFICATION] markers that are not explicitly deferred; tell me what is missing.
2. Read the spec, docs/constitution.md, docs/DECISIONS.md, docs/LESSONS.md, and scan the code for things to reuse.
3. Copy specs/_template/plan.md into the feature folder and fill it in: constitution check, 2–3 approaches with the one you recommend, architecture, data model with access rules, interfaces with error cases, reuse list, risks, and setup I must provide (names only, never secret values).
4. Any constitution conflict is a blocker: fix the plan or propose a decision for docs/DECISIONS.md.
5. Stop and wait for my review. Suggest /critique (independent review) before I approve, then /tasks.
