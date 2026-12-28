# site-launch-craft

An agent skill (Claude Code and Codex compatible) with three tools for building and shipping web pages:

- **Repo X-ray:** understand any public GitHub repo fast with GitDiagram and Gitingest, without leaking private code.
- **Craft pass:** 20 high-craft UI transitions AI tools skip unless asked, with timing, easing, accessibility and reduced-motion defaults.
- **Launch check:** a 20-point pre-launch review covering privacy, consent, cookies, accessibility, honest claims, licenses and local laws, with a report template. Not legal advice.

## Layout

```
SKILL.md                         entry point: when to use, rules, the three modes
references/repo-xray.md          mode 1
references/craft-transitions.md  mode 2
references/launch-checklist.md   mode 3
references/sources.md            where the ideas came from, and credits
assets/launch-report-template.md report for mode 3
scripts/validate.mjs             structure check (no dependencies)
```

## Install

- **Claude Code (project):** copy the folder to `.claude/skills/site-launch-craft/`, or to `.agents/skills/site-launch-craft/` with a matching `.claude/commands/site-launch-craft.md` command.
- **Codex:** copy the folder into your project's `.agents/skills/` directory.

## Check

```
node scripts/validate.mjs
```

Requires Node 18 or later. It checks the front matter, that every linked file exists, and that both 20-item lists are complete.

## Use

Ask for it in plain language ("run a launch check on this landing page", "add some high-craft transitions", "help me understand this repo"), or call the skill by name.
