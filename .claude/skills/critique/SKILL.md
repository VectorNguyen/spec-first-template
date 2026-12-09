---
name: critique
description: "Independent adversarial review of a spec or plan by a fresh subagent that has not seen the conversation: pre-mortem, hidden assumptions, simpler alternative. Read-only."
when_to_use: "Use before the user approves a plan (and for big specs), or when they ask to challenge, stress-test or review a plan."
argument-hint: "[specs/NNN-feature] [spec|plan]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Critique $ARGUMENTS (default: the plan of the most recent specs/NNN-* folder; use the spec if there is no plan yet).

Why a fresh agent: the session that wrote a plan tends to defend it. The reviewer must judge only what is written in the files.

1. Start ONE subagent (Task/Agent tool) with a self-contained prompt. Give it file paths only, never a summary of this chat: the feature's spec.md and plan.md (and tasks.md if it exists), docs/constitution.md, docs/DECISIONS.md, docs/LESSONS.md, docs/glossary.md. If no subagent tool exists, tell me to run this command in a new session instead, and stop.
2. Tell the subagent to act as a skeptical senior engineer and product owner, read-only, and to report:
   - **Pre-mortem:** "It is three months later and this feature failed. Give the 5 most likely reasons, most likely first."
   - **Hidden assumptions:** things the plan takes for granted that nobody confirmed (users, data volume, network, third-party limits, cost).
   - **Simpler alternative:** one way to deliver the P1 stories with clearly less work or risk, if one exists.
   - **Gaps:** acceptance criteria that cannot be tested as written; flows with no error, empty or permission case; terms that differ from the glossary.
   - **Conflicts:** anything against the constitution (always critical), a decision, or a lesson.
   Each finding: severity (CRITICAL / HIGH / MEDIUM / LOW), where (file and section), why it matters, the smallest fix. No praise, no restating the plan.
3. Show me the subagent's findings as they are, then add your own one-line view on each (agree / disagree and why). Do not edit any file.
4. Ask which findings to act on. Accepted fixes go into the spec or plan; accepted trade-offs go into docs/DECISIONS.md; anything we chose not to fix is listed under "Risks" in plan.md.
