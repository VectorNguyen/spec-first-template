#!/usr/bin/env node
// Claude Code Stop hook: before Claude finishes its turn, run config.onStop commands.
// If one fails, exit 2 so Claude keeps working instead of reporting "done".
// It only blocks once per stop attempt (stop_hook_active), so it can never loop forever.
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
if (input.stop_hook_active) process.exit(0);

let config = {};
try { config = JSON.parse(readFileSync(join(root, ".claude/hooks/config.json"), "utf8")); } catch {}
const commands = (config.onStop ?? []).filter(Boolean);

const failures = [];
for (const cmd of commands) {
  try {
    execSync(cmd, { cwd: root, stdio: ["ignore", "pipe", "pipe"], timeout: 300_000 });
  } catch (err) {
    const out = `${err.stdout ?? ""}${err.stderr ?? ""}`.trim().split("\n").slice(-40).join("\n");
    failures.push(`$ ${cmd}\n${out}`);
  }
}
if (failures.length) {
  process.stderr.write(
    "Before finishing, these checks must pass (or be reported as not verified with a reason):\n\n" +
      failures.join("\n\n") + "\n"
  );
  process.exit(2);
}
process.exit(0);
