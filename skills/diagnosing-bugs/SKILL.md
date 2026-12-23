---
name: diagnosing-bugs
description: "Use when the user brings wrong behavior and wants it debugged, investigated or written up: 'debug this', 'why does X happen', 'find the root cause', 'look into this failing test', 'write a bug report for this', 'fix this bug' with no cause known. Reproduces first, tests one hypothesis at a time, and always ends in a bug report a workflow can run unattended. Fixes or files an issue only on request. Not for features, reviews, specified fixes or starting a workflow on a report."
version: 0.1.0
---

# diagnosing-bugs

## Intent

Investigate a bug in the session and end in one bug report that someone who
was not here can act on: a person, a bug-fixing workflow, or an unattended
run. A thin report costs a whole failed run, so the report says what was
seen, what was only told, what the cause is and how sure that is, and whether
it is ready to be run unattended.

The fix is a separate step. It happens here only when the user asks for it.

## Inputs

- The wrong behavior, in the user's words: an error, a failing test, a
  symptom, a ticket.
- What the user pointed at: files, logs, output, a project folder.
- When present: the project's code and tests, its agent instruction file
  (`AGENTS.md`, `CLAUDE.md` or similar), a memory or decision store, and a
  bug-report contract (see step 5).

## Preconditions

- A user who brought the bug. This skill is not for a failing check you meet
  in the middle of other work.
- Write access for the report.
- Nothing else. No project folder, runner, issue tool, memory tool or other
  skill is required; each is used when present.

## Procedure

Two words are used throughout. **Observed** means you saw it yourself in this
session: output of something you ran, or a file or log you opened.
**Reported** means the user or a ticket said it, including text they pasted.
Keep the two apart in every reply and in the report.

### 1. Read before the first reply

Read what the user pointed at: the error text, the failing test, the files it
names. Look the symptom up in a memory store if you have one. Never ask what
the project or the conversation already answers.

### 2. First reply

- The symptom in your own words: what happens, and what was expected.
- What you found so far, each item marked observed or reported.
- What you will do next to reproduce it.

Propose no fix. If you cannot start without an answer (which build, which
account), ask one question and stop there. Otherwise carry on in the same
turn: the first reply is not a stopping point. Never ask more than one
question in a reply.

### 3. Investigate

Follow [references/method.md](references/method.md). In short:

1. **Reproduce.** Run the steps and see the wrong behavior yourself. Prefer a
   failing test, then a command, then steps by hand.
2. **Narrow.** Find where it first goes wrong.
3. **Test one hypothesis at a time.** State it, state the observation that
   would refute it, run the smallest check that produces that observation.
   A refuted hypothesis is kept, with what refuted it.
4. **Stop** when the cause is confirmed, when you have run out of
   hypotheses, or when the next check needs something the user has not
   approved.

Rules that hold throughout:

- A cause is **confirmed** only by an observation that proves it: a failing
  test that isolates it, a log that shows the whole chain, or a temporary
  change that makes the symptom go away and come back. A cause you got from
  reading code is **suspected**, however likely.
- A temporary change made to test a hypothesis is a probe. Revert it. It is
  not the fix.
- A stand-in you build for something you cannot run here (a mocked runtime,
  a simulated device, invented data) tests a hypothesis. It does not
  reproduce the reported bug, and it does not confirm the cause: the bug
  stays "Not reproduced" and the cause "suspected". This is about code that
  cannot run at all here. When the project's own code runs and a test, with
  the project's own test doubles where it has them, shows the reported
  symptom, that is a reproduction.
- Make no fix and call nothing "the fix" unless the user asked for one
  (step 7).
- Anything destructive, anything that touches production data or an outside
  service, and anything that costs money needs the user's yes first. Do every
  check that needs no approval before asking. Asking is the reply's one
  question. If the user cannot answer, leave it undone and name it in the
  report.
- Before writing the report, remove what you added to investigate: logging,
  probes and the reproduction test. Put the test's full text in the report.
  Keep it in the tree only if the user asked for that or for the fix.
- When the user asks a question, answer it before going on.

If the behavior turns out to be intended, a misconfiguration, already fixed
or a duplicate, say so with the evidence. Write a report only if the user
wants one.

### 4. When it cannot be reproduced

Say so, and still write the report. It is marked "Not reproduced" and "Not
ready", holds the reported steps and what you tried, and says what would be
needed to reproduce it: a machine, an account, data, a build.

### 5. Write the report

Always, at the end of the investigation or earlier when the user asks.
Follow [references/report.md](references/report.md) exactly: the headings,
their order, the status line and the rules for each section.

- **Where.** The place the request names. Otherwise the place the project's
  instruction file gives for bug reports or generated documents. Otherwise
  `docs/bugs/YYYY-MM-DD-<topic>.md` in the project. With no project and no
  place named, ask.
- **Ready** means you reproduced the bug and the report holds reproduction
  steps, expected and actual. A confirmed cause is not required. Anything
  less is "Not ready", with the reason.
- **Never invent a reproduction step.** Each step is one you ran or one the
  user reported, marked as which.
- **No secret values.** Name the variable and the file that sets it.
- **A contract.** If the user names a bug-report contract, or
  `ai-whisper-workflow/references/input-artifacts.md` exists under the
  agent's skills directory and defines a bug report, its headings replace
  the ones in the reference. Keep the status line and the confirmed or
  suspected mark.

Leave the report uncommitted.

### 6. Hand over and stop

Send one message:

- the report's path;
- its status line;
- the cause in one sentence, with "confirmed" or "suspected";
- what you left undone and why, if anything;
- the next step. For a ready report: hand the file to whoever fixes it, and
  name the bug-fixing workflow's skill when one is installed. For a report
  that is not ready: what is missing.

You may add that the user can ask for the fix here. State it; do not ask.
Then stop. Start no workflow and invoke no other skill.

### 7. Fix, only when the user asks

"Debug and fix this" and "fix this bug" are such a request. Investigate and
write the report first, then:

- **Cause confirmed.** Start from a failing test that shows the bug. Make
  the smallest change that removes the cause. Run that test and the tests
  around it, and report the results as they are.
- **Cause suspected, or bug not reproduced.** Do not change the code, even
  when the request was "just fix it" and the user cannot reply. Say that a
  fix now would be a guess, or could not be verified, and go on only when
  the user confirms after hearing that. A fix that passes against your own
  stand-in is still unverified.

Afterwards add a "Fix" section to the report, as the reference says. Set the
status to "Fixed in session" only when the reproduction now passes. Commit
nothing unless the user asks.

### 8. Open an issue, only when the user asks

Show the title and the body you would publish, name the repository, and say
whether it is public or that you could not check. Point out home-folder
paths, host names, internal addresses, people's names and customer data in
the body, and offer a body without them. File only after the user confirms.
See "Opening an issue" in [references/report.md](references/report.md).

## Output

One bug report file in the shape of
[references/report.md](references/report.md), and a hand-over message that
states its path and status. On request only: a fix with its test and an
updated report, or an issue opened from the report.

## Examples

**Input.** A small shop project. The user says: "Customers say the last few
orders never show in the list. Look into it."

**Output.** The skill runs the list with 23 orders and a page size of 10 and
sees two pages where three are expected. A test of the page count fails with
`2 != 3`. Changing `//` to a rounded-up division makes it pass; the change
is reverted. The report begins:

> # Bug: the last page of the order list is missing
>
> Status: Reproduced · Ready for an unattended run · 2026-03-02
>
> ## Cause
>
> Confirmed: `page_count` in `orders/listing.py` divides with `//`, so a
> last page that is not full is dropped. Observed: the test
> `test_partial_last_page` fails with `2 != 3`, and passes with the division
> rounded up (change reverted).

The hand-over gives the path, the status line and the cause, says the
pagination code is unchanged, and stops.

## Anti-patterns

- A fix proposed in the first reply, or made while the cause is suspected.
- "Confirmed" for a cause that was only read from the code.
- Reproduction steps written from a guess at what the user did.
- A report with a heading dropped, or with no status line.
- "Ready" for a bug that was never reproduced here.
- Leaving probes, logging or a stray test in the user's working tree.
- A token or password copied into the report as evidence.
- Starting the bug-fixing workflow, or filing an issue, without being asked.
- Using this skill for a feature, a code review, a fix whose cause the user
  already stated, or a failing check met in the middle of other work.
