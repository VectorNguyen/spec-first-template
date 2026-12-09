# Spec: [FEATURE NAME]

**Folder:** `specs/NNN-feature-name/` · **Version:** v1.0 · **Status:** Draft | Approved | Replaced
**Owner:** @who · **Created:** YYYY-MM-DD · **Approved by:** @who on YYYY-MM-DD

> Describe **what** and **why**, not how. No frameworks, tables or file names here; those go in `plan.md`.
> Anything unknown: write `[NEEDS CLARIFICATION: the question]` and keep going.

## 1. Problem

Who has the problem, what they do today, and why that is not good enough. Two or three sentences.

## 2. Goals and non-goals

- **Goals:** what must be true when this ships.
- **Out of scope:** what we are deliberately not doing now.

## 3. Users and roles

| Role | What they need | What they must not be able to do |
|---|---|---|
| | | |

## 4. User stories (ranked)

> Each story must be testable and shippable **on its own**. Shipping only P1 should already be useful.

### US1: [title] (P1)
As a [role], I want [action] so that [benefit].
**Why P1:** [value].
**Independent test:** [how someone can check this story alone].

### US2: [title] (P2)
…

## 5. Acceptance criteria

> Number them once and never reuse a number. Each one must be checkable by a test or a clear manual step.
> Use either form:
> - `WHEN <event> THE SYSTEM SHALL <behaviour>`
> - `Given <state>, When <action>, Then <result>`

| ID | Story | Criterion |
|---|---|---|
| AC-01 | US1 | WHEN … THE SYSTEM SHALL … |
| AC-02 | US1 | Given …, When …, Then … |
| AC-03 | US2 | |

## 6. Business rules and data

- Rules that hold everywhere (limits, prices, who can see what).
- Key things the system stores and their states (for example: Order: draft → paid → cancelled).

## 7. Edge cases and failures

- Empty: …
- Offline / slow network: …
- Wrong or missing input: …
- Two people changing the same thing: …
- No permission: …

## 8. Success measures

- SC-01: [measurable outcome, for example "a new user finishes setup in under 1 minute"].

## 9. Assumptions and open questions

- Assumption: …
- [NEEDS CLARIFICATION: …]

## 10. Clarifications

> Filled by `/clarify`. One line per answer.
- YYYY-MM-DD: Q: … → A: …

## Changelog

| Version | Date | Change | Why |
|---|---|---|---|
| v1.0 | | First approved version | |
