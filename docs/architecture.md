# Architecture

## What this does

One flat layout keeps twenty-one independent skills uniform enough that a
single toolchain can lint, test, and install any of them without
per-skill configuration.

## How it works

- **Flat corpus.** Every skill is a directory directly under `skills/` —
  no nesting, no grouping directories. The repo tracks nothing else beside
  `README.md` and `docs/` (git-tracked tree at cc998b3, apart from a `.gitignore` that ignores `.DS_Store`).
- **Per-skill anatomy.** Each directory carries `SKILL.md` (mandatory),
  and optionally `references/` (deep-dive material the skill loads on
  demand), `evals/`, and a human-facing `README.md`. Example with all
  parts: skills/using-shakespii/.
- **The frontmatter contract.** `SKILL.md` opens with YAML frontmatter
  declaring `name`, `description`, and `version` (skills/*/SKILL.md:2-4,
  uniform across all twenty-one). The description doubles as the trigger
  contract — it is the only text a provider reads when deciding whether
  the skill fires.
- **Eval shape.** `evals/evals.json` is `{skill_name, evals: [...]}` —
  behavioral cases with prompt and expected output;
  `evals/triggers.json` is `{skill_name, queries: [...]}` — should-fire /
  should-not-fire queries measuring trigger accuracy. Fixture repos live
  under `evals/fixtures/` and are test material, not product surface.
- **The QA boundary.** The anatomy contract itself lives outside this repo,
  in the [shakespii](https://github.com/vuphanse/ai-shakespii) CLI
  (external-cli, installed at `~/.bun/bin/shakespii`). This repo holds no
  shakespii config file; the CLI's `--config` flag exists but is unused
  here.

## Maintainer notes

- Invariant: the corpus lints with zero errors (`shakespii lint skills
  --corpus`). Current known debt: one XS01 warning — a 26-line block
  duplicated between skills/ai-whisper-quick-task/SKILL.md:129 and
  skills/ai-whisper-workflow/SKILL.md:98, which shakespii suggests
  extracting to a shared reference.
- Ecosystem skills add runtime dependencies beyond this repo: the
  `ai-whisper-*` family shells out to the `whisper` CLI, and the
  `ai-14all-*` pair calls the ai-14all desktop app's MCP tools. Each
  domain page names its dependencies.
