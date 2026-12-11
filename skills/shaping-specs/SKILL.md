---
name: shaping-specs
description: "Use when the user asks to brainstorm, design, shape or spec something before it is built — 'brainstorm X', 'design X before building it', 'shape this idea into a spec', 'think through the options for X' — holding a design conversation that stays open until the user approves closing, laying out every real decision with full option reasoning, then writing a spec or an idea note. Not for fully specified small tasks, bug reports, or starting a workflow on an existing spec."
version: 0.1.0
---

# shaping-specs

## Intent

Hold a design conversation with the user and end it in the right written
artifact: a spec, a workflow input, or an idea note. Design conversations go
wrong in two ways. They close as soon as the user picks an approach, before
the user has finished asking. And they show options once, thinly, with the
weak ones already removed. This skill keeps the conversation open until the
user says it is done, and shows its full reasoning for every real decision.

## Inputs

- The request: an idea, feature, change or problem, anywhere from fuzzy to
  nearly settled.
- What the user pointed at: files, notes, a spec, or earlier parts of this
  conversation. What the conversation already established counts as settled.
- Optional, used when present and skipped when absent:
  - the project's code and docs;
  - the user's instruction file (`CLAUDE.md`, `AGENTS.md` or similar), for
    where documents go;
  - a project memory or decision store, if the agent has a tool for one;
  - the ai-whisper artifact contract: `ai-whisper-workflow/references/input-artifacts.md`
    under the agent's skills directory (`~/.claude/skills`, `~/.codex/skills`
    or the project's own), or a path the user names.

## Preconditions

- A user who can reply. This is a conversation; the skill never decides alone
  that it is over.
- Read access to the project, if there is one. Write access is needed only
  for the final artifact.
- Nothing else. No other skill, memory tool, workflow tool or subagent tool
  is required.

## Procedure

### 1. Read before the first reply

Read what the user pointed at and the code it touches, until you can say how
the relevant parts work today and what the change would touch. If the agent
has a memory or decision store, recall what it holds for this area. Never ask
what the project, its stored decisions or the conversation so far already
answers, and never reopen what the user has already decided.

### 2. First reply

- Restate the request in your own words.
- Report what you found that bears on it.
- Ask one question about the largest open point, and say what the answer
  would change.

Do not present ways to build it yet. That comes once you understand what the
user wants. The one exception is a task with no real decision (step 5).

### 3. The conversation

- Ask one question at a time. Make each specific to this project and build it
  on the last answer or on something you found.
- When a part becomes clear, play it back briefly. Mark what the user said
  apart from what you filled in. What you filled in is your call, stated with
  its reason, never something the user agreed to.
- When the user asks a question, answer it in full before anything else. A
  question is never approval, even when it follows a choice. "Option 1. How
  would the pieces fit together?" gets the layout of option 1, not a spec.
- A throwaway build the user agreed to may be made to learn something. It
  stays labelled throwaway. Keeping its output is a new request.

### 4. Decisions

A decision is real when more than one answer is viable, given what the user
wants and what the code does today. For every real decision, at any level of
the design, present:

1. each viable option, concretely enough to picture and grounded in what the
   project does today;
2. for each option: pros, cons, cost, risk, and what it rules out later;
3. the tradeoff as a choice rule: "pick A if X matters most, B if Y";
4. your recommendation and the criterion that decided it;
5. the options you rejected, each with a one-line reason.

Rules:

- Never invent an option. If only one answer is viable, say so and list the
  alternatives you ruled out, one line of reason each.
- Depth follows the number of real decisions, not the size of the work. Full
  reasoning is the default.
- If the user asks for it quick, the whole reply is the recommendation with
  its deciding criterion in one sentence, then one short line per option: a
  single clause each, not a sentence that packs in pros and cons. Still name
  every option, rejected ones included. Leave out the choice rule, side
  proposals and what comes next; the user can ask for more.
- A choice records the decision. It does not start the write-up. Go on to the
  next open point, or to the closing proposal if none is left.

### 5. Closing proposal

Propose closing only when you can describe concretely what will be built and
no real decision is open. The proposal contains:

- the goal, restated in your own words;
- the decisions made;
- the calls you made on the user's behalf, marked as yours;
- anything still open, or a statement that nothing is.

End by asking whether this captures what they want and whether anything needs
more discussion. Write nothing until the user approves. If they raise
something instead, the conversation is open again: update the affected
decisions, say what else the change touches, and make a new proposal later.

When the request and the code leave no real decision, the first reply may be
the closing proposal itself: the goal, the one approach, and the alternatives
you ruled out with reasons. The same approval rule applies.

### 6. Write the artifact

After approval, and only then:

1. Pick the artifact. If the ai-whisper contract is present, read it, say
   which of its artifact types fits and why, and write to the shape it
   requires. If it is absent, write the default spec.
2. Pick the location. The user's instruction file decides. Otherwise the
   contract's location, if a contract is in use. Otherwise
   `docs/specs/YYYY-MM-DD-<topic>-design.md`.
3. Write it, following [references/artifacts.md](references/artifacts.md).
   The default spec has seven sections: goal and why, non-goals, behavior or
   design, decision log, acceptance criteria, verification, left to the
   builder. Your own calls stay marked as yours in the file.
4. If the work had one or more real decisions, run the builder check from
   the same reference file before handing over.

### 7. Hand over and stop

State the path you wrote and list the calls you made, so the user can check
them while reading. Name the next step, for example the skill that starts the
matching workflow. Then stop. Do not start a workflow, a plan or an
implementation, and do not invoke another skill to do so.

### Parking an idea

The user can end the conversation at any point by parking it: "not a spec
yet", "put it under ideas". Write the idea note described in
[references/artifacts.md](references/artifacts.md) to the place they name, or
to `docs/ideas/YYYY-MM-DD-<topic>.md`, and state the path. Write no spec and
run no builder check. Do not suggest parking yourself; it is the user's call.

## Output

One of three files, written only after the user approves or parks:

- a default spec with the seven sections in step 6;
- an ai-whisper input artifact in the shape its contract requires;
- an idea note with four parts: the idea, what was settled, what is still
  open, and what would make it worth a spec.

Every outcome ends with a message that states the file's path. Shapes for all
three are in [references/artifacts.md](references/artifacts.md).

## Examples

A real decision. The app publishes videos to one platform through a single
publisher module and a retry queue. The user wants three more platforms,
through each platform's own API, and says: "Lay out the ways to build it."

The reply:

> **A. Shared foundation, one implementation per platform.** One publish-job
> model, shared token storage and the existing queue. Each platform gets its
> own module behind a common interface.
> Pros: a platform's quirks stay inside its module; the fourth platform costs
> one module. Cons: the current publisher has to be split first. Cost: the
> split has to land before the first new platform works. Risk: the interface is guessed
> from one platform and has to bend for the second. Rules out: nothing later.
>
> **B. One generic uploader driven by a per-platform config table.**
> Pros: least code if the platforms behave alike. Cons: they don't; chunked
> upload and review states differ, so the config grows conditions. Cost: fast
> for the first platform, slower for each one after. Risk: one change can
> break every platform. Rules out: platform-specific features without a
> rewrite.
>
> **Choice rule:** pick A if you expect the platforms to keep diverging, B if
> you want the second platform live soonest and accept a rewrite later.
>
> **Recommendation:** A. The deciding criterion is isolation: you accepted
> each platform's app review, so each will change on its own schedule.
>
> **Rejected:** driving each platform's upload page in a browser (breaks
> their terms); a third-party aggregator (you ruled it out for direct APIs).
>
> Which way do you want to go?

The user answers: "Go with A. Recap how a publish would flow through it."
The next reply walks through the flow from the Publish button to the
per-platform module and back. It records A as decided. It does not write the
spec, because the user asked a question and has not approved a closing
proposal.

## Anti-patterns

- Writing the spec on the pick. "Go with A" settles one decision. The user's
  next message is often a question about A.
- Treating a question as approval, or answering it in a line on the way to
  the write-up.
- Dropping weak options silently. The user wants to see what was rejected and
  why, in one line each.
- A tradeoff given as a single clause ("simpler but less flexible") in place
  of pros, cons, cost, risk and what it rules out.
- Inventing a second option for a task that has one sensible answer.
- Presenting ways to build something before knowing what the user wants.
- Recording your own call as the user's decision.
- Writing a spec when the user parked the idea, or adding acceptance criteria
  to an idea note.
- Starting a plan, a workflow or the implementation after the hand-over.
- Using this skill for a fully specified small task, a bug report, or a
  request to start a workflow on a spec that already exists.
