---
name: design
description: "Phase 2. Turn an approved spec into a design system and screen designs with every state, using the UI UX Pro Max skill and the Figma or Stitch MCP when available. No product logic."
when_to_use: "Use after a spec with screens is approved and before planning, or when the user asks to design, mock up, restyle or make the UI look less generic or AI-made. Skip for back-end-only work."
argument-hint: "[specs/NNN-feature] [style direction]"
---
> If you were invoked without arguments, $ARGUMENTS means the approved spec of the most recent specs/NNN-* folder.

Design the screens for: $ARGUMENTS

## 0. Check the tools (say what you found in one line)

- **UI UX Pro Max** (design rules, styles, palettes, font pairings, UX guidelines). Look for `.claude/skills/ui-ux-pro-max/SKILL.md` or `~/.claude/skills/ui-ux-pro-max/SKILL.md`. If present, load it and use it for steps 2–4. If missing, tell me the install command from `docs/tools.md` and continue with the rules below.
- **Figma MCP** or **Google Stitch MCP** for drawing screens. If neither is connected, produce the screens as a small static page or React components in `design/` and tell me how to connect one (see `docs/tools.md`). Do not drive a browser to click around design tools when an MCP exists for them.

## 1. Read

The spec (user stories, roles, acceptance criteria, edge cases), `docs/constitution.md` (stack, audience), `docs/glossary.md` (labels must use these words) and any screenshots, references or brand material I attached.

## 2. Direction: ask before drawing

Propose 2–3 visual directions, each in three lines: mood and audience fit, palette, type pairing. Recommend one. Wait for my choice. Never default to the generic look (purple-to-blue gradient, glassy cards, emoji headings, everything centred).

## 3. Write `docs/design-system.md`

Tokens with names, so code never uses raw values:
- **Colour:** background, surface, text (primary, secondary, disabled), primary action, border, and status colours (success, warning, danger, info). Check text contrast is at least 4.5:1.
- **Type:** font families, a scale of 5–7 sizes with line heights, weights in use.
- **Space and shape:** a spacing scale (for example 4/8/12/16/24/32), radii, shadows, breakpoints.
- **Components:** button (primary, secondary, ghost, danger), input, select, card, list row, empty state, toast, modal: each with its states.
- **Copy rules:** tone, how errors and empty states are written, in the users' language.

## 4. Draw every screen in the spec, with five states

For each screen: **default, loading, empty, error, and focus/hover**, at **phone (390 px) and desktop (1440 px)**. Each screen notes which user story and AC IDs it serves. Add a state the spec forgot only as a proposal, and flag it.

## 5. Check before showing me

- [ ] Clear hierarchy: one primary action per screen; headings, body and meta text differ in size and weight, not only colour.
- [ ] Consistent spacing from the scale; aligned to a grid; no random gaps.
- [ ] Not generic: no default gradient hero, no identical feature-card rows, no filler icons or stock phrases ("Unlock the power of…").
- [ ] Real content: real labels from the glossary and realistic data, including long names and empty lists.
- [ ] Accessible: contrast, touch targets at least 44 px, visible focus, labels on inputs, does not rely on colour alone.
- [ ] Matches the spec: no extra features, widgets or screens that nobody asked for.

## 6. Gate

Show me the design system and the screens (links or screenshots). I approve or ask for changes. Record the chosen direction and any rule that applies beyond this feature in `docs/DECISIONS.md`. Then suggest `plan`.
