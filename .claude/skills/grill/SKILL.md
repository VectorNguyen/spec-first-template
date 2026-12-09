---
name: grill
description: "Interview the user one decision at a time, each question with a recommended answer, until you agree on what to build. Writes nothing."
when_to_use: "Use first whenever the user brings a new product idea, a new feature, or a plan that is not yet a spec (\"I want to build…\", \"let's add…\", \"grill me\"). Use docs mode when the repo already has code for that area."
argument-hint: "<idea, feature or plan> [docs]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation.

Grill me about: $ARGUMENTS

Goal: reach a shared understanding of what we are building and why, before any spec or code exists.

Rules:
1. Ask ONE question at a time and wait for my answer.
2. Every question comes with your recommended answer and one line on why. If there are real alternatives, list 2–3 with their trade-offs.
3. Never ask me something you can find yourself. Read the code, docs/constitution.md, docs/DECISIONS.md, docs/LESSONS.md and docs/glossary.md first, and look things up before asking.
4. Work down the design tree: settle the decisions others depend on first (who it is for and why → scope and non-goals → main flows → data and states → roles and permissions → edge cases and failures → how we will know it works). When an answer opens new branches, follow them before moving on.
5. Push back. If my answer contradicts an earlier answer, a decision in docs/DECISIONS.md or the glossary, say so plainly and ask which one wins. If an answer is vague ("fast", "simple", "secure"), ask for a number or an example.
6. Write nothing to the repo during the grilling.

Mode "docs" (when the argument includes "docs", or the repo already has code for this area): also test every answer against the existing code, data model and docs/glossary.md. Point out where the plan conflicts with how the system works today, and where a term I use differs from the glossary.

Stop when the important branches are all settled, then give me:
- a short summary of every decision we reached (one line each),
- new or changed terms for docs/glossary.md,
- rules that apply beyond this feature, proposed as entries for docs/DECISIONS.md,
- what is still open.

Then suggest /spec to turn this into specs/NNN-<slug>/spec.md.
