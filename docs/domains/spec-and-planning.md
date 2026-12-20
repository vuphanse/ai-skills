# Spec and planning

## What this does

Two skills cover the work that comes before a build: one turns an idea into
an approved spec, the other turns an approved spec into an implementation
plan a builder can follow. Neither needs ai-whisper or any other skill;
they work together in an ordinary session and inside a workflow.

## How it works

- **Shaping a spec.** `shaping-specs` (v0.1.0) holds a design conversation
  that stays open until the user approves closing, lays out every real
  decision with full option reasoning, then writes a spec or an idea note
  (skills/shaping-specs/SKILL.md:3).
- **Writing and reviewing a plan.** `writing-implementation-plans` (v0.2.0)
  writes a plan from an approved spec, revises one after review findings,
  and reviews one against its spec
  (skills/writing-implementation-plans/SKILL.md:3). The plan carries a
  coverage table that ties every spec requirement to a task and a test.
  The writer and the reviewer run the same checks
  (skills/writing-implementation-plans/references/checks.md).

## Maintainer notes

- `shaping-specs` originates here.
- [ai-whisper](https://github.com/ai-creed/ai-whisper) owns
  `writing-implementation-plans`, at
  `packages/cli/skills/writing-implementation-plans/`, because its SDD
  workflow's plan-writing prompts depend on it. The copy here is a
  downstream mirror, adopted 2026-12-13 and last copied forward at 0.2.0
  on 2026-12-20, identical to upstream each time.
  Never edit the mirror: change the skill in ai-whisper, then copy the
  directory forward and confirm `diff -r` prints nothing.
