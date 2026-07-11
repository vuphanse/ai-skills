# ai-skills

Personal agent-skill corpus — the source of truth for the skills installed into
my agent providers (`~/.claude/skills` and friends).

Every skill here is maintained against the [shakespii](https://github.com/vuphanse/ai-shakespii)
anatomy contract: linted, versioned, eval-backed, and installed through the gate —
never hand-copied:

```bash
shakespii lint skills --corpus          # audit everything
shakespii test skills/<name>            # deterministic eval checks
shakespii install skills/<name> --force # gate-checked install into the live corpus
```

The initial commit is the pristine pre-migration state of the installed skills
(M5d baseline, 2026-07-11); every change since is a reviewed diff.
