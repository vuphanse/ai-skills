# Repo documentation

## What this does

`repo-docs-maker` turns a repository into documentation a human can trust:
plain-English pages where every claim cites the code or test that proves
it, plus an audit ledger that makes re-verification mechanical. The docs
suite you are reading — including `docs/audit-ledger.md` — is this skill's
own output run on its home repo.

## How it works

The skill runs in three modes — generate, audit, update — and refuses to
write what it cannot evidence: claims come from inspected code and tests,
never from existing prose (skills/repo-docs-maker/SKILL.md:3,40). Docs
that predate the ledger are inducted: split into claims, evidenced,
ledgered, with failures reported as stale or aspirational
(skills/repo-docs-maker/SKILL.md:33). Its evals run the full
generate/audit loop against fixture repos under
skills/repo-docs-maker/evals/fixtures/.

## Maintainer notes

- The mandatory suite shape (README + overview/architecture/operations +
  domains + ledger) lives in the skill's references, not per-repo
  judgment — restructuring this repo's docs means changing the skill.
- Repo-agnostic: no ecosystem dependency; a candidate for public sharing.
