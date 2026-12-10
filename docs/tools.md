# Tools: connect them once, before the first feature

> **Prefer an MCP server or a CLI over driving a browser.** An MCP call returns exactly the data the agent needs (a table schema, a deploy log, a Figma frame). Clicking through a website with browser automation takes many more steps, screenshots and tokens, and breaks when the page changes. Use a browser only for things no MCP or CLI can do, and for checking the finished app.
>
> Commands below are for Claude Code. Run them in a terminal, then type `/mcp` inside Claude Code to sign in where asked. Vendors change endpoints now and then: if a command fails, check the vendor's MCP docs. Other agents (Cursor, VS Code, Codex) take the same URLs in their MCP settings.

## Scope: who gets the server

| Flag | Stored in | Use for |
|---|---|---|
| `--scope user` | your home config | Personal tools you use in every project (GitHub, Figma) |
| `--scope project` | `.mcp.json` in the repo | Servers the whole team should have for this project. Commit `.mcp.json`; it holds URLs, never secrets |
| *(none)* | this project, only you | Trying a server out |

## MCP servers by phase

| Phase | Tool | What the agent can do with it | Add it |
|---|---|---|---|
| 4 Backlog, 5 Build | **GitHub** | Create issues and PRs, read reviews and CI, manage the Project board | `claude mcp add --transport http --scope user github https://api.githubcopilot.com/mcp/` |
| 2 Design | **Figma** | Read frames, components and tokens; write designs | `claude mcp add --transport http --scope user figma https://mcp.figma.com/mcp` |
| 2 Design | **Google Stitch** | Generate and export screen designs | Follow Stitch's MCP setup guide (needs a Stitch API key in an environment variable, never in the repo) |
| 3 Plan, 5 Build | **Supabase** | Inspect tables, run migrations, check row-level security, read logs | `claude mcp add --transport http --scope project supabase https://mcp.supabase.com/mcp` |
| 3 Plan, 5 Build | **Firebase** | Inspect Firestore, rules, auth and hosting | `claude mcp add --scope project firebase -- npx -y firebase-tools@latest mcp` |
| 6 Verify | **Playwright** | Open the app in a real browser, click through flows, take screenshots at phone and desktop size | `claude mcp add --scope project playwright -- npx @playwright/mcp@latest` |
| 7 Ship | **Vercel** | Deployments, build and runtime logs, environment variable names | `claude mcp add --transport http --scope project vercel https://mcp.vercel.com` |

Only add what the project uses. Every connected server adds its tool list to the agent's context.

## CLIs worth having

| CLI | Why |
|---|---|
| `gh` (GitHub CLI) | Fallback for anything the GitHub MCP lacks; scripts and CI |
| `supabase` / `firebase` / `vercel` | Local emulators, migrations and deploys from the terminal |
| `node` 20+ | Runs `scripts/check-*.mjs` and the Claude Code hooks |

## Skills worth installing

| Skill | Used in | Install (inside Claude Code) |
|---|---|---|
| **UI UX Pro Max**: design rules, styles, palettes, font pairings, UX guidelines | `design` (Phase 2) | `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` then `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill` |
| **Superpowers**: brainstorming, test-driven development, systematic debugging, verification | `grill`, `build`, `verify` | `/plugin marketplace add obra/superpowers-marketplace` then `/plugin install superpowers@superpowers-marketplace` |

The template's own skills work without these; when installed, `design` and `build` use them.

## Secrets

- Keys and tokens go in environment variables or the tool's own sign-in (`/mcp`), never in `.mcp.json`, specs or chat.
- `.env` stays git-ignored; `.env.example` lists names only.
- The **No secrets committed** check in CI blocks a PR that contains one.
