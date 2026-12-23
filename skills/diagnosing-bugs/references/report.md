# The bug report

The shape of the file this skill writes, the rule for each section, and what
changes for a fix, a contract or an issue. A reader who was not in the
session, human or agent, must be able to act on the file alone.

## Contents

- [Shape](#shape)
- [The status line](#the-status-line)
- [Section rules](#section-rules)
- [After a fix](#after-a-fix)
- [A contract](#a-contract)
- [Opening an issue](#opening-an-issue)
- [Updating a report](#updating-a-report)

## Shape

Use these headings, in this order. Drop none. A section with nothing to say
holds one line that says so.

```markdown
# Bug: <one line that names the wrong behavior>

Status: <Reproduced | Not reproduced> · <Ready | Not ready> for an unattended run · <YYYY-MM-DD>

## Symptoms

## Reproduction steps

## Expected

## Actual

## Environment

## Cause

## Ruled out

## Not known

## Limits on the fix

## Evidence
```

## The status line

- **Reproduced** means you saw the wrong behavior yourself in this session.
  A reproduction of something similar that you built from a guess does not
  count: say what you did reproduce under "Evidence".
- **Ready** needs all of: reproduced, reproduction steps, expected, actual.
  A confirmed cause is not needed, because a bug-fixing run diagnoses on its
  own.
- **Not ready** is followed by one more line that gives the reason:

  ```markdown
  Status: Not reproduced · Not ready for an unattended run · 2026-03-02
  Not ready because: the bug needs the packaged build, which is not on this machine.
  ```

- A report for behavior that is not a bug is "Not ready", with that reason.
- The date is the day the report was last changed.

## Section rules

**Symptoms.** What happens, to whom, since when and how often, in plain
words. Mark each statement that is only reported.

**Reproduction steps.** Numbered. Two groups when both exist, each labelled:
"Run in this session" and "Reported by the user". Exact commands and inputs.
When you wrote a reproduction test, put its full text here in a code block
and say where it would live. Never write a step nobody ran or reported. With
none: "None known", then what you tried.

**Expected** and **Actual.** One or two lines each. Actual quotes the output
when there is any.

**Environment.** The commit and branch, whether the working tree had
uncommitted changes, the OS, and the runtime versions that matter. How often
the bug happens. What the reproduction needs that another machine may lack:
an account, data, a build, a setting. Say "not a git repository" when it is
not one.

**Cause.** Starts with one of three words, written exactly as shown, with
nothing between the word and the colon. Do not write "Confirmed (in the
code):" or "Confirmed for this build:". A limit on what was confirmed goes
in the next sentence. If the limit is that you only saw it in a stand-in or
only read it in the code, the word is `Suspected:`.

- `Confirmed:` the chain from symptom to cause, each link with the
  observation behind it. Without a reproduction this is allowed only when an
  observation shows the whole chain, such as a log.
- `Suspected:` the candidate, why you suspect it, and what would confirm it.
- `Unknown.` when there is no candidate.

**Ruled out.** Each hypothesis you tested and refuted, one line each, with
the observation that refuted it. Include one the user proposed. "Nothing
tested was ruled out" when that is so.

**Not known.** What the investigation left open, and any check you did not
run because it needed approval.

**Limits on the fix.** Behavior the fix must not change, and anything the
user said about the fix. A fix direction may be given here, marked "not
validated". Never write the fix as decided.

**Evidence.** Commands and their output, test names, log lines, files and
line numbers. No secret values: write the variable's name and the file that
sets it, and replace a value in quoted output with `<redacted>`.

## After a fix

Add a section after "Evidence":

```markdown
## Fix

What was changed, in which files. The test that shows the bug, and the
result of that test and of the tests around it. Whether it is committed.
```

- When the reproduction now passes, replace the status line with
  `Status: Fixed in session · <YYYY-MM-DD>`.
- When the fix could not be validated, keep the status line and write
  "Not validated" at the start of the "Fix" section, with the reason.

## A contract

A bug-report contract is a file that says which sections a bug report must
have for some runner. It applies when the user names one, or when
`ai-whisper-workflow/references/input-artifacts.md` exists under the agent's
skills directory and defines a bug report.

1. Use the contract's headings, order and labels exactly, in place of the
   shape above.
2. Keep the status line under the title, and start the cause, wherever the
   contract puts it, with `Confirmed:`, `Suspected:` or `Unknown.`
3. Put what the contract has no place for (ruled out, not known, limits)
   into its closest section, under a bold label.
4. Say in the hand-over which contract you followed and where those parts
   went.

## Opening an issue

Only when the user asks.

1. Show the title and the full body you would publish. The body is the
   report.
2. Name the repository: the one the user named, otherwise the project's
   `origin`. Say whether it is public. When there is no remote or you cannot
   check, say that.
3. Point out what is personal or internal in the body: home-folder paths,
   host names, internal addresses, people's names, customer data. Offer a
   body with them removed or replaced.
4. File only after the user confirms. Without a tool to file with, say so
   and leave the file as the result.
5. Give the issue's link in the hand-over.

## Updating a report

The same bug keeps its file: add to it and change the date. A different bug
gets a new file with its own topic in the name.
