# ai-skills

Personal agent-skill corpus — the source of truth for every skill installed
into my agent providers (`~/.claude/skills` and friends): sixteen skills,
each a `skills/<name>/SKILL.md` with its references and evals, maintained
against the [shakespii](https://github.com/vuphanse/ai-shakespii) anatomy
contract — linted, versioned, eval-backed, and installed through the gate,
never hand-copied. It serves one maintainer and the agents acting on their
behalf; nothing here is published for outside consumption.

Docs:

- [Overview](docs/overview.md) — what the corpus is, its six behavior
  domains, and what it guarantees.
- [Architecture](docs/architecture.md) — the flat layout, per-skill
  anatomy, and the shakespii QA boundary.
- [Operations](docs/operations.md) — the lint / test / install commands
  and current gate state.
- Domains: [workflow-orchestration](docs/domains/workflow-orchestration.md),
  [worktree-app-integration](docs/domains/worktree-app-integration.md),
  [code-hygiene](docs/domains/code-hygiene.md),
  [mobile-ui-design](docs/domains/mobile-ui-design.md),
  [repo-documentation](docs/domains/repo-documentation.md),
  [skill-authoring](docs/domains/skill-authoring.md).
- [Audit ledger](docs/audit-ledger.md) — every docs claim, its evidence,
  and the commit it was last verified at.
