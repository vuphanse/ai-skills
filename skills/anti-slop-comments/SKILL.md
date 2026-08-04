---
name: anti-slop-comments
description: "Use when the user asks to review, audit, judge, clean up, or rewrite source-code comments — 'check this for comment slop', 'audit comments referencing specs or plans', 'remove redundant or AI-generated filler comments', 'clean up comments without changing behavior', 'review every comment you added before finishing', 'add comments only where reasoning is non-obvious'. Not for explaining code, writing READMEs, API docs, or release notes, nor code review where comment quality is not in scope."
version: 0.1.0
---

# anti-slop-comments

## Intent

Agents and hurried humans leave source comments that narrate what the code
already says, cite specs/plans/tasks/phases without the underlying reason,
record implementation history, or pad files with generic filler. Such comments
add no information, go stale, and make a codebase look documented when it is
not. This skill enforces one policy in three modes — prevention (while writing
code), audit (judge without editing), cleanup (minimal behavior-preserving
edits): **default to no comment; a comment earns its place only by stating a
non-obvious "why" the code cannot express** — a constraint or invariant, a
security/safety/compatibility/performance reason, a deliberate trade-off, a
surprising external behavior, why the simpler-looking approach is wrong, a
workaround with its root cause, or a protocol/business rule that naming and
structure cannot make clear.

## Inputs

- Target scope (required): a diff, staged changes, a file list, a directory,
  or the code being written right now.
- Mode: prevention, audit, or cleanup — normally implied by the request
  (Procedure step 1). If a request is ambiguous between audit and cleanup,
  audit first and let the report drive the edit decision.
- Optional: the project's verification commands (formatter, linter,
  typechecker, test runner). When absent, discover them from the repo
  (package scripts, Makefile, CI config).
- Optional: user-supplied facts that verify a comment's claim (e.g. "the
  lock-ordering warning is real — keep it").

## Preconditions

- A text-search tool (`rg` or `grep`) is available for comment discovery.
- Read access to the target files; cleanup mode additionally needs edit
  permission and a working tree clean enough that comment-only diffs stay
  reviewable.
- Cleanup verification expects the repo's formatter/linter/typechecker/tests
  to be runnable. If they are not, cleanup may proceed, but the report must
  name each check that could not run.

## Procedure

1. **Pick the mode.** Requests to review, judge, audit, or report on comments
   → audit: report findings, edit nothing. Requests to remove, rewrite, or
   clean up comments → cleanup. Writing or modifying code where you are about
   to add or keep a comment → prevention. Prevention governs only the
   comments you are touching — it never expands an unrelated coding task into
   an audit of untouched code.
2. **Discover candidates.** Enumerate comments in scope with text search
   (e.g. `rg -n` for the language's comment markers, restricted to the target
   files or diff). Search only *finds* candidates: every verdict requires
   reading the surrounding code. Never decide from a grep line alone, and
   never delete by regex.
3. **Classify each comment** with [references/rubric.md](references/rubric.md).
   Check the protected categories first (license headers, generated-file
   markers, tool directives, public API docs, protocol/schema docs,
   TODO/FIXME, test-rationale notes) and apply their category rules; apply
   the default rubric to everything else. Verdicts: `keep`, `rewrite`,
   `remove`, `human-review`. Rationale you cannot verify from the code,
   tests, docs, git history, or the user is never invented — that comment is
   `human-review`, left in place.
4. **Prevention mode.** Before writing a comment: (a) does it state a
   non-obvious why from the rubric's keep list? If not, don't write it.
   (b) Could a rename, extraction, or small restructure make the code say it?
   Prefer that. (c) If the why is real, write the shortest true statement of
   it — for workarounds include the root cause and, when known, the removal
   condition. Never write section narration, restated signatures, plan/task
   references, or self-narration about your own editing process.
5. **Audit mode.** Emit the audit report in the exact format defined in
   [references/rubric.md](references/rubric.md) — location, verdict, one-line
   rationale, and proposed replacement for every `rewrite`. Make no file
   edits, even for verdicts that look certain.
6. **Cleanup mode.** Apply only `remove` and `rewrite` verdicts; `keep` and
   `human-review` comments stay untouched. Change comment text only — no code
   tokens, no renames, no refactors (record improvement suggestions in the
   report instead). Work in reviewable batches (per file or module; for
   repo-wide scope present a batch plan before editing). After each batch run
   the formatter, linter, typechecker, and the tests covering the touched
   files, per the cleanup requirements in the rubric, and report results.
7. **Report.** Every mode ends with a summary: verdict counts, what changed
   (cleanup) or would change (audit), which checks ran, and every
   `human-review` item with what evidence is missing.

## Output

- Prevention: the implementation itself, in which every comment passes the
  rubric — no separate report.
- Audit: the report in the rubric's audit format; zero file modifications.
- Cleanup: comment-only diffs in reviewable batches, plus verification
  results (what ran, what passed, what was unavailable) and the residue list
  of `human-review` items.

## Examples

Real audit over two files of a relay/phone codebase.

Input:

```ts
// apps/relay/src/server.ts:106
// Rate-limit new control connections per source IP (spec §4.2).
if (!limiter.allow(ipOf(req))) {
	socket.destroy();
	return;
}

// apps/relay/src/server.ts:168
// Deliberately NOT rate-limited (spec §4.2 scopes the bucket to /host
// so a flood of phone dials cannot lock out the single host slot).

// apps/phone/src/observe-format.ts:135
recent: DetailTransition[]; // newest-first (Task 2)
```

Output:

```
## Comment audit — apps/relay/src/server.ts, apps/phone/src/observe-format.ts

| Location | Verdict | Why | Replacement |
|---|---|---|---|
| apps/relay/src/server.ts:106 | remove | narrates the next line; the bare spec ref adds no rationale the code lacks | — |
| apps/relay/src/server.ts:168 | keep | explains a surprising absence — why this path is deliberately unlimited | — |
| apps/phone/src/observe-format.ts:135 | rewrite | ordering invariant is real and inexpressible in the type; "(Task 2)" is process residue | `// newest-first` |

Summary: 1 keep · 1 rewrite · 1 remove · 0 human-review
```

In cleanup mode the same verdicts become two edits — delete line 106's
comment, trim line 135's to `// newest-first` — followed by formatter, lint,
typecheck, and the touched files' tests.

## Anti-patterns

- Deleting by regex or judging from grep output alone — comment markers
  inside string literals are data, and directives look like ordinary
  comments until you read them.
- Touching protected categories under the default rubric: license headers,
  generated-file markers, `eslint-disable`/`@ts-expect-error`/`noqa`-style
  directives, public API docs. Category rules or `human-review`, never
  silent deletion.
- Replacing one verbose comment with another verbose comment — a `rewrite`
  must shrink to the durable rationale or become a `remove`.
- Inventing a why to justify keeping or rewriting. Unverifiable rationale is
  `human-review`, not creative writing.
- Treating a spec/plan/task reference as self-justifying in either
  direction: a bare reference is not a reason to keep, and a reference that
  carries a durable external contract is not slop to delete. The test is
  whether the *reference itself* carries part of the reason — not whether
  the comment contains reasoning somewhere. A legitimate, durable comment
  can still carry a bare locator riding on prose that already states the
  rule; verifying the locator resolves to something real is not the same as
  it being informative. Strip that locator via `rewrite`, keep the prose —
  see [references/rubric.md](references/rubric.md)'s "Locator riding on
  complete prose".
- Searching for only one spelling of that pattern (`§`, say) and treating
  the rest of the codebase as clear. The same disease shows up as `(A1)`,
  `decision 4`, `Finding 7`, `clause 5`, `Step 3` — every project invents
  its own lettering. Check the project's actual conventions, not one regex.
- Editing files when the user asked only for a review.
- One repo-wide mega-diff instead of reviewable batches.
- Smuggling refactors, renames, or formatting churn into a cleanup diff —
  including a rename the audit itself suggested. A suggested rename is a
  report-only pointer to a possible follow-up; applying it needs its own
  separate, explicit approval every time, never bundled with a comment-only
  cleanup diff even when that diff was already approved.
- Expanding prevention mode into an unrequested audit of code the task never
  touched.
- Citing comment density, comment length, or a comment-to-code ratio as a
  finding by itself. A high ratio is a reason to read the flagged file more
  carefully, never a defect on its own — and never grounds for a fabricated
  line-count limit.
- Over-flagging: treating a comment as suspect because the rubric leans
  toward removal, or because a batch has looked clean so far. A genuinely
  irreducible why — a race, a workaround, a non-obvious invariant —
  surviving intact is a correct, quiet outcome, not a miss. An audit that
  flags real reasoning to look thorough is exactly as wrong as one that
  waves slop through to look lenient.
