# Bugfix: [SHORT TITLE]

**Issue:** #… · **Spec affected:** `specs/NNN-…/spec.md` (AC-…) · **Owner:** @who

> Use this instead of a full spec when a bug breaks existing requirements without changing them.
> If the fix changes what the product should do, write or update a spec instead.

## 1. Current behaviour (what happens now)

Steps to reproduce, what you see, environment (device, browser, data).

## 2. Expected behaviour (what should happen)

Quote the acceptance criterion it breaks.

## 3. Unchanged behaviour (what must keep working)

Nearby flows the fix must not break. Each one gets a test or a manual check.

## 4. Root cause

Found by tracing, not guessing: where it goes wrong and why.

## 5. Fix and proof

- Failing test added first: `tests/…`
- Fix: …
- Evidence: test output, screenshot.

## 6. Lesson

If this mistake could happen again, add an entry to `docs/LESSONS.md`.
