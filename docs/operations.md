# Operations

## What this does

How a human maintains the corpus: three shakespii commands cover audit,
test, and ship. All of them run locally on the maintainer's machine —
ai-skills has no CI, build, or deploy story; that is one honest sentence,
not an omission.

## How it works

```bash
shakespii lint skills --corpus          # audit every skill against the anatomy contract
shakespii test skills/<name>            # deterministic harness checks; --run adds LLM stages
shakespii install skills/<name> --force # gate-checked install into the live corpus
```

- **Lint** accepts `--json` for machine-readable findings and `--corpus`
  to sweep the whole `skills/` root (usage per the shakespii CLI,
  external-cli; driving procedure in skills/using-shakespii/SKILL.md:36-51).
  State at 8cd1049: 20 skills, 0 errors, 1 warning.
- **Test** runs deterministic checks by default; `--run` executes the LLM
  eval stages and `--triggers` adds trigger-accuracy measurement
  (skills/using-shakespii/SKILL.md:64-80). `shakespii bench` compares agent
  runs with and without the skill (skills/using-shakespii/SKILL.md:102).
- **Install** gate-checks a skill and copies it into an agent's skills
  directory; `--provider`, `--target`, and `--force` select destination
  and override (shakespii CLI usage, external-cli). Installing by copy
  outside the gate is the one forbidden move.

## Maintainer notes

- Configuration: none in this repo. No env vars, no secrets, no
  `.shakespii` config — the CLI's `--config <file>` flag is available but
  unused.
- The eval fixtures under `skills/*/evals/fixtures/` are scratch repos the
  evals copy out and run against; never "fix" them to be lint-clean —
  some (e.g. skills/using-shakespii/evals/fixtures/lintbait/) are
  intentionally broken as test bait.
