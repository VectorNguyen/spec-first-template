#!/usr/bin/env node
// Claude Code PostToolUse hook (Edit|Write|MultiEdit).
// - Edited a file under specs/: re-run the acceptance-criteria check.
// - Edited a file matching config.afterEdit.match: run config.afterEdit.command on it.
// A failing check exits 2, which shows the output to Claude so it fixes the problem right away.
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { join, relative } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
const file = input?.tool_input?.file_path;
if (!file) process.exit(0);

let config = {};
try { config = JSON.parse(readFileSync(join(root, ".claude/hooks/config.json"), "utf8")); } catch {}

const rel = relative(root, file).split("\\").join("/");
const commands = [];
if (rel.startsWith("specs/") && !rel.startsWith("specs/_template/")) commands.push("node scripts/check-ac.mjs");
const after = config.afterEdit ?? {};
if (after.command && after.match && new RegExp(after.match).test(rel)) {
  commands.push(after.command.replaceAll("{file}", JSON.stringify(file)));
}

let failed = false;
for (const cmd of commands) {
  try {
    execSync(cmd, { cwd: root, stdio: ["ignore", "pipe", "pipe"], timeout: 60_000 });
  } catch (err) {
    failed = true;
    const out = `${err.stdout ?? ""}${err.stderr ?? ""}`.trim().split("\n").slice(-40).join("\n");
    process.stderr.write(`Check failed after editing ${rel}: ${cmd}\n${out}\n`);
  }
}
process.exit(failed ? 2 : 0);
