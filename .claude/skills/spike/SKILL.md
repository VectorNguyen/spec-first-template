---
name: spike
description: "Time-boxed throwaway experiment to answer one technical or product question before the spec is fixed. Code is deleted afterwards; only the findings are kept."
when_to_use: "Use when grilling or planning hits a question that only a quick experiment can answer (is this API free and fast enough, can AI read these receipts, will this library work offline), or when the user asks to try, test an idea or prototype quickly."
argument-hint: "<question to answer> [time box, default 1 hour]"
---
> If you were invoked without arguments, $ARGUMENTS means the open question from the current grilling or planning discussion.

Run a spike for: $ARGUMENTS

A spike answers a question. It does not build the feature.

1. **Frame it** and get my OK before writing code:
   - the single question, phrased so it has a yes/no or a number as answer;
   - what result would change the spec or plan, and how;
   - the time box (default 1 hour of agent work) and any cost limit for paid APIs;
   - what you will not do (no UI polish, no tests beyond what proves the answer, no production data, no secrets in code).
2. **Isolate it.** Work on a branch named `spike/<slug>` or in a folder `spikes/<slug>/`. Never merge spike code into `main`.
3. **Run the experiment** with the smallest code that answers the question. Measure, don't guess: record real outputs, timings, error rates, limits or costs.
4. **Write the findings** in `specs/NNN-feature/research.md` (create the feature folder if the spec does not exist yet):
   - Question, setup and date.
   - Result with the actual numbers or outputs.
   - Answer: yes / no / it depends (on what).
   - Impact: what changes in the spec or plan, and any decision to record.
5. **Clean up.** Delete the spike branch or folder after I have read the findings. Nothing from it goes to `main` except `research.md`.
6. Feed the answer back: update the spec's `[NEEDS CLARIFICATION]` markers or the plan's approach, and propose a `docs/DECISIONS.md` entry if the result settles a choice.
7. If the time box runs out, stop and report what you learned and what is still unknown. Do not keep going without my OK.
