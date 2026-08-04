# Overview

## What this does

ai-skills is a personal corpus of sixteen agent skills — packaged instruction
sets that teach a coding agent a repeatable job. The corpus is the
aggregation point for what gets installed into the owner's agent providers
(`~/.claude/skills` and friends); fourteen skills originate here, and two
are mirrors owned upstream in ai-shakespii (see
[skill-authoring](domains/skill-authoring.md)). Its skills cluster into six behavior
domains, each with a page under `docs/domains/`:

- **[workflow-orchestration](domains/workflow-orchestration.md)** — nine
  `ai-whisper-*` skills that start and staff autonomous ai-whisper workflows.
- **[worktree-app-integration](domains/worktree-app-integration.md)** — two
  `ai-14all-*` skills that act on desktop-app review comments and push
  session lifecycle status.
- **[code-hygiene](domains/code-hygiene.md)** — `anti-slop-comments`, the
  comment-quality auditor.
- **[mobile-ui-design](domains/mobile-ui-design.md)** — `mobile-design`,
  composition craft for mobile screens.
- **[repo-documentation](domains/repo-documentation.md)** —
  `repo-docs-maker`, evidence-cited repo docs (the suite you are reading is
  its output).
- **[skill-authoring](domains/skill-authoring.md)** — `authoring-skills` and
  `using-shakespii`, the tools that create and quality-gate the other
  skills.

What the corpus guarantees: every skill carries `version:` frontmatter
(skills/*/SKILL.md), ships behavioral evals — three to eleven per skill —
plus a trigger-accuracy query set of at least sixteen queries (298 across
the corpus; skills/*/evals/evals.json, skills/*/evals/triggers.json), and
the whole corpus lints clean against the shakespii anatomy contract.

## How it works

A skill is born in the skill-authoring domain (interview → draft → critique
→ refine, per `authoring-skills`), quality-gated by the shakespii CLI
(lint, deterministic tests, optional LLM-run stages, per `using-shakespii`),
and copied into a provider's skills directory only through
`shakespii install`'s gate check — the commands live in
[operations.md](operations.md). At runtime each agent provider reads the
installed `SKILL.md` frontmatter description to decide when the skill
fires; the body is the procedure the agent follows. How the sixteen skills
are laid out on disk is [architecture.md](architecture.md)'s story.

## Maintainer notes

- The git history starts from a known-good state: the initial commit
  `62bd07e` ("chore: baseline — pristine installed skills", 2026-07-11) is
  the pristine pre-M5d-migration snapshot of the then-installed skills;
  every change since is a commit on top of it.
- The corpus is personal, not published. Nothing here assumes an outside
  consumer; see the audit ledger and stale-claim reports before treating
  any skill as shareable.
