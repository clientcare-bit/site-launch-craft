// Structure check for the site-launch-craft skill. No dependencies.
// Usage: node scripts/validate.mjs [skill-folder]
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), ".."));
const errors = [];
const read = (p) => readFileSync(join(root, p), "utf8");
const need = (cond, msg) => { if (!cond) errors.push(msg); };

// 1. Front matter
const skill = read("SKILL.md");
const fm = skill.match(/^---\r?\n([\s\S]*?)\r?\n---/);
need(fm, "SKILL.md: missing front matter");
if (fm) {
  const name = fm[1].match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
  need(name === "site-launch-craft", `SKILL.md: name should be site-launch-craft, got ${name}`);
  need(name && /^[a-z0-9-]{1,64}$/.test(name), "SKILL.md: name must be lowercase letters, digits and hyphens");
  need(desc && desc.length >= 50 && desc.length <= 1024, "SKILL.md: description must be 50 to 1024 characters");
}

// 2. Every relative markdown link resolves
const files = ["SKILL.md", "README.md", "references/repo-xray.md", "references/craft-transitions.md",
  "references/launch-checklist.md", "references/sources.md", "assets/launch-report-template.md"];
for (const f of files) {
  need(existsSync(join(root, f)), `missing file: ${f}`);
  if (!existsSync(join(root, f))) continue;
  for (const [, target] of read(f).matchAll(/\]\(([^)#\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(target)) continue;
    need(existsSync(join(root, dirname(f), target)), `${f}: broken link ${target}`);
  }
}

// 3. Both lists have exactly items 1 to 20, in order
const rows = (f) => [...read(f).matchAll(/^\|\s*(\d+)\s*\|/gm)].map((m) => Number(m[1]));
const oneToTwenty = Array.from({ length: 20 }, (_, i) => i + 1).join(",");
for (const f of ["references/craft-transitions.md", "references/launch-checklist.md", "assets/launch-report-template.md"]) {
  need(rows(f).join(",") === oneToTwenty, `${f}: expected rows 1 to 20 in order, got ${rows(f).join(",")}`);
}

// 4. Checklist item names match the report template
const names = (f) => [...read(f).matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)].map((m) => m[1]);
need(names("references/launch-checklist.md").join("|") === names("assets/launch-report-template.md").join("|"),
  "launch checklist and report template item names differ");

// 5. No obvious secrets
for (const f of files) {
  if (!existsSync(join(root, f))) continue;
  need(!/(api[_-]?key|secret|token)\s*[:=]\s*['"]?[A-Za-z0-9_\-]{16,}/i.test(read(f)), `${f}: looks like it contains a secret`);
}

if (errors.length) {
  console.error(`FAIL (${errors.length})\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log(`PASS: ${files.length} files, links ok, 3 lists of 20, names consistent, no secrets`);
