# AGENTS.md: rules for AI coding agents

> Read this file first in every session. It is a map, not an encyclopedia: details live in the linked files.
> Keep it under 150 lines.

## 1. Start of every session (mandatory)

Before writing or changing any code, read these files **with your tools, in this session**:

1. `docs/constitution.md`: project principles, stack and structure.
2. `docs/DECISIONS.md`: decisions in force. A newer decision that says "Replaces Dxx" wins over Dxx.
3. `docs/LESSONS.md`: mistakes made before and the rule that prevents each one.
4. `docs/glossary.md`: the only names to use for things, in specs, code and UI.
5. The issue you are working on, and the feature folder it points to (`specs/NNN-feature/`).

Then start your first reply with:

> **Session check**
> - Read: (exact paths you opened)
> - Decisions that apply: (IDs, or "none")
> - Lessons that apply: (IDs, or "none")
> - Issue / criteria: (#issue, AC IDs)
> - Files I plan to change: (paths; mark new files as new)

Memory of an earlier chat does not count as reading. If a file is missing, say so; never invent its content.

## 2. Route every request

You do not wait for the user to name a step. Decide where the request belongs, say it in one line ("This is a new feature, so I'll start by grilling you."), and follow that skill. Skills live in `.claude/skills/<name>/SKILL.md`; Claude Code loads them automatically, other agents read that file and follow it.

| The user… | Start with | Then |
|---|---|---|
| Adds this template to a repo that already has code (constitution still unfilled) | `onboard` | gate, then the row that fits the next request |
| Brings a new product idea or feature, or "I want to build / add …" | `grill` (docs mode if code already exists for it) | `spec` → `clarify` → gate |
| Hits a question only an experiment can answer (during grill or plan) | `spike` (after the user OKs the time box) | back to where you were |
| Reports a bug, or asks for a small change (no new screen, data, role or decision) | `quick` | gate: PR review |
| Approves a spec, and `docs/constitution.md` has no tech stack yet | `stack` | gate → `design` or `plan` |
| Approves a spec with screens (stack settled) | `design` | gate → `plan` |
| Approves a spec without screens, or approves the design | `plan` | `critique` → gate |
| Asks which database, framework or language to use | `stack` | gate |
| Approves a plan | `tasks` | `analyze` → gate → draft issues → gate |
| Points to an issue, or says "build / implement #12" | `build` | `verify` → PR |
| Says a feature is ready, or asks to release | `verify` if not done | `ship` |
| Settles a rule, or you made a costly mistake | `log` | continue |
| Finishes a milestone or release, or `docs/LESSONS.md` has grown long | `retro` | gate: approve the diff |
| Asks a question, wants an explanation or a review | answer it | no workflow, no files |

Rules for routing:
- **Stop at every gate** and ask the user to approve before the next step. Never chain past a gate on your own.
- **Never skip a step** because the request "looks small", except through the quick track and its criteria in `docs/workflow.md`. If a quick change grows, say so and switch to the full track.
- **Check where the work already is.** If `specs/NNN-…/spec.md` exists and is approved, do not grill again; continue from the next missing artifact.
- If you are unsure which row fits, ask the user one question.
- The user can always jump to a step directly with `/name`. Respect it, but say which earlier gate is missing.

## 3. Hard rules

1. **No spec, no code.** Do not write product code for a feature whose `spec.md` is not approved.
2. **Ask, don't guess.** If the spec, design and code disagree, or a business rule is unclear, stop and ask. Mark gaps in the spec as `[NEEDS CLARIFICATION: …]`.
3. **One issue = one branch = one PR.** Branch names: `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<slug>`. Never push straight to `main`.
4. **Test first.** For each acceptance criterion you touch, write or update the test that proves it before the implementation.
5. **Evidence, not promises.** Only say "done" with the commands you ran and their results. If something could not be checked (missing service, key, device), say "not verified" and why.
6. **No silent fakes.** Do not replace real persistence or APIs with hard-coded data or `localStorage` unless the spec says so and the UI shows it.
7. **Never reverse a decision silently.** To change one, add a new entry to `docs/DECISIONS.md` that says "Replaces Dxx", in the same PR, and get it approved.
8. **Never weaken a test to make it pass.** If a test is wrong, fix it and explain why in the PR.
9. **Secrets stay out of the repo** and out of client bundles.
10. **One word, one meaning.** Use the terms in `docs/glossary.md`. A new term goes into the glossary in the same PR.
11. **Stay in scope.** Do the issue. Note other problems you find in the PR under "Follow-ups"; do not fix them in this PR.

## 4. End of every task

- Run the checks listed in `docs/verification.md` for the kind of change you made.
- Update `specs/NNN-feature/verification.md`: each criterion you covered gets its test and result.
- If the user settled a new rule or trade-off, add it to `docs/DECISIONS.md`.
- If you made a mistake that cost time (wrong assumption, broken flow, a fix that had to be redone), add it to `docs/LESSONS.md` with the rule that prevents it.
- Open the PR using `.github/pull_request_template.md`. Fill every section; write "none" rather than deleting one.

## 5. Map

| When you need to… | Read |
|---|---|
| Understand the tracks, 7 phases and gates | `docs/workflow.md` |
| Know what a word means | `docs/glossary.md` |
| Know the stack, folders, naming | `docs/constitution.md` |
| Choose a stack for a project's size | `docs/stack-guide.md` |
| Connect GitHub, Figma, Supabase, Playwright… | `docs/tools.md` (use MCP or CLI, not browser automation) |
| Write a spec, plan or tasks | `specs/_template/` |
| Check a spec before planning | `specs/_template/clarify-checklist.md` |
| Fix a bug | `specs/_template/bugfix.md` |
| Know which command proves what | `docs/verification.md` |
| Follow a step in detail | `.claude/skills/<name>/SKILL.md` |

## 6. Automatic checks

In Claude Code, hooks in `.claude/settings.json` run checks after each edit and before you finish (configured in `.claude/hooks/config.json`). When a hook reports a failure, fix it or report it as "not verified" with the reason. Never disable a hook to get past it.

## 7. When you are stuck

Say where you are stuck, what you tried, and who needs to decide. Do not keep retrying the same thing, and do not mark the issue done.
