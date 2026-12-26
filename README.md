# ai-skills

Personal agent-skill corpus — the aggregation point for the skills I
maintain and install into my agent providers (`~/.claude/skills` and
friends): twenty-one skills, each a `skills/<name>/SKILL.md` with its references and evals.
Eight are owned here; thirteen are owned upstream and mirrored here —
`authoring-skills` and `using-shakespii` in
[ai-shakespii](https://github.com/vuphanse/ai-shakespii), and the ten
`ai-whisper-*` skills plus `writing-implementation-plans` in
[ai-whisper](https://github.com/ai-creed/ai-whisper). All are maintained
against the shakespii anatomy contract — linted, versioned, eval-backed, and installed through the gate,
never hand-copied. It serves one maintainer and the agents acting on their
behalf. [**creedify**](https://github.com/ai-creed/creedify) also installs nine of
the skills on other people's machines, always from the latest commit here.

Docs:

- [Overview](docs/overview.md) — what the corpus is, its seven behavior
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
  [skill-authoring](docs/domains/skill-authoring.md),
  [spec-and-planning](docs/domains/spec-and-planning.md).
- [Audit ledger](docs/audit-ledger.md) — every docs claim, its evidence,
  and the commit it was last verified at.

## License

[MIT](LICENSE). `ai-whisper-plan-execution` is ported from the superpowers
project, whose MIT notice is in
[its folder](skills/ai-whisper-plan-execution/LICENSE-superpowers).
