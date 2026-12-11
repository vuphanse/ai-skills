# Artifacts

Shapes for the three files this skill writes, and the builder check that runs
on a finished spec. Write in plain language. A builder who was not in the
conversation should be able to work from the file alone.

## Contents

- [Default spec](#default-spec)
- [ai-whisper input artifact](#ai-whisper-input-artifact)
- [Idea note](#idea-note)
- [Builder check](#builder-check)

## Default spec

Path: `docs/specs/YYYY-MM-DD-<topic>-design.md`, unless the user's
instruction file names another place.

```markdown
# <Topic> — design

Status: approved <date>

## Goal and why

What this is for, who it serves, and why it is wanted now.

## Non-goals

What this deliberately leaves out.

## Behavior

What gets built, concretely: what it does, in which cases, and what the user
sees. Use "Design" as the heading when the work is structural.

## Decision log

| # | Decision | Options considered | Choice | Reason |
| --- | --- | --- | --- | --- |

One row per real decision, rejected options included. Mark a row "my call"
when you made the choice and the user did not.

## Acceptance criteria

1. A numbered list. Each item is something a person or a test can check.

## Verification

The command or the procedure that shows the work is done.

## Left to the builder

What the conversation did not settle and a sensible builder can decide.
```

Rules:

- Every section is present. If a section has nothing in it, say so in one
  line; do not drop the heading.
- Only what the user said goes in as theirs.
- An acceptance criterion that cannot be checked is not one. Reword it or
  move it to the goal.

## ai-whisper input artifact

When the contract file is present, it replaces the default spec:

1. Read the contract. It lists the artifact types, when each is used, the
   sections each requires and where each goes.
2. At the closing proposal, or right after approval, say which type fits and
   why. Several tasks with a settled design is a spec for the spec-driven
   workflow. One small decided change is a quick-task brief. Wrong behavior
   today is a bug report. An idea whose options still need research is a
   deliberation seed. Open-ended work toward a measurable goal is a goal
   file. If the contract describes its types differently, the contract wins.
3. Write the file with the contract's headings, order and labels, exactly.
   Workflow reviewers reject an artifact that departs from them.
4. If the contract's shape has no place for something the conversation
   settled, such as your own calls, put it in the closest section and say so
   in the hand-over message.
5. Name the skill or command the contract gives for starting the workflow.
   Do not run it.

## Idea note

Path: where the user says, otherwise `docs/ideas/YYYY-MM-DD-<topic>.md`.

```markdown
# <Topic> — idea

Parked <date>.

## The idea

Two to five lines.

## Settled so far

What the conversation decided, with the reason where there was one.

## Still open

The questions nobody has answered yet.

## What would make it worth a spec

The evidence, decision or event that should bring this back.
```

Keep it under a page. It has no acceptance criteria and no verification
section, and the builder check does not run on it.

## Builder check

Run it on a default spec or a workflow artifact when the work had one or more
real decisions. Skip it for no-decision work and for idea notes.

With a subagent tool, start a fresh subagent that has not seen the
conversation and give it this brief along with the file's path:

> Read this spec as the person who has to build it. You cannot ask anyone a
> question. List everything you would still have to guess: missing behavior,
> cases the spec does not cover, terms it does not define, criteria you could
> not check. For each, say what you would guess and what would change if the
> guess were wrong. Do not review the design itself.

Without a subagent tool, read the file yourself as that builder, start to
finish, before handing it over.

Sort what comes back into three piles:

- **Already answered** by the conversation or the project. Put the answer in
  the file.
- **Minor.** A sensible builder could settle it without changing what gets
  built. Settle it and mark it in the file as your call.
- **The user's.** Only they can answer, and the answer changes what gets
  built.

Bring the third pile to the user in one message, most important first, then
update the file with their answers. This is the only round of questions the
check produces. If the third pile is empty, hand the file over.
