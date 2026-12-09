# Project constitution

> Fill this in once at the start, then change it only through a PR.
> Every spec, plan and pull request is checked against it. A conflict with a **MUST** rule is always a blocker.
> Delete the example lines in *italics* when you fill it in.

**Version:** 1.0 · **Adopted:** YYYY-MM-DD · **Last changed:** YYYY-MM-DD

## 1. Product

- **What it is:** *One sentence. Example: a mobile bookkeeping app for a small coffee shop.*
- **Who uses it:** *Roles and what each one needs.*
- **What success looks like:** *A few measurable outcomes.*
- **What it will never do:** *Firm non-goals.*

## 2. Tech stack

| Area | Choice | Why |
|---|---|---|
| Front end | *React + Vite + TypeScript* | |
| Back end / data | *Supabase / Firebase / your API* | |
| Hosting | *Vercel / GitHub Pages* | |
| Tests | *Vitest (unit), Playwright (end-to-end)* | |

Do not add a library or service that is not in this table without a decision in `docs/DECISIONS.md`.

## 3. Structure and naming

```text
src/
  features/<feature>/     # screens, hooks and logic for one feature
  shared/                 # components and utilities used by 2+ features
tests/
specs/NNN-feature/        # spec, plan, tasks, verification
```

- *File names: kebab-case. Components: PascalCase. Code in English; UI text in the users' language.*

## 4. Principles

### P1. Spec before code (MUST)
No product code without an approved spec with acceptance criteria.

### P2. Test first (MUST)
Each acceptance criterion has a test written before or with its code. Tests are never weakened to pass.

### P3. Real data paths (MUST)
No hard-coded or `localStorage` stand-ins for real persistence unless the spec says so and the UI shows it.

### P4. Security (MUST)
Secrets never in the repo or the client bundle. Every table or endpoint checks who may read and write it.

### P5. Simplicity (SHOULD)
Reuse before adding. The smallest change that meets the criteria. No speculative features.

### P6. *Add your own*

## 5. Definition of done

A task is done when:
- its acceptance criteria have passing tests or recorded checks in `verification.md`,
- the checks in `docs/verification.md` pass for the kind of change,
- the PR is reviewed and merged, and the board is updated.

## 6. Changing this file

Open a PR that explains the change, bump the version, and add a decision to `docs/DECISIONS.md`.
