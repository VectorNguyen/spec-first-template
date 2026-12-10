# Choosing the stack

> Pick the **smallest stack that meets the spec**, then the one the team already knows. Hype is not a reason; "the course requires it" is.
> The `stack` skill walks through this with you and writes the result into `docs/constitution.md` and `docs/DECISIONS.md`.

## 1. Which level is the project?

| Level | Typical project | Users and data | Team and time |
|---|---|---|---|
| **L1 Prototype** | A spike, a demo, a one-screen tool, a landing page | No accounts, or data only on the device (labelled as such) | 1 person, hours to days |
| **L2 Personal app** | A tool for you, friends or one small business (like a shop ledger or a gym planner) | Tens of real users, sign-in, data in the cloud | 1–2 people, weeks |
| **L3 Team / course project** | Capstone, multi-role system with many business rules | Several roles, relational data, workflows, reports | 3–6 people, a semester |
| **L4 Production** | Real customers, money or personal data, uptime matters | Payments, privacy rules, backups, audits | A team, ongoing |

Move up a level when the spec adds money, personal data, several roles, or more people building it. Do not start a level higher "just in case".

## 2. Recommended defaults per level

| | L1 Prototype | L2 Personal app | L3 Team / course | L4 Production |
|---|---|---|---|---|
| **Front end** | HTML/CSS/JS or React + Vite | React + Vite (SPA) or Next.js | React + Vite, or Next.js | Next.js or React + Vite, design system |
| **Language** | JavaScript or TypeScript | TypeScript | TypeScript (+ the back-end language) | TypeScript everywhere possible |
| **Back end** | None | Backend-as-a-service (no own server) | Own API when rules are complex or the course asks: Node (Hono/Express/NestJS), .NET, Java Spring | Own API + managed services |
| **Database** | None / browser storage | Supabase (Postgres) or Firebase (Firestore) | PostgreSQL or SQL Server, with migrations | Managed PostgreSQL, backups, point-in-time restore |
| **Auth** | None | Supabase Auth / Firebase Auth | Same, or JWT/cookies in your API | Managed auth, roles, audit log |
| **Hosting** | GitHub Pages / Vercel | Vercel / GitHub Pages / Firebase Hosting | Vercel + a host for the API (Render, Railway, Azure, a VPS with Docker) | Vercel/Cloud provider, staging + production |
| **Tests** | A few manual checks | Vitest + Playwright for main flows | Unit + API + end-to-end, CI on every PR | All of L3 + monitoring and alerts |

## 3. Common choices, side by side

**Database / back end**

| Pick | When | Watch out |
|---|---|---|
| **Supabase** (Postgres) | Relational data, roles and permissions, reports, SQL you can grow into | Row-level security must be written and tested; free projects pause when idle |
| **Firebase** (Firestore) | Simple documents, real-time sync, offline-first mobile or PWA | Hard to query across collections; reports and joins get awkward; rules need tests |
| **Own API + PostgreSQL / SQL Server** | Complex workflows (bookings, payments, state machines), a course that requires a back-end language | More to build and host; you own security and deploys |
| **Browser storage only** | L1 prototypes | Data is lost per device; the UI must say so |

**Front end**

| Pick | When |
|---|---|
| **React + Vite** | Single-page apps behind sign-in, dashboards, PWAs, GitHub Pages hosting |
| **Next.js** | Public pages that need SEO, server-side API routes, mixing static and dynamic pages |
| **Plain HTML/CSS/JS** | A landing page or one-screen tool |

**Mobile**

| Pick | When |
|---|---|
| **PWA first** | Most student and small-business apps: installable, one codebase, no store review |
| **React Native (Expo)** | Needs background location, Bluetooth, push on iOS without limits, or store presence, and the team knows React |
| **Flutter** | Same needs, team prefers Dart, pixel-perfect custom UI |

**Language**

| Pick | When |
|---|---|
| **TypeScript** | Default for anything web, front and back |
| **Python** | AI/data processing, scripts, FastAPI services next to a model |
| **C# (.NET) / Java (Spring)** | The course or the company stack requires it; large rule-heavy back ends |

## 4. Questions that decide it

1. Who uses it, how many, and is there money or personal data? (sets the level)
2. Is the data relational (orders with items, bookings with rooms) or document-like?
3. Does it need real-time updates or to work offline?
4. What does the team already know, and what does the course or client require?
5. What is the budget? (free tiers: limits, sleeping projects, cold starts)
6. How long must it live, and who maintains it after you?
