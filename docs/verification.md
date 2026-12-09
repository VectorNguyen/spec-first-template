# Verification: which check proves what

> Report results from commands you actually ran on this branch. A result from another branch or session is not evidence.
> Fill in the commands for your stack. Keep the "does not prove" column honest.

## Commands

| Scope | Command | Proves | Does **not** prove |
|---|---|---|---|
| Spec coverage | `node scripts/check-ac.mjs` | Every acceptance criterion has a row in its `verification.md` | That the row's test is any good |
| Unit tests | *`npm test`* | Logic and components behave as written | That real APIs or the database work |
| Type check / lint | *`npm run typecheck && npm run lint`* | No type or style errors | Anything about behaviour |
| End-to-end | *`npx playwright test`* | Main flows work in a real browser | Every device and network condition |
| Build | *`npm run build`* | The app bundles | That it runs correctly once deployed |
| Live check | Open the deployed link | The released version works | Future releases |

## What to run for each kind of change

| Change | Run |
|---|---|
| Docs or spec only | Spec coverage; read the diff and check links |
| UI / styling | Unit tests, build, and look at the changed screens at phone and desktop size |
| Business logic | Unit tests for the affected criteria, plus end-to-end for the flow |
| Data / API / permissions | All of the above, plus success, error and "not allowed" cases against the real service |
| Deploy config | Build, deploy to preview, check the preview link |

If a check cannot run (missing key, service or device), write **"not verified"** and the reason in the PR. Never write "pass" in its place.
