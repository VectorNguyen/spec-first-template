# Decision log

> Why we chose A over B, so the next AI session (or teammate) does not quietly undo it.
> **Never edit or delete an old entry.** To change a decision, add a new one that says "Replaces Dxx" and mark the old one "Replaced by Dyy".
> Status: **Agreed** · **Needs team decision** · **Replaced by Dyy**

## How to add one

Copy the block, use the next number, and add it in the same PR as the change it affects.

```markdown
## Dxx: <short title> (Agreed, YYYY-MM-DD, @who-decided)
- **Context:** what problem forced a choice.
- **Decision:** what we will do.
- **Rejected:** the alternatives and why not.
- **Affects:** specs, files or AC IDs this touches.
```

---

## D01: Spec-first workflow with human gates (Agreed, YYYY-MM-DD)
- **Context:** AI agents build fast but drift from what was agreed.
- **Decision:** follow `docs/workflow.md`; no code before an approved spec; one issue per branch, per AI session, per PR.
- **Rejected:** free-form prompting per feature (too much rework); heavy tooling (too much setup for a small team).
- **Affects:** every feature.

## D02: Progress lives on GitHub, decisions and lessons live in files (Agreed, YYYY-MM-DD)
- **Context:** the team needs to see who is doing what, and the AI needs stable rules every session.
- **Decision:** status and ownership on Issues and the Project board; what changed in each PR description; decisions in this file; mistakes in `docs/LESSONS.md`.
- **Rejected:** a hand-maintained `progress.md` (goes stale, merge conflicts between teammates).
- **Affects:** `.github/pull_request_template.md`, `AGENTS.md`.

## D03: Two tracks, grilling before specs, independent critique, automatic checks (Agreed, YYYY-MM-DD)
- **Context:** the full process is too heavy for small fixes, and an AI reviewing its own plan tends to approve it.
- **Decision:** a quick track for bugs and small changes; `/grill` before every full-track spec; `/critique` by a fresh agent before a plan is approved; shared terms in `docs/glossary.md`; Claude Code hooks run checks after edits and before "done".
- **Rejected:** one process for every change (people skip it); a team of many specialised AI roles (too heavy for a small team).
- **Affects:** `docs/workflow.md`, `.claude/commands/`, `.claude/settings.json`.

## D04: Steps are skills, and AGENTS.md routes requests (Agreed, YYYY-MM-DD)
- **Context:** slash commands only ran when someone remembered to type them, so people skipped steps.
- **Decision:** every step is a skill in `.claude/skills/<name>/SKILL.md` that the agent can load on its own; `AGENTS.md` has a routing table from the kind of request to the first step, and the agent must stop at every gate.
- **Rejected:** keeping `.claude/commands/` only (manual); an agent that runs all phases without gates (loses human control).
- **Affects:** `AGENTS.md`, `.claude/skills/`, `docs/workflow.md`, README.

## D05: Onboard, spike and retro skills (Agreed, YYYY-MM-DD)
- **Context:** the workflow assumed a new project, had no way to answer questions that need an experiment, and let the lessons file grow without limit.
- **Decision:** `onboard` drafts the constitution, glossary and problem list from an existing codebase without changing code; `spike` runs time-boxed throwaway experiments whose findings go to `research.md`; `retro` after each milestone promotes repeated lessons into rules or checks and archives obsolete ones.
- **Rejected:** writing specs for every existing feature during onboarding (too slow, invents requirements); keeping spike code (it was never reviewed or tested).
- **Affects:** `.claude/skills/`, `AGENTS.md`, `docs/workflow.md`, `docs/LESSONS.md`, `scripts/check-ac.mjs`.

## D06: Machine-checked PR rules, a design step, a stack guide, and MCP over browser automation (Agreed, YYYY-MM-DD)
- **Context:** rules written only in files were skipped by people and agents; design had no concrete step; stacks were chosen by habit; agents spent many steps and tokens clicking through websites.
- **Decision:** CI fails a PR without a linked issue or evidence, with an edited past decision, or with a committed secret; a `design` skill builds on UI UX Pro Max and the Figma or Stitch MCP; a `stack` skill sizes the project (L1–L4) from `docs/stack-guide.md`; `docs/tools.md` lists MCP servers and CLIs to connect, and agents prefer them over browser automation.
- **Rejected:** writing our own design rule library (UI UX Pro Max already covers it); one fixed stack for every project (wrong for both prototypes and production).
- **Affects:** `.github/workflows/pr-rules.yml`, `scripts/`, `.claude/skills/design`, `.claude/skills/stack`, `docs/tools.md`, `docs/stack-guide.md`, `AGENTS.md`, `docs/workflow.md`, README.
