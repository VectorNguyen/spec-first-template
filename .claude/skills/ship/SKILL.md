---
name: ship
description: "Final review before merge and deploy: duplication, security, all checks, then check the live link."
when_to_use: "Use when a feature is ready to merge or deploy, or the user asks to release or ship."
---
Review the current branch for release.

1. Code: duplication, dead code, unused components, things that should reuse shared code.
2. Security: data access rules on every table or endpoint, no secrets in client code or the repo, input validated on the server side.
3. Run every check in docs/verification.md and node scripts/check-ac.mjs. Paste the results.
4. Confirm every P1 acceptance criterion is ✅ in its verification.md.
5. List the environment variables and settings the host needs (names only).
6. After I merge and it deploys, open the live link and run the P1 flows once more. Report what you saw.
7. Ask me what real users said; turn their feedback into a new spec version or a new feature folder.
