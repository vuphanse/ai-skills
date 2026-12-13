# Skill authoring

## What this does

Two skills close the loop that maintains all the others: one writes new
skills, one quality-gates them. Together they are why the corpus can claim
"linted, versioned, eval-backed" with a straight face.

## How it works

- **Writing skills.** `authoring-skills` (v0.2.0) turns an idea or repeated
  workflow into a SKILL.md with eval cases and a trigger set: interview
  the human for raw material, draft against the anatomy contract, critique
  with a rubric of qualities no linter can check, refine until clean
  (skills/authoring-skills/SKILL.md:3,12-13). Its rubric and headless-eval
  rules ship as references (skills/authoring-skills/references/).
- **Gating skills.** `using-shakespii` (v0.8.0) drives the shakespii CLI
  end to end: `lint <dir> --json` and corpus-wide lint with findings
  worked to zero errors (skills/using-shakespii/SKILL.md:36,51),
  `test` in deterministic and `--run` LLM modes
  (skills/using-shakespii/SKILL.md:64,80), and `bench` for with/without
  comparisons (skills/using-shakespii/SKILL.md:102).

## Maintainer notes

- ai-shakespii owns both skills (owner's decision, 2026-08-04); the
  copies here are downstream mirrors, adopted at commits 1d70d8b and
  e9227f4 and identical to upstream (ai-shakespii c79c003, v0.3.2) at
  730d333. When upstream revises
  them, re-adopt: diff against ai-shakespii's `skills/` and copy forward —
  the `version:` frontmatter marks drift.
- Their eval fixtures are deliberately imperfect practice skills
  (e.g. skills/using-shakespii/evals/fixtures/lintbait/ ships without
  `version:` frontmatter so the lint eval has something to find); never
  "clean them up".
