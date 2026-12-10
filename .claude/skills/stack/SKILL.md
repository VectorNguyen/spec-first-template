---
name: stack
description: "Recommend the tech stack for this project from its level (prototype, personal app, team project, production) and constraints, then record it in the constitution and decision log."
when_to_use: "Use when docs/constitution.md has no tech stack yet, after the first spec is approved and before plan, when the user asks which database, framework or language to use, or when a new requirement (payments, personal data, offline, more roles) may push the project to a higher level."
argument-hint: "[project or feature]"
---
> If you were invoked without arguments, $ARGUMENTS means the current project.

Recommend the stack for: $ARGUMENTS

1. Read `docs/stack-guide.md`, `docs/constitution.md`, `docs/DECISIONS.md` and the approved spec(s). If code already exists, read package and build files first: the existing stack is the default and changing it needs a strong reason.
2. Ask only what the files do not answer, one question at a time with your recommended answer (the questions in section 4 of the stack guide): users and data sensitivity, relational or document data, real-time or offline, team skills and course or client requirements, budget, lifetime.
3. Say which **level** (L1–L4) the project is and why, in two lines.
4. Present **2–3 stack options** as a table: front end, language, back end, database, auth, hosting, tests; with pros, cons and the free-tier limits that matter. Recommend one. Prefer the smallest stack that meets the spec and what the team already knows.
5. List the MCP servers and CLIs from `docs/tools.md` that fit the chosen stack, with their add commands, and ask me to run the ones I want. Do not use browser automation for things these tools cover.
6. After I choose: fill the Tech stack table in `docs/constitution.md` (with the "Why" column) and add a decision to `docs/DECISIONS.md` with the options I rejected and why.
7. Stop. Suggest `design` if the spec has screens, otherwise `plan`.
