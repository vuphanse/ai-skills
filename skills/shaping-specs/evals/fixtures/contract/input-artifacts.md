# ai-whisper input artifacts

Stand-in for the contract file ai-whisper will publish. It exists so the
routing eval has something to read. Replace it with a copy of the real
contract once that ships.

Each workflow takes one input artifact. Its reviewers reject an artifact that
does not have the shape given here.

## SDD spec

Use for: a feature that takes several tasks and whose design is settled.
Started with: the `ai-whisper-sdd` skill, given the spec's path.
Location: `docs/specs/YYYY-MM-DD-<topic>-spec.md`

Required sections, in this order and with these headings:

1. `## Problem` — what is wrong or missing today, and for whom.
2. `## Scope` — what is in, then what is out.
3. `## Requirements` — a numbered list, each item labelled `R1`, `R2`, and so on.
4. `## Acceptance` — one checkable statement per requirement, citing its `R` label.
5. `## Verification` — the command or procedure that shows the work is done.
6. `## Decisions` — each decision, the options considered, the choice and the reason.

## Quick-task brief

Use for: one small, fully decided change.
Started with: the `ai-whisper-quick-task` skill.
Location: `docs/briefs/YYYY-MM-DD-<topic>.md`

Required sections: `## Task`, `## Context`, `## Done when`, `## Out of scope`.

## Bug report

Use for: behavior that is wrong today.
Started with: the `ai-whisper-bugfix` skill.
Location: `docs/bugs/YYYY-MM-DD-<topic>.md`

Required sections: `## Symptom`, `## Expected`, `## Steps to reproduce`,
`## What is known`.

## Deliberation seed

Use for: an idea too unsettled to design, where the options themselves need research.
Started with: the `ai-whisper-deliberation` skill.
Location: `docs/seeds/YYYY-MM-DD-<topic>.md`

Required sections: `## Idea`, `## Why now`, `## Unknowns`.

## Ralph goal file

Use for: open-ended work toward a measurable goal, done in many small steps.
Started with: the `ai-whisper-ralph` skill.
Location: `docs/goals/<topic>-GOAL.md`

Required sections: `## Goal`, `## Acceptance criteria`, `## Constraints`.
