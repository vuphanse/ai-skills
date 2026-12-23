# The goal document

The one file this skill writes and later reopens. System design reads it as
its input, so the headings in "Shape" are a fixed contract: every heading is
present, in this order, with this wording.

## Contents

- [Where it goes](#where-it-goes)
- [Who can read it](#who-can-read-it)
- [Shape](#shape)
- [Where each part of the picture goes](#where-each-part-of-the-picture-goes)
- [Rules](#rules)
- [The record](#the-record)
- [Updating the document](#updating-the-document)
- [A draft](#a-draft)
- [The pointer line](#the-pointer-line)

## Where it goes

The owner's instruction file decides. Otherwise `docs/product-goal.md` in the
project. With no project folder, ask the owner where it should go, in a reply
of its own before the closing proposal. If older product-level text already
sits at that path, ask the owner for another path. The closing proposal names
the path, so the owner can change it there. A draft has no closing proposal:
when the owner named no place for it, write it at the default path, or in the
current folder when there is no project, and state the path.

A product has one goal document. When it is built in several repositories,
the document lives in one of them and every repository's instruction file
points at it.

## Who can read it

Unless you know that only the owner can read the place, write the **safe
form**:

- People are described by what matters about them ("a friend who is not an
  engineer") and never by name. This holds even when the owner would allow
  the name.
- A money figure appears only if the owner cleared it for the file. Otherwise
  the limit is named without its figure ("a cost limit per finished unit, set
  by the owner").

You know that only the owner can read the place when the owner said so, in
the conversation or in the instruction file. A private repository is not
enough, because it can be shared or made public later. Do not spend a
question on this. When only the owner can read the place, names and figures
are written as the owner gave them.

The owner always hears what is left out:

- in the closing proposal before the write, and in the hand-over message
  after it;
- on the short path, in the request to confirm;
- for a draft, in the message that states the path.

When a money figure is left out, say also that it goes in if the owner
clears it. When nothing is left out, say that.

## Shape

The lines under each heading say what goes there. Replace them with content.
Keep every heading: a section with nothing in it says so in one line, such as
"None." or "Not settled yet, see Unknowns."

```markdown
# <Product> — goal

Last changed: <date>. This document changes only in a goal conversation with the owner (see the last section).

## What this is

The product and what it offers, in two to five plain lines.

## Words used here

Terms this document uses that a new reader would not know.

## Why

The problem and who has it. What shows it is real, and how that is known.
What already exists that does this, and why this is still wanted.
What the owner wants from building it.

## Who it is for

Keep, share or sell. The first users and what they have. What the owner never
wants to do themselves.

## Where it is going

The destination, in a few lines. No criteria.

## The current stage

The state to reach, in a line or two. What it is for: to use, to learn or to
prove. Who it is for.

Accomplished:

1. **Point:** <what is true>
   **Judged by:** <who, or the count and where it comes from>. **On:** <the thing looked at, how many cases, from when>. **Costs:** <time or money to judge>.
   **Met:** <what it unlocks or allows>. **Not met:** <try again, change, stop, or the owner decides by a date>.

Left out of this stage: <what>.

Ends: <when its points are judged, on a date or at a budget>. Kept: <what>. Removed: <what, and when>.

## Later stages

One line each: who it is for and what unlocks it. Under a stage, the things
the current stage must not rule out.

## Limits

Money, time, attention.

## Principles

What it must always or never do.

## Not doing

What is out for good.

## Unknowns

Each with who or what can settle it: the owner later, a check, a trial,
something shown to people.

## For system design

### Fixed points

Each with the owner's reason.

### Questions

Each concrete, with the part of the goal it comes from.

## How this document changes

### The rule

1. This document changes only in a goal conversation with the owner.
2. Agents and builders read it and do not edit it. One that finds it wrong,
   silent or in conflict with a request says so to the owner and leaves the
   document alone. An unattended agent writes the conflict in its own report.
3. A request is a goal change when it changes who the product is for, what it
   offers them, what counts as accomplished, a limit or a principle, or when
   it belongs to a later stage.

### The record

Dated entries, newest first.
```

"The rule" is written into every goal document with these three statements.
Everything else under the headings is the product's own content.

## Where each part of the picture goes

| Part of the picture | Heading |
| --- | --- |
| Subject | What this is |
| Why | Why |
| Who | Who it is for |
| Destination | Where it is going |
| Current stage, accomplished, what is out of this stage, end of the stage | The current stage |
| Later stages | Later stages |
| Limits | Limits |
| Principles | Principles |
| What is out for good | Not doing |
| Unknowns the owner, a check, a trial or people can settle | Unknowns |
| Fixed points, and unknowns only system design can settle | For system design |
| Changes, closed stages and judgments of points | The record |

## Rules

- **Whose words.** Only what the owner said is written as the owner's. A call
  you made stays marked where it stands: "(the assistant's call, not the
  owner's)". Approval of a closing proposal does not take the mark off. It
  comes off when the owner answers that call and makes it theirs.
- **No status.** The document holds no status of the build: nothing about
  what is implemented, in progress, merged or released. A judgment of a point
  is not build status. It goes in the record.
- **No design.** No approach, architecture, stack, pieces or build order. The
  one exception is an owner's choice, written under "Fixed points" with the
  owner's reason.
- **Points.** Every point carries all five fields. A field the owner could
  not fill is listed under "Unknowns", or under "Questions" when only system
  design can settle it, and the point says where to find it.
- **A check's result** is written where the claim it settled lives, with how
  it is known and the limits of the check.
- **A goal-level decision** is written where its outcome lives, with the
  rejected options in one line each.
- **A reference example** the owner gave for a quality bar is written into
  its point, with the owner's words for what makes it work.
- **"Questions" is a hand-over,** written at the last change. It is not a
  live list. System design answers the questions in its own documents and
  does not edit this one. At the next goal conversation, the questions that
  the project shows as answered are dropped on the owner's confirmation, and
  the record entry says so.
- **Length.** The document should read in about five minutes. Cut detail that
  belongs to a design before cutting anything the owner said.

## The record

Dated entries, newest first, a few lines each. Each write adds one entry.
There are four kinds, and a draft has its own (see "A draft"):

- **First version.** The date and "first version". A first run adds this one
  entry.
- **A change.** What changed, on what evidence, and what it invalidated.
- **A closed stage.** What it was for. The state of each point: met, not met
  or never judged, with the owner's reason for any point left unmet or
  unjudged. What it taught. What is kept, and what is removed and when. When
  a change closed the stage, the same entry says what changed and on what
  evidence, with each limit or principle that was amended or dropped.
- **A judgment of a point,** while its stage is open. The point, the result,
  the evidence and who judged. When the judgment also changes the document,
  such as a reference example added to the point, the same entry says what
  changed.

For example, in a goal document for a bookkeeping tool:

```markdown
- **2026-04-10. Stage closed: "works for me".** It was to use: the owner's
  own books for one quarter. Point 1 met: the quarter closed with no fix by
  hand. Point 2 never judged: the owner did not time the monthly close, "it
  was clearly fast enough". Taught: the import is the hard part, not the
  reports. Kept: everything. Removed: nothing.
- **2026-03-02. Judgment: point 1.** Met. The first quarter closed with no
  fix by hand. Judged by the owner on the closed books.
- **2026-02-20. Change: the owner's time, from one evening a month to two.**
  Evidence: the owner's statement after the first monthly close.
  Invalidated: nothing in this document.
- **2026-02-01. First version.**
```

## Updating the document

- **After an approved closing proposal on the full path.** Rewrite the
  sections the change touches, as settled. Sections it does not touch stand
  word for word. Add one entry to the record for the closed stage, which
  also carries the change. "Unknowns" and "Questions" become the lists the
  proposal gave: an unknown that concerned only the closed stage goes, and so
  does a question the proposal listed as answered. Say so in that entry.
  Update "Last changed". Every heading stays, in order.
- **After a confirmed short-path change.** Change only what the request to
  confirm named. That is the section the change lives in. It can also be a
  limit or principle the owner confirmed as amended or dropped, in its own
  section; an unknown the change settles, whose line is removed from
  "Unknowns"; a question for system design the owner raised, which is added;
  and a question the request named as answered, which is dropped. Add one
  record entry and update "Last changed". Touch nothing else.
- **Never** rewrite a standing section for style, reorder the headings, or
  remove a record entry.

## A draft

Written when the owner stops a first run and asks for what there is.

- The first line under the title is the mark, and the "Last changed" line
  follows it:

  ```markdown
  Draft. The goal conversation stopped on <date> before a closing proposal. Unsettled parts are listed under "Unknowns".
  ```

- Every heading is present. A settled part is written as usual. A part that
  is not settled says "Not settled yet, see Unknowns." in its own section and
  is listed under "Unknowns" with who or what can settle it.
- The safe form applies as it does to any other write.
- The record holds one entry: the date and "draft".
- No pointer line is proposed.

A draft is resumed on the first way in, at its unknowns. When a closing
proposal on it is approved, remove the mark, complete the sections and add a
"first version" entry to the record. An approved document is never replaced
by a draft.

## The pointer line

One line for the project's agent instruction file (`AGENTS.md`, `CLAUDE.md`
or similar). Propose it in the hand-over message, and write it only on the
owner's yes, near the top of the file:

```markdown
Product goal: `<path>`. Read it before proposing or designing anything. If a request is a goal change (see "The rule" in that file), say so before acting on it. Do not edit the file outside a goal conversation with the owner.
```

- With no instruction file, give the line and leave it to the owner. Ask
  nothing about it and create no file.
- If the instruction file already points at the document, propose nothing.
- If it points at older product-level text, propose replacing that pointer,
  and say what the old text holds that the goal document does not.
- A draft gets no pointer line.
- When a product is built in several repositories, each repository's
  instruction file gets the line, and all of them point at the one document.
