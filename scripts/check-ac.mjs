#!/usr/bin/env node
// Checks every specs/NNN-*/ folder:
//   - each AC-xx in spec.md has a row in verification.md
//     (an error once tasks.md exists; only a warning while the spec is still being written)
//   - verification.md has no AC that spec.md does not define
//   - reports open [NEEDS CLARIFICATION] markers (warning only)
// specs/_template is skipped. No dependencies.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = "specs";
const ac = (text) => new Set(text.match(/\bAC-\d{2,3}\b/g) ?? []);

if (!existsSync(root)) {
  console.log("No specs/ folder yet. Nothing to check.");
  process.exit(0);
}

const folders = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^\d{3}-/.test(d.name))
  .map((d) => d.name)
  .sort();

let errors = 0;
let warnings = 0;

for (const name of folders) {
  const dir = join(root, name);
  const specPath = join(dir, "spec.md");
  const verPath = join(dir, "verification.md");
  if (!existsSync(specPath)) {
    if (existsSync(join(dir, "bugfix.md"))) continue;
    if (existsSync(join(dir, "research.md"))) {
      console.log(`! ${name}: only research.md so far (spike findings, no spec yet)`);
      warnings++;
      continue;
    }
    console.log(`✗ ${name}: missing spec.md`);
    errors++;
    continue;
  }
  const spec = readFileSync(specPath, "utf8");
  const defined = ac(spec);
  const open = (spec.match(/\[NEEDS CLARIFICATION/g) ?? []).length;
  if (open) {
    console.log(`! ${name}: ${open} open [NEEDS CLARIFICATION] marker(s)`);
    warnings++;
  }
  if (!existsSync(verPath)) {
    if (defined.size && existsSync(join(dir, "tasks.md"))) {
      console.log(`✗ ${name}: ${defined.size} criteria and tasks.md, but no verification.md`);
      errors++;
    } else if (defined.size) {
      console.log(`! ${name}: ${defined.size} criteria, not planned yet (no tasks.md or verification.md)`);
      warnings++;
    }
    continue;
  }
  const verified = ac(readFileSync(verPath, "utf8"));
  const missing = [...defined].filter((id) => !verified.has(id));
  const unknown = [...verified].filter((id) => !defined.has(id));
  if (missing.length) {
    console.log(`✗ ${name}: no verification row for ${missing.join(", ")}`);
    errors++;
  }
  if (unknown.length) {
    console.log(`✗ ${name}: verification.md lists ${unknown.join(", ")} not defined in spec.md`);
    errors++;
  }
  if (!missing.length && !unknown.length) {
    console.log(`✓ ${name}: ${defined.size} criteria, all with a verification row`);
  }
}

if (!folders.length) console.log("No feature folders yet (specs/NNN-name/). Nothing to check.");
console.log(`\n${folders.length} feature(s), ${errors} error(s), ${warnings} warning(s).`);
process.exit(errors ? 1 : 0);
