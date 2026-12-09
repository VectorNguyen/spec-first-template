# Lessons

> Mistakes that cost us time, and the rule that stops them happening again.
> The AI reads this at the start of every session. Add an entry in the PR where the mistake was found and fixed.
> Keep each entry short. When an entry becomes a permanent rule, move it into `AGENTS.md` or `docs/constitution.md` and mark it "Promoted".
> `/retro` moves promoted and obsolete entries to the Archive at the bottom, so the active list stays short.

## How to add one

```markdown
## Lxx: <what went wrong, in a few words> (YYYY-MM-DD, PR #nn)
- **What happened:** the symptom and its real cause.
- **Rule:** what to do (or never do) from now on.
- **Check:** how we will notice if it happens again (a test, a lint rule, a review question).
```

---

## L01: "Done" without running anything (example)
- **What happened:** the AI reported a feature complete; the build failed on CI because a type error was never checked.
- **Rule:** never report done without pasting the commands run and their result.
- **Check:** the PR template requires an Evidence section.

## L02: Mock data hid a missing API (example)
- **What happened:** a screen used a hard-coded array, so it looked finished while the real query did not exist.
- **Rule:** no stand-in data unless the spec says so and the UI labels it.
- **Check:** reviewers search the diff for hard-coded arrays and `localStorage`.

---

## Archive

> Promoted or obsolete lessons, kept for history. The AI does not need to read below this line.
