# The 7-phase workflow

Each phase produces a file and ends at a **human gate**. The AI stops at every gate and waits for approval.
A small change (one screen, one rule) can run phases 1–3 in a few minutes; a new product runs them over days. Skip nothing, just scale it.

```
1 Discover & Spec → 1b Clarify → 2 Design → 3 Plan (+ analyze) → 4 Backlog → 5 Build (TDD) → 6 Verify (+ converge) → 7 Review & Ship
       ↑                                                                                                                   │
       └──────────────────────────── real-user feedback becomes the next spec version ─────────────────────────────────────┘
```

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

## Phase 1: Discover & Spec

**Goal:** agree on *what* to build and *why*, before *how*.
**Output:** `specs/NNN-feature/spec.md` with prioritized user stories and acceptance criteria `AC-01, AC-02…`.
**Gate:** the owner approves the spec. No code, no issues yet.

What a good spec has (see the template):
- **User stories ranked P1, P2, P3.** Each one must be testable and shippable on its own: building only P1 should already give a usable MVP.
- **Acceptance criteria** in one of two forms:
  - `WHEN <event> THE SYSTEM SHALL <behaviour>` (one line, easy to test), or
  - `Given <state>, When <action>, Then <result>` (for a flow).
- **Out of scope**, written down. Most scope creep starts with things nobody said "no" to.
- **Edge cases and failure cases**: empty, offline, wrong input, two people editing at once, no permission.
- **`[NEEDS CLARIFICATION: …]`** wherever the answer is not known yet. Never guess silently.

Prompt:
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

## Phase 2: Design

**Goal:** see the product before it is built.
**Output:** screens in Figma or Google Stitch; tokens in `docs/design-system.md`.
**Gate:** the owner approves layout, colours and states.

- Every screen shows its **five states**: default, loading, empty, error, hover/focus.
- Record colour, type, spacing and radius as tokens so the code uses names, not hex values.
- Skip this phase for back-end-only work.

## Phase 3: Plan

**Goal:** decide *how*, and break it into small, checkable tasks.
**Output:** `plan.md` (architecture, data model, API, risks) and `tasks.md`.
**Gate:** the owner approves the plan. Still no code, no issues.

Each task names: goal, AC IDs, files to create or change, dependencies, and how it will be verified. "Do the backend" is not a task.
Mark tasks that can run in parallel with `[P]` (different files, no shared dependency).
Group tasks by user story so P1 can ship before P2 is started.

**Before the gate, run the consistency check** (`/analyze`). It is read-only and reports:
- criteria with no task, and tasks with no criterion,
- contradictions between spec, plan and tasks,
- anything that breaks `docs/constitution.md` (always critical),
- vague words with no number ("fast", "secure", "intuitive").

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

---

## Slash commands (Claude Code)

| Command | Phase |
|---|---|
| `/spec <idea>` | 1 |
| `/clarify` | 1b |
| `/plan` | 3 |
| `/tasks` | 3 |
| `/analyze` | 3 (read-only check) |
| `/build #<issue>` | 5 |
| `/verify` | 6 |
| `/ship` | 7 |
| `/log` | any time: record a decision or a lesson |

Other agents: paste the prompt from the matching file in `.claude/commands/`.
