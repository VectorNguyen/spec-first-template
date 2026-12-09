---
name: retro
description: "Retrospective after a milestone or release: promote repeated lessons into rules, prune obsolete ones, and list open decisions and rework."
when_to_use: "Use after a milestone, sprint or release is merged, when docs/LESSONS.md has grown long (more than about 15 active entries), or when the user asks for a retro or review of how the work went."
argument-hint: "[milestone, sprint or date range]"
---
> If you were invoked without arguments, $ARGUMENTS means everything merged since the last "Retro" line in docs/LESSONS.md.

Run a retrospective for: $ARGUMENTS

1. Read docs/LESSONS.md, docs/DECISIONS.md, AGENTS.md, docs/constitution.md and docs/workflow.md. List the merged PRs and closed issues in the range with the GitHub tools or `gh`; if neither is available, ask me to paste the list.
2. Report, briefly:
   - **Repeated lessons:** lessons that happened more than once or share a cause. Propose ONE rule each, as a hard rule in AGENTS.md, a principle in docs/constitution.md, or a check in .claude/hooks/config.json or CI if a machine can enforce it (preferred). Mark those lessons "Promoted to …".
   - **Obsolete lessons:** lessons about code, tools or flows that no longer exist. Propose marking them "Obsolete".
   - **Open decisions:** entries still marked "Needs team decision", and any decision the code no longer follows.
   - **Rework:** PRs reopened, reverted, or fixed within a few days of merging, and the cause of each.
   - **Process:** where the workflow was skipped or felt too heavy, and one change to the workflow or template, if any.
   - **Numbers:** PRs merged, acceptance criteria verified vs. not verified, lessons added.
3. Show the proposed edits as a diff. Do not apply anything yet.
4. After I approve, apply them on a `docs/retro-YYYY-MM-DD` branch in one PR, and add a line at the end of docs/LESSONS.md: `Retro YYYY-MM-DD (<range>): <n> promoted, <n> obsolete, <n> active.`
5. Keep docs/LESSONS.md short: active lessons only near the top; promoted and obsolete ones move under an "Archive" heading at the bottom.
