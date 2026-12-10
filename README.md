<div align="center">

# 📐 Spec-First Template

### Build apps with AI the disciplined way: decide first, then let AI code, then prove it works.

**A small GitHub template for solo developers and small teams who build with AI coding agents (Claude Code, Cursor, Copilot, Codex, Gemini CLI…). It turns "vibe coding" into a repeatable 7-phase process with human review gates, specs with numbered acceptance criteria, a shared decision log, and a lessons file so the AI stops repeating the same mistakes.**

[**Use this template**](https://github.com/VectorNguyen/spec-first-template/generate) · [Two tracks](#-two-tracks) · [The 7 phases](#-the-7-phases) · [Working as a team](#-working-as-a-team) · [What's inside](#-whats-inside) · [Quick start](#-quick-start)

</div>

---

## 💡 Why

AI agents write code fast, but on their own they:

- start coding before anyone agreed on **what** to build,
- forget yesterday's decisions in today's chat and quietly reverse them,
- repeat the same mistake in every new session,
- say "done" without showing any proof.

This template fixes that with plain Markdown files the AI reads at the start of every session, a few rules it must follow, and two small hooks that check the rules automatically. Nothing to install beyond Node: copy the template and start.

## 🛤️ Two tracks

| Track | For | Path |
|---|---|---|
| **Quick** `/quick` | A bug or a small change: no new screen, data, role or decision | Bugfix note or a few new criteria → failing test → fix → verify → PR |
| **Full** | New features, new data or roles, money, permissions, personal data | The 7 phases below |

A quick change that grows moves to the full track, never the other way round.

## 🔁 The 7 phases

Every phase ends at a **gate**: a human reviews the output before the next phase starts.

| Phase | What happens | Output | Human gate |
|---|---|---|---|
| **1. Grill & Spec** | The AI **grills** you: one question at a time, each with its recommended answer, walking the decision tree and pushing back on contradictions. It looks up what it can instead of asking. Then it writes the spec with user stories and numbered acceptance criteria, using only glossary terms. | `specs/NNN-feature/spec.md`, `docs/glossary.md` | Approve the spec. **No code yet.** |
| **1b. Clarify** | The AI scans the spec for gaps (roles, data, errors, edge cases, security…) and asks up to 5 targeted questions. Answers go back into the spec. | Updated spec | No open `[NEEDS CLARIFICATION]` left |
| **2. Design** | Screens and states (default, loading, empty, error, focus) in Figma / Google Stitch, plus design tokens. | Mockups, `docs/design-system.md` | Approve layout and colours |
| **3. Plan** | Architecture, data model and small tasks. Every task names its acceptance criteria, files, dependencies and how it will be verified. Then a **fresh agent critiques it** (pre-mortem, hidden assumptions, simpler alternative), and a **read-only consistency check** runs across spec, plan and tasks. | `plan.md`, `tasks.md` | Approve the plan |
| **4. Backlog** | Tasks become GitHub Issues (labels, milestone, `Blocked by #…`), placed on a GitHub Project board. | Issues + board | Review drafts before they are created |
| **5. Build (TDD)** | **One issue = one branch = one fresh AI session = one PR.** Write the failing test for the criterion first, then the code. | Code + tests + PR | PR review, green CI |
| **6. Verify** | Every acceptance criterion maps to the test or check that proves it. After the build, compare the code with the spec and list anything still missing. | `verification.md` | Evidence for every criterion |
| **7. Review & Ship** | Code review, security review, deploy, check the live link. Then **listen to real users and feed changes back into the spec.** | Live app, next spec version | Live link works |

Full rules, gates and copy-paste prompts: [`docs/workflow.md`](docs/workflow.md).

## 🧭 Just describe what you want

You don't have to remember the steps. `AGENTS.md` has a routing table, and each step is a skill the agent loads on its own:

| You say | The agent starts with |
|---|---|
| "Here's our existing repo" | **onboard**: drafts the constitution, glossary and a list of problems from the code |
| "I want to build / add …" | **grill** → spec → clarify, then waits for your approval |
| "Not sure this API / idea works" | **spike**: a time-boxed experiment, findings kept, code thrown away |
| "This is broken …" or a small tweak | **quick** track |
| "Spec looks good" | **stack** (first time) → **design** (if there are screens) → **plan** → independent **critique**, then waits |
| "Which database should I use?" | **stack**: sizes the project and compares 2–3 options |
| "Plan approved" | **tasks** → **analyze**, then drafts issues for approval |
| "Build #12" | **build** (test first) → **verify** → PR |
| "Ready to release" | **ship** |
| "Milestone done" | **retro**: repeated lessons become rules, old ones are archived |

Typing `/name` still works when you want to jump to a step.

## 👥 Working as a team

| Need | Where it lives | Why there |
|---|---|---|
| Who is doing what, progress | **GitHub Issues + Projects board** | Status changes every hour; a board shows it better than a file. |
| What was done in each change | **Pull request description** (template provided) | The AI writes the summary when it opens the PR, so the history stays next to the code. |
| Decisions the team agreed on | [`docs/DECISIONS.md`](docs/DECISIONS.md) | The AI reads it every session and must not silently reverse a decision. Changes go through a PR, so everyone sees them. |
| Mistakes the AI must not repeat | [`docs/LESSONS.md`](docs/LESSONS.md) | Same reason: a file is loaded every time; a closed issue is not. |
| Project rules, stack, structure | [`docs/constitution.md`](docs/constitution.md) | Non-negotiable principles every spec and PR is checked against. |
| Shared vocabulary | [`docs/glossary.md`](docs/glossary.md) | One word, one meaning, so two teammates' AI sessions don't name the same thing differently. |

So there is **no `progress.md` to keep in sync**. When a PR adds a decision or a lesson, it edits `DECISIONS.md` or `LESSONS.md` in the same PR.

## 📦 What's inside

```text
AGENTS.md                      # Entry point for any AI agent: rules + map (CLAUDE.md points here)
docs/
  workflow.md                  # The 7 phases, gates and prompts
  constitution.md              # Project principles, stack and structure (fill in once)
  DECISIONS.md                 # Decision log: D01, D02… never edited, only replaced
  LESSONS.md                   # Mistakes the AI made and the rule that prevents them
  glossary.md                  # One term, one meaning; states of each important thing
  stack-guide.md               # Which stack for which project size (L1 prototype → L4 production)
  tools.md                     # MCP servers, CLIs and skills to connect, with install commands
  verification.md              # Which command proves what (and what it does not prove)
specs/
  _template/                   # Copy to specs/001-your-feature/
    spec.md  clarify-checklist.md  plan.md  tasks.md  verification.md  bugfix.md
.claude/
  skills/                      # One skill per step: onboard grill spike spec clarify plan critique tasks analyze build verify ship quick log retro
  settings.json                # Hooks: check after every edit, and before Claude says "done"
  hooks/                       # The hook scripts and config.json (which commands they run)
.github/
  ISSUE_TEMPLATE/              # Task and bug issue forms (AC IDs, dependencies, evidence)
  pull_request_template.md     # Summary, criteria covered, evidence, decisions, lessons
  workflows/spec-check.yml     # CI: every acceptance criterion must have a verification row
  workflows/pr-rules.yml       # CI: PR follows the template, decisions are append-only, no secrets
scripts/                       # check-ac, check-pr, check-decisions: the CI checks, runnable locally
```

## 🚀 Quick start

1. Click **Use this template** and create your repo. Adding it to a project that already has code? Copy the files in, then ask the agent to **onboard** the repo first.
2. Connect the tools you need from [`docs/tools.md`](docs/tools.md): GitHub, Figma or Stitch, Supabase or Firebase, Playwright, Vercel. MCP servers are faster and cheaper than letting the agent click through websites.
3. Fill in [`docs/constitution.md`](docs/constitution.md): what the product is and the rules. Leave the stack empty if unsure; the agent's `stack` step recommends one for the project's size.
4. Create a GitHub Project board for the repo (Todo / In progress / In review / Done).
5. Start your AI agent in the repo and just describe what you want, for example *"I want to build a booking page for study rooms"* or *"login fails on iPhone"*. The agent picks the right step itself (grill for new ideas, quick track for bugs), tells you which one, and stops at every gate for your approval. You can also jump to a step with `/grill`, `/plan`, `/build #12`…
6. Follow the gates. Run `node scripts/check-ac.mjs` any time to see which criteria still lack proof.
7. Turn on branch protection for `main` and require the CI checks. Optional: set your lint and test commands in `.claude/hooks/config.json` so Claude Code runs them automatically.

## 🧭 Where the ideas come from

This template grew out of the process I used to build my own apps ([Mom Cafe App](https://github.com/VectorNguyen/mom-cafe-app), [GymMate](https://github.com/VectorNguyen/GymMate), [Tagalong](https://github.com/VectorNguyen/tagalong)) and a team capstone project. It also borrows good ideas from:

- **[GitHub Spec Kit](https://github.com/github/spec-kit):** the project constitution, prioritized and independently testable user stories, `[NEEDS CLARIFICATION]` markers, the clarify step, a read-only consistency check before coding, and checklists that test the *requirements* rather than the code.
- **[Kiro](https://kiro.dev/docs/specs/):** the requirements → design → tasks split, `WHEN … THE SYSTEM SHALL …` acceptance criteria, always-loaded steering files for product, tech and structure, and a separate bugfix spec (current / expected / unchanged behaviour).
- **[Matt Pocock's skills](https://github.com/mattpocock/skills):** `/grill-me` and `/grill-with-docs`, the AI interviewing you relentlessly, one decision at a time with a recommended answer, before anything is planned; and checking a plan against the existing code and domain language.
- **[Superpowers skills](https://github.com/obra/superpowers):** brainstorming one question at a time, writing plans, test-driven development, and verification before claiming completion.
- **[BMAD Method](https://github.com/bmad-code-org/BMAD-METHOD):** scaling the process to the size of the change, from a quick bug fix to a full feature.
- **[Claude Code hooks](https://code.claude.com/docs/en/hooks):** running checks automatically instead of trusting the AI to remember them.
- **[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill):** the design rules, styles and palettes the `design` step builds on.
- **[gitleaks](https://github.com/gitleaks/gitleaks):** the secret scan in CI.

If you want the full tooling (CLI, extensions, IDE), use Spec Kit or Kiro directly. This template is the lightweight, no-install version.

## 📄 License

MIT
