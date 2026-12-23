# The investigation

How to get from a symptom to a cause you can stand behind, or to an honest
statement of how far you got.

## Contents

- [Reproduce](#reproduce)
- [Narrow](#narrow)
- [One hypothesis at a time](#one-hypothesis-at-a-time)
- [What confirms a cause](#what-confirms-a-cause)
- [When to stop](#when-to-stop)
- [Not a bug](#not-a-bug)
- [Leave the tree as you found it](#leave-the-tree-as-you-found-it)

## Reproduce

Before anything else, see the wrong behavior yourself.

- Read the whole error. Stack traces and warnings often name the place.
- Use the cheapest reproduction that still shows the bug: a failing test,
  then a command, then steps by hand.
- Write down the exact steps, the input and the environment as you go. They
  become the report's reproduction steps.
- Run it more than once. Note whether it fails every time.
- A reproduction must show the reported symptom in the real thing. If you
  can only build a case that looks similar from a guess about the cause, or
  run the code against a stand-in you wrote for a runtime, a device or data
  you do not have, that is a test of a hypothesis, not a reproduction. Say
  so, and keep the status "Not reproduced".
- A failing test against the project's real code is a reproduction, also
  when it uses a test double the project already ships for an outside
  service (a fake gateway, an in-memory store). A production incident
  reproduced that way is "Reproduced"; say under "Environment" that it was
  shown with the double and not against the live service.
- Try a few different ways before calling it not reproduced: the reported
  steps, the nearest existing test, the smallest input. When what is missing
  is a machine, an account, data or a build, stop trying and say what is
  missing.

## Narrow

Find where it first goes wrong.

- **What changed.** Recent commits, dependency updates, configuration.
- **Smallest case.** Cut the input down until the failure disappears; the
  last cut matters.
- **Boundaries.** In a chain of components, look at what enters and leaves
  each one, and find the first output that differs from what is expected.
- **A working neighbour.** Find a similar path that works and list every
  difference, including the ones that look harmless.
- **Trace backwards.** From the wrong value, go to what produced it, and
  again, until you reach where it starts.

## One hypothesis at a time

For each candidate cause:

1. State it in one sentence: "X happens because Y."
2. State the observation that would refute it.
3. Run the smallest check that produces that observation. Change one thing.
4. Record the result. A refuted hypothesis goes to "Ruled out" with the
   observation. Do not stack a second change on a first that did not help;
   revert and form a new hypothesis.

When the user offers a hypothesis, test it like any other, and report the
result even when it is refuted.

When you do not understand something, say "I don't understand X" in the
report's "Not known". Do not cover it with a guess.

## What confirms a cause

| Observation | Confirms |
| --- | --- |
| A test that isolates the cause fails, and passes with the cause removed | Yes |
| A temporary change makes the symptom go away, and reverting brings it back | Yes |
| A log or trace shows each link from cause to symptom | Yes |
| A bisect lands on one commit, and that commit contains the suspect change | Yes |
| The code reads as if it would do this | No: suspected |
| The symptom shows against a stand-in you wrote for a missing runtime | No: suspected |
| A failing test shows the symptom, and reading the code suggests why | No: suspected |
| The user says they are sure | No: reported |

A temporary change is a probe. Revert it once you have seen both results.

## When to stop

- The cause is confirmed.
- You have run out of hypotheses. Write what you ruled out and what you do
  not know.
- The next check is destructive, touches production data or an outside
  service, or costs money. Run nothing like that without the user's yes. Do
  the free checks first. If the user can answer, ask; that is the reply's
  one question. If not, write the report and name the check under "Not
  known" and in the hand-over.

## Not a bug

Sometimes the behavior is intended, comes from a setting, was already fixed,
or is a known duplicate. Say so and show the evidence: the document, the
setting, the commit. Change no code. Write a report only if the user wants
one; it is "Not ready", with that reason.

## Leave the tree as you found it

Before the report:

- Remove logging and probes.
- Revert temporary changes.
- Remove the reproduction test from the tree and put its full text in the
  report, unless the user asked to keep it or asked for the fix.
- Check that nothing else differs from how you found it.
