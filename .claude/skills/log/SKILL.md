---
name: log
description: "Record a decision in docs/DECISIONS.md or a lesson in docs/LESSONS.md, in the current branch."
when_to_use: "Use when the user settles a rule or trade-off, or after a mistake that cost time, or when they ask to note a decision or lesson."
argument-hint: "decision|lesson <what happened>"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Record this: $ARGUMENTS

- If it is a decision (a rule or trade-off the user settled): add the next Dxx entry to docs/DECISIONS.md using the block at the top of that file. If it changes an older decision, write "Replaces Dxx" and mark the old entry "Replaced by Dyy". Never edit the content of old entries.
- If it is a lesson (a mistake that cost time): add the next Lxx entry to docs/LESSONS.md with what happened, the rule, and how we will notice next time.
- Show me the entry before saving it. It goes into the current branch's PR, not straight to main.
