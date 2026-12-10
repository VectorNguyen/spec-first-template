# The 7-phase workflow

Each phase produces a file and ends at a **human gate**. The AI stops at every gate and waits for approval.

```
1 Grill → Spec → 1b Clarify → 2 Design → 3 Plan (+ critique, analyze) → 4 Backlog → 5 Build (TDD) → 6 Verify (+ converge) → 7 Review & Ship
       ↑                                                                                                                   │
       └──────────────────────────── real-user feedback becomes the next spec version ─────────────────────────────────────┘
```

## Choose a track

Not every change needs all 7 phases. Pick the track at the start and say which one in the issue.

| Track | Use it when | Steps |
|---|---|---|
| **Quick** (`/quick`) | A bug, or a small change: no new screen, no new data or role, no change to an agreed decision, about a day of work | `bugfix.md` or a few new AC in the existing spec → failing test → fix → verify → PR |
| **Full** | A new feature or product, new data or roles, a new external service, or anything touching money, permissions or personal data | All 7 phases below |

If a quick change turns out bigger than expected (new data, new role, a decision to change), stop and move it to the full track. Never the other way round.

## Starting from an existing codebase

If the repo already has code, run **`onboard`** once before anything else. It reads the code and drafts `docs/constitution.md`, `docs/glossary.md` and the real commands in `docs/verification.md`, describes current features in one line each without inventing specs for them, and lists problems (failing tests, naming clashes, secrets, missing access rules) ranked by risk. It changes no source code. You confirm the drafts, pick which problems become quick-track issues, and from then on every new change follows the tracks below.

## Core rules

1. **No spec, no code.** Nothing is built until `spec.md` and its acceptance criteria are approved.
2. **Files are the memory.** Anything decided in chat is written to `spec.md`, `plan.md`, `docs/DECISIONS.md` or `docs/LESSONS.md`. The next session only knows what is in files.
3. **One issue = one fresh AI session.** Close the chat after the PR is open. A clean context forgets nothing important because everything important is in files.
4. **Evidence over promises.** "Done" means a test, a build log or a checked screen, per acceptance criterion.
5. **Humans own decisions, secrets and merges.** The AI proposes; a person approves.

## Feature folders

Each feature or change gets a numbered folder. Copy `specs/_template/` to start one:

```
specs/001-user-login/
  spec.md            # what and why (phase 1)
  plan.md            # how (phase 3)
  tasks.md           # in what order (phase 3)
  verification.md    # which test proves which criterion (phases 5–6)
```

A bug that changes no requirement uses `bugfix.md` instead of `spec.md`.

---

## Phase 1: Grill, then Spec

**Goal:** agree on *what* to build and *why*, before *how*.
**Output:** `specs/NNN-feature/spec.md` with prioritized user stories and acceptance criteria `AC-01, AC-02…`; new terms in `docs/glossary.md`.
**Gate:** the owner approves the spec. No code, no issues yet.

**Grill first (`/grill`).** The AI interviews you instead of you prompting it:
- one question at a time, each with its **recommended answer** and the trade-offs;
- it never asks what it can look up in the code or docs;
- it walks the **design tree**, settling the decisions others depend on first (who and why → scope → flows → data → roles → edge cases → how we know it works);
- it pushes back on contradictions and on vague words with no number;
- `docs` mode (`/grill … docs`) also tests every answer against the existing code and `docs/glossary.md`; use it when extending a live system.

The grilling writes nothing. It ends with a list of agreed decisions, new glossary terms and open questions, and `/spec` turns that into the spec.

**Spike when talking is not enough (`/spike`).** Some questions can only be answered by trying: is this API free and fast enough, can AI read these receipts, does this library work offline. A spike is a time-boxed throwaway experiment on a `spike/<slug>` branch. You approve the question and time box first; the AI measures real results and writes them to `specs/NNN-feature/research.md`; then the code is deleted and only the findings stay. Spikes can also happen during Phase 3 when choosing between approaches.

What a good spec has (see the template):
- **User stories ranked P1, P2, P3.** Each one must be testable and shippable on its own: building only P1 should already give a usable MVP.
- **Acceptance criteria** in one of two forms:
  - `WHEN <event> THE SYSTEM SHALL <behaviour>` (one line, easy to test), or
  - `Given <state>, When <action>, Then <result>` (for a flow).
- **Out of scope**, written down. Most scope creep starts with things nobody said "no" to.
- **Edge cases and failure cases**: empty, offline, wrong input, two people editing at once, no permission.
- **`[NEEDS CLARIFICATION: …]`** wherever the answer is not known yet. Never guess silently.
- **Only glossary terms.** If a new word is needed, add it to `docs/glossary.md` first.

Prompt for agents without slash commands:
```text
Run Phase 1 for: <feature or product idea>.
Read AGENTS.md, docs/constitution.md and docs/DECISIONS.md first, and the existing code if any.
Ask me ONE important question at a time, each with 2–3 options and their trade-offs, to settle:
who uses it, the main flows, roles and permissions, data conflicts, edge cases, and what is NOT in the MVP.
Do not write code, create source files or create issues.
When I have answered, write specs/NNN-<slug>/spec.md from specs/_template/spec.md, with user stories
ranked P1/P2/P3 and acceptance criteria AC-01, AC-02… Mark anything unresolved as [NEEDS CLARIFICATION].
Then stop and wait for my review.
```

## Phase 1b: Clarify

**Goal:** catch the gaps before they become rework.
**Output:** the same `spec.md`, with answers written in and a dated "Clarifications" section.
**Gate:** no `[NEEDS CLARIFICATION]` left, or the remaining ones are explicitly deferred.

The AI walks the spec through `specs/_template/clarify-checklist.md` (scope, roles, data and states, UX states, errors, security, performance, integrations, terminology, testability) and asks **at most 5** questions, the ones with the biggest impact first.

The checklist tests the *requirements*, not the code: "Is 'fast' given a number?", not "Does the page load fast?".

## Before Phase 2: choose the stack (`/stack`)

Once the first spec is approved and `docs/constitution.md` has no stack yet, the `stack` skill sizes the project (L1 prototype, L2 personal app, L3 team or course project, L4 production) using [`docs/stack-guide.md`](stack-guide.md), asks only what the spec does not answer, and offers 2–3 stacks with trade-offs and free-tier limits. You choose; it fills the constitution's stack table, records the decision, and lists the MCP servers from [`docs/tools.md`](tools.md) worth connecting. Run it again when a new requirement (payments, personal data, more roles) moves the project up a level.

## Phase 2: Design (`/design`)

**Goal:** see the product before it is built.
**Output:** `docs/design-system.md` (tokens and components) and screens in Figma, Google Stitch or a static `design/` page.
**Gate:** the owner approves the direction, layout, colours and states.

- Uses the **UI UX Pro Max** skill for styles, palettes and UX rules when installed, and the **Figma** or **Stitch** MCP to draw; see [`docs/tools.md`](tools.md).
- Starts with 2–3 visual directions to choose from; never the generic gradient-and-cards look.
- Every screen shows its **five states** (default, loading, empty, error, focus/hover) at phone and desktop size, and names the stories and AC IDs it serves.
- Colour, type, spacing and radius become named tokens so the code never uses raw values.
- A checklist (hierarchy, spacing, real content, accessibility, nothing outside the spec) runs before you see it.
- Skip this phase for back-end-only work.

## Phase 3: Plan

**Goal:** decide *how*, and break it into small, checkable tasks.
**Output:** `plan.md` (architecture, data model, API, risks) and `tasks.md`.
**Gate:** the owner approves the plan. Still no code, no issues.

Each task names: goal, AC IDs, files to create or change, dependencies, and how it will be verified. "Do the backend" is not a task.
Mark tasks that can run in parallel with `[P]` (different files, no shared dependency).
Group tasks by user story so P1 can ship before P2 is started.

**Before the gate, run an independent critique** (`/critique`). A fresh agent that has not seen the conversation reads only the files and plays the skeptic:
- a **pre-mortem**: "three months later this failed; the 5 most likely reasons";
- hidden assumptions, a simpler alternative for P1 if one exists, untestable criteria, and conflicts with the constitution, decisions, lessons or glossary.

The session that wrote the plan does not review it, because it tends to defend its own work. You decide which findings to act on; accepted trade-offs go to `docs/DECISIONS.md`, the rest to "Risks" in `plan.md`. A critique of the spec before planning is also worth it for big features.

**Then run the consistency check** (`/analyze`). It is read-only and reports:
- criteria with no task, and tasks with no criterion,
- contradictions between spec, plan and tasks,
- anything that breaks `docs/constitution.md` (always critical),
- vague words with no number ("fast", "secure", "intuitive"),
- words that differ from `docs/glossary.md`.

## Phase 4: Backlog

**Goal:** turn tasks into work people can pick up.
**Output:** GitHub Issues (from `.github/ISSUE_TEMPLATE/task.yml`) on a GitHub Project board.
**Gate:** the owner reviews the issue drafts before they are created.

Each issue has: objective and scope, AC IDs, `Blocked by #…`, and the evidence needed to close it. Labels such as `feat`, `ui`, `db`, `security`, `test`. Assign one owner per issue.

## Phase 5: Build (test first)

**Goal:** implement one issue, cleanly.
**Output:** a branch, code, tests and a PR.
**Gate:** green CI and an approving review.

Per issue:
1. Open a **new** AI session. It reads the files listed in `AGENTS.md` and prints its session check.
2. Look for existing components, hooks and services to reuse before creating new ones.
3. For each criterion: write the failing test, make it pass, refactor.
4. Run the checks from `docs/verification.md`.
5. Open the PR with the template. The AI writes the summary, the criteria covered and the evidence, and adds any new decision or lesson to `docs/`.

## Phase 6: Verify

**Goal:** prove every criterion, in the real app.
**Output:** `verification.md` with one row per criterion: the test or check, the result, the date.
**Gate:** every P1 criterion has evidence. "Not verified" is allowed only with a reason.

- Run the happy path, the error paths and each role in a real browser (Playwright or by hand on a phone-size screen).
- If something fails, find the root cause before fixing. No guess-and-retry.
- **Converge:** after the build, the AI compares the code with spec, plan and tasks, and lists what is still missing as new tasks. It never edits the spec to match the code.

## Phase 7: Review & Ship

**Goal:** merge safely and see it live.
**Output:** a deployed build and the next spec version.
**Gate:** the live link works for the main flows.

- Review for duplication, dead code, permissions and data access rules, and secrets in client code.
- Deploy, then open the live link and run the P1 flows once more.
- Put the app in front of real users. Their feedback becomes a new spec version (`v1.1`, `v1.2`…) or a new feature folder, and the loop starts again at Phase 1.

### Retro after each milestone (`/retro`)

After a milestone or release (or when `docs/LESSONS.md` passes about 15 active entries), the AI reviews merged PRs, lessons and decisions:
- lessons that repeat become one rule in `AGENTS.md` or the constitution, or better, a check in hooks or CI;
- lessons about things that no longer exist are marked obsolete and moved to the archive;
- open decisions, rework (PRs fixed soon after merging) and where the process felt too heavy are listed.

You approve the diff; it lands as one PR. This keeps the files the AI reads every session short and current.

---

## Automatic checks (Claude Code hooks)

Rules written in a file can be forgotten; checks a machine runs cannot. `.claude/settings.json` wires two hooks, configured in `.claude/hooks/config.json`:

| Hook | When | What it does by default | Configure |
|---|---|---|---|
| After edit | Claude edits or writes a file | A file under `specs/` → runs `check-ac`; a code file → runs `afterEdit.command` on it (off until you set it) | `afterEdit.match`, `afterEdit.command` (use `{file}` for the path), for example `npx eslint --fix {file}` |
| Before finishing | Claude is about to end its turn | Runs every `onStop` command; if one fails, Claude must keep working (or report "not verified") instead of saying done | `onStop`, for example add `npm test --silent` |

A failing check is shown to Claude, which fixes it right away. The stop hook blocks only once per attempt, so it cannot loop. Hooks need Node 18+; other agents can run the same commands in CI.

## Checks in CI

The same rules are enforced on every pull request, whatever agent or person wrote it:

| Check | Fails when |
|---|---|
| **Spec check** (`scripts/check-ac.mjs`) | An acceptance criterion has no row in its feature's `verification.md` once tasks exist |
| **PR description** (`scripts/check-pr.mjs`) | No `Closes #…` (unless labelled `no-issue`), an empty Evidence section, or a template section deleted |
| **Decisions are append-only** (`scripts/check-decisions.mjs`) | An existing `Dxx` entry in `docs/DECISIONS.md` is edited or deleted (only "Replaced by Dyy" may be added to its heading) |
| **No secrets committed** (gitleaks) | A commit in the PR contains something that looks like a key, token or password; `.gitleaks.toml` lists allowed test fixtures |

Turn on branch protection for `main` and mark these checks as required, so nothing merges while one is red.

## Skills: automatic or by name

Each step is a skill in `.claude/skills/<name>/SKILL.md`.

- **Automatic:** describe what you want in plain words ("I want to build a booking page", "login is broken on iPhone"). `AGENTS.md` routes the request, and Claude Code also loads the matching skill from its description. The AI says which step it is starting and stops at every gate.
- **By name:** type `/grill`, `/plan`, `/build #12`… to jump to a step. The AI still tells you if an earlier gate is missing.
- **Other agents** (Cursor, Codex, Copilot, Gemini CLI) read `AGENTS.md`, which tells them to open the matching `SKILL.md` and follow it.

| Skill | Phase |
|---|---|
| `/onboard` | before Phase 1, existing code only |
| `/grill <idea> [docs]` | 1 |
| `/spike <question>` | 1 or 3, when needed |
| `/spec <idea>` | 1 |
| `/clarify` | 1b |
| `/stack` | before 2 (once per project, or when the level changes) |
| `/design` | 2 |
| `/plan` | 3 |
| `/tasks` | 3 |
| `/critique` | 3 (independent review, read-only) |
| `/analyze` | 3 (consistency check, read-only) |
| `/build #<issue>` | 5 |
| `/verify` | 6 |
| `/ship` | 7 |
| `/quick <bug or change>` | quick track |
| `/log` | any time: record a decision or a lesson |
| `/retro` | after a milestone |

Agents without skills: open the matching `.claude/skills/<name>/SKILL.md` and paste or follow it.
