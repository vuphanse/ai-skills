# Code hygiene

## What this does

`anti-slop-comments` audits and repairs source-code comments — the
redundant, spec-referencing, AI-generated-filler kind — without ever
changing what the code does.

## How it works

The skill runs in three modes: review (judge comments in changed code),
audit (judge without editing), and cleanup (minimal behavior-preserving
rewrites), keeping only comments that state what the code cannot —
surprising external behavior, why the simpler-looking approach is wrong
(skills/anti-slop-comments/SKILL.md:16-20). Its trigger contract explicitly
excludes neighboring jobs: READMEs, API docs, release notes, and general
code review (skills/anti-slop-comments/SKILL.md:3).

## Maintainer notes

- At eleven behavioral evals (skills/anti-slop-comments/evals/evals.json),
  this is the most heavily eval-backed skill in the corpus — comment
  judgment is subjective, so the evals carry the definition of "slop".
- Repo-agnostic: no ecosystem dependency; a candidate for public sharing.
