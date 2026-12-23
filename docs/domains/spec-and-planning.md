# Spec and planning

## What this does

Four skills cover the work that comes before a build or a fix: one turns a
seed idea into a goal document for the whole product, one turns an idea for
one piece into an approved spec, one turns an approved spec into an
implementation plan a builder can follow, and one turns a bug into a report
a bug-fixing run can take. None needs ai-whisper or any other skill;
they work together in an ordinary session and inside a workflow.

## How it works

- **Shaping a product goal.** `shaping-product-goals` (v0.1.0) holds the
  conversation between a seed idea and system design, and ends it in one
  goal document: what is being built, for whom, what counts as accomplished
  at each stage, and why (skills/shaping-product-goals/SKILL.md:3,11-17).
  Every point of "accomplished" names who judges it, on what, at what cost,
  and what each result decides. The skill offers checks that build nothing,
  cheapest first, runs only the ones the owner approved, and never runs a
  trial. It writes the document only after the owner approves, then stops
  before any design (skills/shaping-product-goals/SKILL.md:104-142,188-198).
  It also reopens an existing goal document when the audience, the offer, a
  stage, a limit or a principle changes: a new audience, a new purpose for
  the stage or its end closes the stage, and any other change amends one
  section (skills/shaping-product-goals/references/second-way-in.md:32-56).
  The document's headings are fixed
  (skills/shaping-product-goals/references/goal-document.md:61-160).
- **Shaping a spec.** `shaping-specs` (v0.1.0) holds a design conversation
  that stays open until the user approves closing, lays out every real
  decision with full option reasoning, then writes a spec or an idea note
  (skills/shaping-specs/SKILL.md:3).
- **Writing and reviewing a plan.** `writing-implementation-plans` (v0.2.0)
  writes a plan from an approved spec, revises one after review findings,
  and reviews one against its spec
  (skills/writing-implementation-plans/SKILL.md:3). The plan carries a
  coverage table that ties every spec requirement to a task and a test.
  The writer and the reviewer run the same checks
  (skills/writing-implementation-plans/references/checks.md).
- **Diagnosing a bug.** `diagnosing-bugs` (v0.1.0) investigates a bug the
  user brings and always ends in one bug report
  (skills/diagnosing-bugs/SKILL.md:3,11-17). It reproduces before it names a
  cause, and marks a cause "confirmed" only when an observation proves it;
  a cause read from the code is "suspected"
  (skills/diagnosing-bugs/SKILL.md:60-103;
  skills/diagnosing-bugs/references/method.md:72). The report has fixed
  headings and a status line that says whether the bug was reproduced and
  whether the report is ready for an unattended run; a bug that cannot be
  reproduced still gets a report
  (skills/diagnosing-bugs/references/report.md:17-64;
  skills/diagnosing-bugs/SKILL.md:105-109). It fixes the bug or opens an
  issue only when the user asks, and never starts a workflow
  (skills/diagnosing-bugs/SKILL.md:135-174).

## Maintainer notes

- `shaping-product-goals`, `shaping-specs` and `diagnosing-bugs` originate
  here.
- The evals of `diagnosing-bugs` run code and need the same sandbox
  (skills/diagnosing-bugs/README.md:38-40).
- Run the evals of `shaping-product-goals` only in a sandbox: its trigger
  queries name files that do not exist, and a session with permission checks
  skipped may search the machine for them
  (skills/shaping-product-goals/README.md:38-41).
- [ai-whisper](https://github.com/ai-creed/ai-whisper) owns
  `writing-implementation-plans`, at
  `packages/cli/skills/writing-implementation-plans/`, because its SDD
  workflow's plan-writing prompts depend on it. The copy here is a
  downstream mirror, adopted 2026-12-13 and last copied forward at 0.2.0
  on 2026-12-20, identical to upstream each time.
  Never edit the mirror: change the skill in ai-whisper, then copy the
  directory forward and confirm `diff -r` prints nothing.
