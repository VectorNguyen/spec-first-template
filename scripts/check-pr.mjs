#!/usr/bin/env node
// Checks a pull request description against .github/pull_request_template.md:
//   - links an issue ("Closes #12", "Fixes #12", "Resolves #12"), unless the PR is labelled "no-issue"
//   - has an "Evidence" section with real content (not empty, not only the template's placeholder)
//   - keeps every section of the template (write "none" instead of deleting one)
// Input: the PR body in the PR_BODY environment variable, or a file path as the first argument.
import { readFileSync } from "node:fs";

const body = (process.argv[2] ? readFileSync(process.argv[2], "utf8") : process.env.PR_BODY ?? "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/\r/g, "");
const labels = (process.env.PR_LABELS ?? "").split(",").map((s) => s.trim());
const errors = [];

const required = ["Summary", "Acceptance criteria covered", "Evidence", "Decisions added or changed", "Lessons added", "Not verified", "Follow-ups"];
const sections = {};
const parts = body.split(/^##\s+/m).slice(1);
for (const part of parts) {
  const [title, ...rest] = part.split("\n");
  sections[title.trim()] = rest.join("\n").trim();
}
for (const name of required) {
  if (!(name in sections)) errors.push(`Missing section "## ${name}". Keep every section; write "none" if it does not apply.`);
}

if (!labels.includes("no-issue") && !/\b(close[sd]?|fix(e[sd])?|resolve[sd]?)\s+#\d+/i.test(body)) {
  errors.push('No linked issue. Add "Closes #<number>" to the Summary (or label the PR "no-issue" for chores).');
}

const evidence = (sections["Evidence"] ?? "")
  .replace(/```[a-z]*\n?/g, "")
  .replace(/Commands run on this branch and their results \(tests, build, lint, check-ac\)\./g, "")
  .replace(/Screenshots \(phone and desktop\) for UI changes\./g, "")
  .trim();
if ("Evidence" in sections && evidence.length < 15) {
  errors.push("The Evidence section is empty. Paste the commands you ran and their results (or say why nothing could be run).");
}

if (errors.length) {
  console.log("✗ Pull request description does not follow the template:\n");
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log("✓ Pull request description has a linked issue, evidence and every template section.");
