---
name: onboard
description: "Adopt this workflow in a repo that already has code: read the codebase and draft the constitution, glossary and known problems before any new feature."
when_to_use: "Use when the template is added to an existing project, when docs/constitution.md is still the unfilled template but the repo has source code, or when the user asks to map, understand or onboard an existing codebase."
argument-hint: "[area or folder to focus on]"
---
> If you were invoked without arguments, $ARGUMENTS means the user's latest request in this conversation (or the whole repo).

Onboard this repository into the spec-first workflow. Focus: $ARGUMENTS

This skill only reads code and writes drafts in docs/. It never changes source code.

1. **Survey.** Read the README, package/build files, config, CI workflows, the folder tree (two or three levels), the data layer (schema, migrations, models, security rules) and the main entry points. Note how to install, run, test and deploy.
2. **Draft `docs/constitution.md`** from what the code actually does, not from what it should do:
   - Product: what the app is and who uses it, as far as the code and README show. Mark guesses `[NEEDS CLARIFICATION]`.
   - Tech stack table with versions.
   - Structure and naming conventions as they are today.
   - Principles: keep the template's P1–P5, and add any strong conventions the code already follows.
3. **Draft `docs/glossary.md`:** every important entity, its states and transitions as found in code and database, and synonyms used for the same thing (for example `order` in the API but `booking` in the UI). Flag each synonym clash.
4. **Fill `docs/verification.md`** with the real commands (test, lint, typecheck, build, e2e) and say which ones you actually ran and whether they passed.
5. **Describe existing features without inventing requirements.** For each main feature, add one line to a "Current features" section in the constitution; do not create spec folders for them. New work and changes will get specs as usual.
6. **Report problems, don't fix them:** failing or missing tests, inconsistent naming, dead code, secrets in the repo, missing access rules, docs that disagree with code. Put them in a short list at the end of your reply, each with file and line, ranked by risk.
7. Seed `docs/DECISIONS.md` only with decisions that are clearly visible in code (for example "Auth: Supabase magic links"), marked "Inferred from code, needs team confirmation".
8. Show me the drafts and the problem list, then stop. Ask which problems should become issues (quick track) and which questions in `[NEEDS CLARIFICATION]` I can answer now. Commit the docs on a `docs/onboard` branch only after I approve.
