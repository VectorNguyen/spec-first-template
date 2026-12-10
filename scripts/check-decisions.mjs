#!/usr/bin/env node
// docs/DECISIONS.md is append-only: past entries may not be edited or deleted.
// The only change allowed to an existing entry is marking its heading "Replaced by Dyy".
// Usage: node scripts/check-decisions.mjs <base-ref>   (default: origin/main)
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";

const file = "docs/DECISIONS.md";
const base = process.argv[2] || "origin/main";

let before = "";
try {
  before = execFileSync("git", ["show", `${base}:${file}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
} catch {
  console.log(`No ${file} on ${base}; nothing to compare.`);
  process.exit(0);
}
const after = existsSync(file) ? readFileSync(file, "utf8") : "";

const entries = (text) => {
  const map = new Map();
  for (const part of text.split(/^(?=## D\d+)/m)) {
    const m = part.match(/^## (D\d+)/);
    if (!m) continue;
    const [heading, ...rest] = part.split("\n");
    map.set(m[1], { heading: heading.trim(), body: rest.join("\n").replace(/\s+$/, "") });
  }
  return map;
};
const normHeading = (h) => h.replace(/\s*\(?\s*Replaced by D\d+\s*\)?\s*$/i, "").replace(/,\s*Replaced by D\d+/i, "").trim();

const old = entries(before);
const now = entries(after);
const errors = [];
for (const [id, e] of old) {
  const n = now.get(id);
  if (!n) { errors.push(`${id} was deleted. Decisions are never removed; add a new entry that replaces it.`); continue; }
  if (n.body !== e.body) errors.push(`${id} was edited. Add a new entry that says "Replaces ${id}" instead.`);
  if (n.heading !== e.heading && normHeading(n.heading) !== normHeading(e.heading) && !/Replaced by D\d+/i.test(n.heading)) {
    errors.push(`${id} heading changed. Only "Replaced by Dxx" may be added to an existing heading.`);
  }
}
if (errors.length) {
  console.log(`✗ ${file} must be append-only:\n`);
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${file}: ${old.size} existing entries unchanged, ${now.size - old.size} new.`);
