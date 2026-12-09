# Tasks: [FEATURE NAME]

**From:** `spec.md` v[x] and `plan.md` · **Board:** [link to GitHub Project]

> Format: `- [ ] T001 [P] [US1] Description — AC-01, AC-02 — files — verify by …`
> - `[P]` = can run in parallel (different files, no dependency on an unfinished task).
> - `[US1]` = the user story it belongs to.
> - Every task lists its AC IDs and how it will be verified. "Do the backend" is not a task.
> Each task becomes one GitHub Issue in Phase 4; write the issue number next to it.

## Phase 1: Setup
- [ ] T001 Project scaffolding and CI — n/a — `package.json`, `.github/workflows/` — CI runs green (#)

## Phase 2: Foundations (blocks every story)
- [ ] T002 Data model and access rules — AC-… — … — rules tests pass (#)

**Checkpoint:** foundations done; stories can start in parallel.

## Phase 3: US1 [title] (P1) 🎯 MVP
- [ ] T003 [US1] Test for AC-01 (write first, must fail) — AC-01 — `tests/…` (#)
- [ ] T004 [US1] Implement … — AC-01 — `src/…` — T003 passes (#)

**Checkpoint:** US1 works and can be demoed on its own.

## Phase 4: US2 [title] (P2)
- [ ] T005 [P] [US2] …

## Phase N: Convergence
> Added by `/verify` after the build: anything the code still does not meet. Append only; never rewrite tasks above.
