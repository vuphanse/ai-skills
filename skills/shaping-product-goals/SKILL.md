---
name: shaping-product-goals
description: "Use when the user brings a seed idea or concept draft for a new product or project, to settle what it is, who it is for and what counts as done; or revisits an existing product's goal: changes who it is for, how it is marketed, what it offers, what counts as done, a limit or principle; reports a finished stage, check or trial result; or asks where things stand against the product goal. Writes or updates one goal document. Not for features, bugs, specified tasks, system design or stack choices."
version: 0.1.0
---

# shaping-product-goals

## Intent

Hold the conversation between a seed idea and system design, and end it in
one goal document: what is being built, for whom, what counts as accomplished
at each stage, and what purposes it serves. Reopen it when the goal changes.

Products go wrong before the first spec: facts only the owner holds arrive
late, "done" cannot be judged, and the audience changes unasked. So ask
early, and name what stays unknown.

## Inputs

- The seed for a new product or project: a sentence, a few lines or a
  document. For a product with a goal document: what the owner announces,
  brings back or asks. The owner is the user, who has the idea and decides.
- What the owner pointed at.
- When present: the project's documents, its agent instruction file
  (`AGENTS.md`, `CLAUDE.md` or similar), and what a memory or decision store
  holds for this product.

## Preconditions

- An owner who can reply.
- Write access for the goal document. No project folder, instruction file,
  other skill or special tool is required.

## Procedure

### 1. Find the way in

Look for a goal document at the path the project's instruction file names,
then at `docs/product-goal.md`. A file is one when it has the headings in
[references/goal-document.md](references/goal-document.md) and no "Draft"
mark.

- **First way in.** There is none, and the owner brings a seed for a new
  product or project, or a change to a product that has none. Go on to
  step 2, or step 3 when the conversation is under way.
- **Second way in.** There is one, and the owner announces a change to who
  the product is for, what it offers, what counts as accomplished, a limit or
  a principle; says a stage is done or judges a point; asks where things
  stand; or brings back the result of a check or a trial. Go to step 9.

For older product-level text, a draft, a seed where a goal document exists,
or a goal document you cannot find, follow "Less common starts" in
[references/picture.md](references/picture.md).

### 2. First reply on a seed

Read the inputs first, and never ask what they answer. Run no check yet.
Answer first any question, or request for your view, that came with the
seed. Then give, in order:

1. The idea in your own words, in a few lines.
2. What already exists that it builds on, and the gap. With nothing to build
   on: what the seed settles and what it leaves open.
3. The largest open point: usually a word nothing defines, or more than one
   candidate for the product.
4. One question that settles that point directly, and what the answer would
   change.
5. The route in a line or two: one goal document at the end, written only on
   the owner's approval, and no system design here.

No approach, architecture, stack or build plan. When the seed and the project
settle most of the picture, the reply may be the closing proposal (step 7)
instead.

### 3. The conversation

It settles **the picture**: subject, destination, why, who, the current
stage, accomplished, limits, principles, not doing, later stages and the end
of the stage. A stage is a state of the product that the owner will judge,
for a named audience, before deciding what comes next. It is not a build
phase. Read [references/picture.md](references/picture.md) before your first
reply, even when you join a conversation midway: it says what each part
holds, what to ask and in which order.

- One question per reply, specific to this idea and built on the last answer
  or on something you found.
- Play back every statement in the owner's last message, and each part when
  it becomes clear, keeping apart what the owner said, what you found and
  what you propose. An unconfirmed guess is never recorded as the owner's.
- Answer the owner's question in full before anything else. A question is
  never approval. A design-level question gets step 6.
- "I don't know yet" makes the part an unknown, with who or what can settle
  it.
- A personal detail or a list of examples, in the seed or in an answer, is
  not a constraint or the scope while the conversation leaves that open. Ask
  which it is before you rely on it, and at once when a list could be the
  scope of the current stage.
- Before any closing proposal on a first run, ask: "If it works as you
  picture it, do you keep it, share it or sell it?" Skip it only when the
  seed or the project answers it. Who looks at a result, or who helps, is not
  an answer.

### 4. Points of "accomplished"

A point is one thing that must be true for the current stage to count as
accomplished. It states five things:

- what is true;
- who judges it;
- on what: the thing looked at, how many cases, from when;
- what judging costs the judge, in time or money;
- what each result decides: what "met" unlocks and what happens on "not met".

A field the owner cannot fill becomes a named unknown or a question for
system design, never a blank or an invention. A rule you propose for a result
stays yours until the owner confirms it. See "Points of accomplished" in
[references/picture.md](references/picture.md) for an example, the questions
to ask, and a bar the owner cannot yet describe.

### 5. Checks and trials

A check settles a claim the goal rests on without building anything, such as
a count from history or logs, or a lookup of who already does this.

- Offer one when the claim it settles is the most consequential open point,
  cheapest first. The offer is the reply's one question. It states what the
  check would settle, what it costs, whether anything leaves the owner's
  machine, and what each result would change in the picture. Run nothing the
  owner has not approved.
- Report what you looked at, the result, its limits and what it changes in
  the picture. If the seed's claim does not hold, as when the problem it
  names is the smaller part of what was found, say "this contradicts the
  seed", never "partly supports", and name the parts it reopens. Do not go on
  to what to build.

A trial is anything that builds, a run by hand, or anything judged by eye or
ear. Never run one or offer to run one here, even on the owner's order. Say
why it is a trial and where it goes. A trial of the product becomes the
purpose of a stage or a question for system design. A trial of anything else
becomes an unknown, with the trial named as what settles it. Follow "Checks"
and "Trials" in [references/picture.md](references/picture.md) for the rest.

### 6. Decisions

**Goal-level** decisions concern the audience, the offer, what counts as
accomplished, limits, principles or stages. When more than one answer is
viable, present each option concretely, as what would hold and not as a
design, with pros, cons, cost, risk and what it rules out later. Add a choice
rule ("pick A if X matters most, B if Y"), your recommendation with the
criterion that decided it, and the options you rejected, each with a one-line
reason. Never invent an option. A choice records the decision and does not
start the write-up.

**Design-level** questions concern approach, architecture, stack, pieces or
build order. Compare no options and recommend no approach, even when asked
which is better: that is system design, a separate conversation that starts
from this document. Explain a term if asked. Say what the goal so far
implies, as requirements for an answer and not a verdict on an option. Record
the question for system design, with what the owner wants from the answer. A
choice the owner has made, or insists on making now, becomes a fixed point
with the owner's reason. Say so when asked whether to decide now.

### 7. Closing proposal

Propose closing only when every part is settled or named as an unknown and no
goal-level decision is open. A call of yours the owner has not answered goes
in as yours and does not hold it back. Read
[references/goal-document.md](references/goal-document.md) first. The
proposal contains:

- the picture in short, with every point's five fields;
- the unknowns, each with who or what can settle it;
- the fixed points and the questions for system design;
- your own calls, marked as yours;
- the path: `docs/product-goal.md`, unless the owner's instruction file names
  another;
- what will be left out of the file: every person's name and each money
  figure the owner did not clear, unless you know that only the owner can
  read the place;
- anything still open, or that nothing is.

End by asking whether this captures what the owner wants and whether anything
needs more discussion. Write nothing until the owner approves. If the owner
raises something, the conversation is open again. Propose no pointer line
yet.

### 8. Write, hand over and stop

Only after approval, write the document as
[references/goal-document.md](references/goal-document.md) says.

Then send one message: the path, your own calls, what you left out of the
file, the next step (system design, starting from "For system design"), and
the pointer line, as "The pointer line" in that reference says. Adding it to
an instruction file is the message's one question, and you write it only on
the owner's yes. Then stop. Start no design, spec, plan or build, and invoke
no other skill.

### 9. The second way in

Read [references/second-way-in.md](references/second-way-in.md) before the
first reply, and follow it: the stage report, the full path for a new
audience, a new purpose for the stage or its end, and the short path for any
other change. On either path, plan no build.

### 10. Stopping early

If the owner stops and asks for nothing, write nothing. If the owner asks for
what there is during a first run, write a draft as "A draft" in
[references/goal-document.md](references/goal-document.md) says, say what was
left out of the file or that nothing was, and propose no pointer line. An
approved document is never replaced by a draft.

## Output

One goal document per product, in the shape of
[references/goal-document.md](references/goal-document.md), written or
changed only after the owner approves a closing proposal, confirms a
short-path change, or asks for a draft. On the owner's yes, one pointer line
in the project's instruction file. Every write ends with a message that
states the path.

## Examples

**Input.** The subject is settled: a tool that turns one typed question into
a short explainer video for children, in two languages. "Why" says that
making one by hand takes days. Nobody has looked at what exists.

**Output.** The next reply offers a check as its one question:

> "Why" rests on a claim we can check without building anything: that nothing
> already does this whole job. A lookup would settle it, in about ten minutes
> of searching. The searches leave your machine. They describe the idea in
> general terms, with no name of yours or of the product. If something
> already does the whole job in both languages, we go back to "why" and ask
> what yours would add. If nothing does, "why" stands, with the limits of the
> lookup written next to it. Shall I run it?

## Anti-patterns

- Design in the first reply, or reworking the idea when the owner wants the
  goal set.
- Turning a personal detail or a list of examples into a requirement.
- A threshold with no judge, or a first stage described only as a build.
- Starting a trial the owner ordered, or offering mockups.
- Answering a change of audience with a build order or a list of specs.
- Using this skill for a feature, a bug or any change that is not a goal
  change.
