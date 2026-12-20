# Workflow orchestration

## What this does

Ten skills let an agent start, staff and supervise ai-whisper's autonomous workflows
— spec-driven development, complex bug fixing, deliberation, and ralph
loops — from a one-line user ask like "run SDD on docs/spec.md".

## How it works

- **One engine, four aliases.** `ai-whisper-workflow` is the engine: it
  verifies the collab is ready, runs `whisper workflow start
  --type=<type> --spec=<path>`, then exits fire-and-forget — no polling
  (skills/ai-whisper-workflow/SKILL.md:12,173). The four kickoff skills —
  `ai-whisper-sdd`, `ai-whisper-bugfix`, `ai-whisper-deliberation`,
  `ai-whisper-ralph` — are name-preserving aliases that delegate to the
  engine with a fixed workflow type and add no behavior of their own
  (skills/ai-whisper-sdd/SKILL.md:14,
  skills/ai-whisper-bugfix/SKILL.md:13,33,
  skills/ai-whisper-deliberation/SKILL.md:13,
  skills/ai-whisper-ralph/SKILL.md:13,34).
- **Quick tasks.** `ai-whisper-quick-task` handles small pre-approved
  work: it writes a four-section task brief, verifies collab readiness,
  fires `whisper workflow start`, and exits
  (skills/ai-whisper-quick-task/SKILL.md:3,13).
- **In-run roles.** Three skills govern the agents a running workflow
  spawns: `ai-whisper-plan-execution` runs the implementer's per-task
  loop (scripted briefs, fresh implementer subagents, controller-run
  checks, spec-first reviews and a ledger) while the workflow prompt
  stays authoritative for what to deliver
  (skills/ai-whisper-plan-execution/SKILL.md:3,212);
  `ai-whisper-code-review` reviews the diff against the task artifact and
  reports only blocking findings
  (skills/ai-whisper-code-review/SKILL.md:3,48);
  `ai-whisper-deliberation-craft` gives the Explorer research contract
  and Challenger attack taxonomy inside a Deliberation run
  (skills/ai-whisper-deliberation-craft/SKILL.md:3,11).
- **Background runs.** `ai-whisper-auto-run` (v0.8.1) makes the agent the
  supervisor of unattended runs: it starts each run in its own git
  worktree with its own implementer/reviewer pair, backgrounds one
  `whisper auto-run wait` per run, judges a halt against the run's
  approved input, and merges nothing
  (skills/ai-whisper-auto-run/SKILL.md:3,11-19).

## Maintainer notes

- [ai-whisper](https://github.com/ai-creed/ai-whisper) owns all ten
  skills, at `packages/cli/skills/<name>/`, because its workflow prompts
  and CLI depend on them. Most began in ai-whisper, were calibrated in
  this repo in July 2026 and adopted back by ai-whisper on 2026-07-12;
  changes since then are made upstream. The copies here are downstream
  mirrors, all ten identical to upstream on 2026-12-21. Never
  edit a mirror: change the skill in ai-whisper, then copy the directory
  forward and confirm `diff -r` prints nothing.
- Runtime dependency: the `whisper` CLI and an ai-whisper collab; none of
  these skills function outside that ecosystem.
- The alias trap is documented in every alias: never bend one to another
  workflow type (skills/ai-whisper-bugfix/SKILL.md:66,
  skills/ai-whisper-ralph/SKILL.md:67).
- Known lint debt lives in this family: the XS01 duplicated block between
  quick-task and the engine (see architecture.md).
