#!/usr/bin/env node

import { existsSync, mkdirSync, cpSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { homedir } from "os";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = join(__dirname, "..");
const skillTarget = join(homedir(), ".claude", "skills", "sloptastic");

const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const DIM = "\x1b[2m";

console.log(`
${BOLD}SLOPTASTIC${RESET} ${DIM}by goBOFU${RESET}
${DIM}The content slop detector for SaaS founders${RESET}
`);

// Check if Claude Code skills directory exists
const claudeDir = join(homedir(), ".claude", "skills");
if (!existsSync(claudeDir)) {
  mkdirSync(claudeDir, { recursive: true });
}

// Check if already installed
if (existsSync(skillTarget)) {
  console.log(`${YELLOW}Sloptastic is already installed. Updating...${RESET}\n`);
}

// Copy skill files (only SKILL.md and references/)
try {
  mkdirSync(skillTarget, { recursive: true });
  cpSync(join(pkgRoot, "SKILL.md"), join(skillTarget, "SKILL.md"));
  cpSync(join(pkgRoot, "references"), join(skillTarget, "references"), { recursive: true });
  console.log(`${GREEN}Installed to ${skillTarget}${RESET}\n`);
  console.log(`${BOLD}Usage:${RESET} In any Claude Code session, type ${BOLD}/sloptastic${RESET}`);
  console.log(`${DIM}or just tell Claude "slop check this content idea"${RESET}\n`);
  console.log(`${DIM}Learn more: gobofu.com/tools/sloptastic${RESET}`);
  console.log();
} catch (err) {
  console.error(`${RED}Installation failed: ${err.message}${RESET}`);
  console.error(`\nManual install: copy SKILL.md and references/ to ~/.claude/skills/sloptastic/`);
  process.exit(1);
}
