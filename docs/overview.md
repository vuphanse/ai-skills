# Overview

## What this does

ai-skills is a personal corpus of twenty-one agent skills — packaged instruction
sets that teach a coding agent a repeatable job. The corpus is the
aggregation point for the skills the owner maintains and installs into
their agent providers (`~/.claude/skills` and friends); all twenty-one are
installed there, though not everything installed there comes from this
repo. Eight skills are owned here, and thirteen
are mirrors owned upstream: two in ai-shakespii (see
[skill-authoring](domains/skill-authoring.md)) and eleven in ai-whisper
(the ten `ai-whisper-*` skills, see
[workflow-orchestration](domains/workflow-orchestration.md), and
`writing-implementation-plans`, see
[spec-and-planning](domains/spec-and-planning.md)). Its skills cluster into
seven behavior
domains, each with a page under `docs/domains/`:

- **[workflow-orchestration](domains/workflow-orchestration.md)** — ten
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
- **[spec-and-planning](domains/spec-and-planning.md)** —
  `shaping-product-goals`, `shaping-specs`,
  `writing-implementation-plans` and `diagnosing-bugs`: from a seed idea to
  a product goal, to an approved spec, to an implementation plan, and from a
  bug to a report a run can take.

What the corpus guarantees: every skill carries `version:` frontmatter
(skills/*/SKILL.md), ships behavioral evals — three to twenty-two per skill —
plus a trigger-accuracy query set of at least sixteen queries (408 across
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
fires; the body is the procedure the agent follows. How the twenty-one skills
are laid out on disk is [architecture.md](architecture.md)'s story.

## Maintainer notes

- The git history starts from a known-good state: the initial commit
  `62bd07e` ("chore: baseline — pristine installed skills", 2026-07-11) is
  the pristine pre-M5d-migration snapshot of the then-installed skills;
  every change since is a commit on top of it.
- The corpus is personal, but it has outside users: **creedify** installs nine of
  the skills on other people's machines, from the latest commit on the default
  branch. A change to one of those nine reaches them on their next run.
