# Comment judgment rubric

The decision procedure for every comment in scope, the category rules for
protected comments, the cleanup safety requirements, the audit output format,
and worked good/bad pairs.

## Contents

- [Decision order](#decision-order)
- [Inventory that drifts](#inventory-that-drifts)
- [What earns `keep` (non-obvious why)](#what-earns-keep-non-obvious-why)
- [Suggested renames](#suggested-renames)
- [Verdict meanings](#verdict-meanings)
- [Protected categories](#protected-categories)
- [Unverifiable rationale](#unverifiable-rationale)
- [Behavior-preserving cleanup requirements](#behavior-preserving-cleanup-requirements)
- [Audit output format](#audit-output-format)
- [Good/bad pairs](#goodbad-pairs)

## Decision order

Apply to each comment, stopping at the first verdict:

A comment is guilty until proven necessary. Before judging content, imagine
the best possible name and structure for the code it sits on — a comment
earns `keep` only if it is *still* needed after that improvement, and only
in its shortest surviving form.

1. **Protected category?** Match against the category table below and apply
   its rule instead of the default rubric.
2. **Would a better name make this unnecessary?** If a rename or small
   extraction would let the code say what the comment says, the verdict is
   `remove` (or `rewrite`, if a residual why survives the rename) — and the
   report names the specific rename (e.g. "rename to
   `selectedCardRenderFields`"), never a vague gesture like "needs a clearer
   name." An imprecise suggested name fixes nothing; it just relocates the
   imprecision from the comment to the identifier. See
   [Suggested renames](#suggested-renames) for the hard boundary on what
   happens to this suggestion next.
3. **Extract the claim.** What does the comment say that the surrounding code
   does not? If nothing — it restates names, types, conditions, control flow,
   return values, or narrates the next statement/block (including
   `// Result of X` sitting on an `XResult`-typed thing, or a test comment
   narrating what a mock/stub/observer *is for* rather than *why* the test
   needs it shaped that way) — verdict `remove`.
4. **Claimed "why"?** Verify it against the code, tests, docs, git history,
   or user-supplied facts.
   - Verified, non-obvious, durable, stated as a fact → `keep` (tighten
     wording only if the comment buries the reason in filler).
   - Verified and durable, but phrased as a prescription rather than a fact
     — "use X, not Y", "call `foo()`, not `bar()`" — → `rewrite`. An
     instruction tells the reader what to do without telling them why; lead
     with the constraint or domain fact that makes X correct, and the choice
     follows from it. Don't make the reader trust the instruction on
     authority.
   - Unverifiable from any of those sources → `human-review`. Never invent or
     "reconstruct" a rationale.
5. **Mixed content?** Durable rationale entangled with noise (task/phase
   residue, a bare spec/section locator riding on otherwise-complete prose,
   narration, history) → `rewrite`: keep only the rationale, as the shortest
   true statement. A rewrite that is not clearly shorter and denser than the
   original is wrong — either the original was fine (`keep`) or the
   information wasn't durable (`remove`).
6. **Everything else** — pure narration, restated signatures, obvious section
   headings, implementation history ("used to be X", "previously Y",
   "migrated from Z", "was X, now Y", "relocated from PR-1"), a promise
   about unbuilt work used to justify a current gap ("phase 2 will handle
   this", "not needed until the redesign lands") — distinct from an actual
   TODO/FIXME, which stays protected because it names actionable, tracked
   work rather than betting that an unwritten future will be silently
   right, review-conversation or agent self-narration (addressed to a
   reviewer or written as PR/commit chat: "Note:", "per your comment", "as
   discussed", "fixed per review", "FYI", "per feedback", narrating the
   trade-off weighed while writing, direct second-person address to
   whoever reads the diff next), editorializing (subjective color on
   otherwise-real content — "conveniently", "annoyingly", "hacky",
   "quirky", "unfortunately": keep the fact, drop the adjective), vague
   claims ("for robustness", "handle gracefully", "ensure correctness",
   "important") with no concrete reason, a `file.ts:123` pointer (name a
   function, class, or file instead — names don't drift when lines move,
   line numbers do; a location belongs in a commit message or PR
   description, which are snapshots, not in a comment that outlives both),
   or an inventory that merely restates an enumeration the code already
   contains (a case list, a prop list, a step list) with no rule attached
   to it — `remove`.

A spec, plan, task, phase, decision, finding, or issue reference is never
self-justifying — verifiable is not the same as informative. This covers
every lexical dress the same pattern wears: `§4.2`, `(A1)`, `(B4)`, `(C2)`,
`(F3)`, `(L2)`, `decision 4`, `Finding 7`, `clause 5`, `Task 2`, `Step 3` —
any short code that stands for a point in an external or historical
document the reader is not holding. Do not grep for one spelling and call
the pattern found; check every project's own lettering/numbering
convention, because it is never just `§`.

Keep a reference only when removing it would delete unique content: the
reference itself supplies part of the rule (a scoped requirement, a
specific consequence), not just its location. Apply this at the clause
level, not the whole-comment level — a comment can be otherwise legitimate,
durable, and worth keeping, and still carry a bare locator that contributes
nothing once the prose already states the technical content. Strip that
clause via `rewrite`; keep the rest word for word.

- "(spec §4.2)" alone, nothing else in the comment: `remove`.
- "spec §3.2: the relay must close with one of these codes and nothing
  else — clients treat any other close as transport failure": `keep` — the
  section number is inseparable from the rule it cites.
- "...combining marks measure 0, wide glyphs measure 2, everything else 1
  (child spec §2)." where the sentence already states the full rule and the
  parenthetical adds only a section number: `rewrite`, drop the locator,
  keep the sentence.
- "repo group headers said once (A1), rows that keep worktree and branch as
  separate tokens (A2)" — same pattern, lettered instead of numbered:
  `rewrite`, drop `(A1)` and `(A2)`, keep the stated rules.
- "terminal sessions folded into a finished bucket (A4 mitigation — the
  host-side filter is an ai-14all defect tracked there)" — the letter code
  is bare, but "mitigation — the host-side filter is an ai-14all defect
  tracked there" is a real workaround-with-root-cause: `rewrite`, drop only
  `A4 `, keep the rest — a mixed comment is judged clause by clause, not
  rescued or condemned as a whole by its best or worst clause.

A locator being real and resolvable (a `git log` or spec lookup confirms it)
does not earn it `keep`. A human reader does not do that archaeology line by
line the way a search tool can — if the comment depends on an external
lookup to mean anything, it has already failed at the reader's desk. This
holds even when the referenced document lives inside this same repo and its
content has been checked and matches — resolvable is not a lesser bar than
legible. Judge the reference clause on whether *it itself* carries a rule,
never upgrade it because the underlying document happens to be in-tree; a
committed doc is not a special case of this rule, it is the same case.

### Inventory that drifts

A comment that enumerates a set the code already enumerates — cases, props,
states, steps, files — is a second copy of that set in a different format.
Second copies go stale the moment the first one changes, because nothing
forces the comment to update alongside the `case`/prop/union it lists: the
type checker guards the code, nothing guards the prose. Treat an inventory
comment as `remove` by default, same as any other restatement.

An inventory earns `keep` only when it states something the enumeration
itself cannot show: why the set is exhaustive and closed (not "here are the
cases" but "these are ALL the cases, and here's what breaks if a caller
assumes a 4th"), an invariant that holds across every member, or a
consequence of a member going missing. The test is the same as for a spec
locator: does the list carry a rule, or does it just restate what a reader
gets by looking three lines up at the actual `enum`/props object/switch?

- "Handles the ready, waiting, failed, and stale states." sitting above a
  4-armed switch that already spells out those four names: `remove` — the
  switch is the source of truth; the comment is a second, unenforced list
  that silently lies the day a 5th state is added and this comment isn't.
- "RANK covers failed/waiting/ready/active/stale/idle — anything else
  (a host protocol addition) falls through to the `?? 6` default, sorting
  last rather than crashing." above the same kind of table: `keep` — the
  list is incidental; the actual content is the fail-open behavior for an
  unlisted case, which the code's `?? 6` alone does not explain is
  deliberate.

## What earns `keep` (non-obvious why)

- A constraint or invariant the code cannot express (ordering, units,
  ownership, "newest-first", "must run before X registers").
- A security, safety, compatibility, or performance reason.
- A deliberate trade-off ("accepted loss", "we pay N ms here to avoid...").
- Surprising external-system or platform behavior (API quirks, OS/keychain
  semantics, library bugs).
- Why an apparently simpler implementation is incorrect.
- A workaround, with root cause and — when known — its removal condition.
- A protocol or business rule whose rationale naming/structure cannot carry.
- A race, an ordering dependency between concurrent/async work, or a timing
  caveat that the type system and control flow don't surface on their own.

## Suggested renames

When the real fix for a comment is a better name (rubric step 2), the audit
report names that rename precisely. This is a suggestion only, in the
report, for the human to act on as a separate, deliberate follow-up — never
something either mode applies on its own:

- Audit mode never edits, so this is definitionally already just a report
  line — nothing to guard here.
- Cleanup mode applies only `remove`/`rewrite` verdicts to comment text
  (Procedure step 6); a suggested rename is not one of those two verdicts
  and is never bundled into a cleanup diff, even when the user has already
  approved that cleanup batch. Renaming is its own follow-up task requiring
  its own explicit approval, every time — approval for "clean up this
  file's comments" is not approval for "and rename this while you're in
  there." Silently upgrading a suggestion into an edit is smuggling a
  refactor under audit/cleanup cover, which is exactly the kind of
  unauthorized action this skill must never take.

## Verdict meanings

- `keep` — leave exactly as is.
- `rewrite` — durable rationale exists but is buried or bloated; propose the
  replacement text in the report (audit) or apply it (cleanup).
- `remove` — adds nothing the code lacks; delete the comment, touch nothing
  else.
- `human-review` — a claim that might matter but cannot be verified
  (e.g. `// don't change this order` with no discoverable cause), a
  protected-category comment whose handling is genuinely doubtful, or
  anything with legal/licensing implications. Leave in place; report what
  evidence is missing.

## Protected categories

| Category | Recognize by | Rule |
|---|---|---|
| License/copyright header | Top-of-file legal text, SPDX tags | `keep` always; licensing questions are `human-review`, never deletion |
| Generated-file marker | "Code generated by…", "DO NOT EDIT" | `keep`, and skip the whole file for cleanup — edits get regenerated away |
| Tool directives | `eslint-disable*`, `@ts-expect-error`, `@ts-ignore`, `noqa`, `type: ignore`, `prettier-ignore`, `istanbul ignore`, coverage/formatter pragmas, shebangs, encoding cookies | `keep` the directive; judge only a human-readable justification attached to it by the default rubric (a directive plus its reason, e.g. `-- CRC needs bitwise ops`, is the ideal form) |
| Public API docs (JSDoc/docstrings on exported/public symbols) | Doc syntax on public surface | A documentation contract, not an implementation comment. Judge content, but route changes to `human-review` unless the user explicitly put API docs in scope; a doc that merely restates the signature is reported as a rewrite *suggestion*, not edited |
| Protocol/schema docs | Comments defining wire formats, field semantics, external contracts | `keep` when they document contract behavior code cannot show |
| TODO/FIXME | Markers with task text | `keep` while the work is actionable and unresolved; `remove` only when verifiably done or contentless; stale-looking → `human-review` |
| Test rationale | Comments in tests explaining why an odd-looking case exists | `keep` — often the only place that rationale can live. Plain narration inside tests is still `remove`, including a comment that only names what a mock/stub/observer *is* ("stub the writes so we can assert on them") rather than *why* the test needs it shaped that way; a comment that only restates what a test checks belongs in the assertion message or the test name, not a floating preamble above it |

## Unverifiable rationale

- Evidence that counts: the code itself, tests that fail without the claimed
  behavior, in-repo docs, git history/blame, an explicit user statement.
- Evidence that does not count: plausibility, your own guess at what the
  author meant, the comment's confident tone.
- In audit and cleanup, `human-review` comments are never edited — deleting a
  warning you don't understand is how load-bearing knowledge dies.
- In prevention, the bar is higher: you are the author, so if you cannot
  state a concrete verifiable reason, the comment is not written.

## Behavior-preserving cleanup requirements

- The diff may change or delete comment lines and nothing else: no code
  tokens, no string literals, no import order, no renames, no formatting
  churn beyond what the repo formatter enforces on the touched lines.
- Comment markers inside string literals, regexes, or here-docs are data.
  Confirm every deletion site by reading it, not by pattern.
- Batches: one reviewable unit per file or module. For repo-wide scope,
  present a batch plan (files per batch, order) before the first edit.
- After each batch, in order: repo formatter, linter, typechecker, tests
  covering the touched files. Report each as passed/failed/unavailable —
  an unavailable check is stated, never silently skipped.
- Re-read the final diff before handing it over: every hunk must be
  comment-only. Any hunk that isn't means the batch is redone.

## Audit output format

```
## Comment audit — <scope>

| Location | Verdict | Why | Replacement |
|---|---|---|---|
| <path>:<line> | keep | <one line> | — |
| <path>:<line> | rewrite | <one line> | `<proposed comment>` |
| <path>:<line> | remove | <one line> | — |
| <path>:<line> | human-review | <what's unverifiable / what evidence is missing> | — |

Summary: N keep · N rewrite · N remove · N human-review
```

One row per judged comment; verdicts only from the four classes; every
`rewrite` row carries its proposed replacement; `human-review` rows name the
missing evidence. When the user asks only for problems, `keep` rows may be
folded into the summary count instead of listed. When step 2's rename test
fires, the `Replacement` column carries the precise suggested rename instead
of (or alongside) replacement comment text — always labeled as a suggestion,
never treated as scheduled work; see [Suggested renames](#suggested-renames).

## Good/bad pairs

**Narration** — bad:

```ts
// Loop over the cards
for (let card of cards)
	archive(card);

// Increment the count
count++;

// Check if the user is an admin
if (user.role == "admin")
	showAdminPanel();
```

good: no comment on any of the three. Each already says, in full, what the
comment says — a senior engineer follows the code from names and control
flow alone, so the comment is pure overhead: one more line to keep in sync
with the code, forever, for zero information.

**Trim to the irreducible why, not just to *a* shorter sentence** — bad
(true content, buried):

```ts
// We escape the label here because backslashes, square brackets and
// parentheses in attachment names would otherwise be interpreted as
// markdown syntax when the document is parsed again later, which would
// break the round-trip and could also corrupt neighbouring text, so we
// run the same escaping the upstream serializer uses to be safe.
let label = escapeMarkdown(attachment.name);
```

good:

```ts
// Escape so brackets/backslashes in the name survive the markdown round-trip.
let label = escapeMarkdown(attachment.name);
```

Nothing durable was cut — every clause of the good version still answers
"why escape here" — it's just no longer padded with restatement of the
mechanism (`escapeMarkdown` already *is* "the same escaping") and hedging
("could also", "to be safe"). A `rewrite` that isn't this much shorter,
while keeping 100% of the reason, hasn't actually earned its keep yet.

**State the fact, not the prescription** — bad (tells the reader what to do,
not why):

```ts
// Test the first text node, not paragraph.textContent.
```

good:

```ts
// A checkbox's content can sit on a continuation line; textContent flattens
// the hard_break away.
```

"Use X, not Y" asks the reader to trust the instruction; stating the domain
fact that makes X correct lets them re-derive the instruction themselves,
and it survives the day a third option (Z) shows up that the instruction
never anticipated.

**Editorializing** — bad (the fact is real, the color isn't):

```ts
// Annoyingly, the vendor SDK requires calling init() twice on cold start.
sdk.init();
sdk.init();
```

good:

```ts
// The vendor SDK's first init() on cold start only warms its cache; a
// second call is required to obtain a live client (confirmed against SDK
// changelog 4.2, unfixed as of 4.6).
sdk.init();
sdk.init();
```

"Annoyingly" is the author's mood, not information — a future reader can't
act on it. The underlying fact (two calls are genuinely required, with the
evidence that confirms it) is what makes this a legitimate `keep`.

**Unbuilt future work as a justification** — bad (a promise, not a fact):

```ts
// Skipped for now — phase 2 will handle multi-user registration.
if (users.length > 1) return;
```

good, if the limitation is real and worth documenting:

```ts
// Registration assumes a single user per session; a second concurrent
// registration silently drops the request rather than erroring.
if (users.length > 1) return;
```

or, if the work is real and tracked: a proper `TODO`/`FIXME` naming the
actionable item, not a passing aside. "Phase 2 will handle this" is neither
— it's unverifiable today and silently wrong the day phase 2 ships
differently or never ships. Describe what the code does now; track what it
doesn't do as an actual tracked item, not a comment's promise.

**Location instead of name** — bad (drifts the moment either file is
edited):

```ts
// See the retry logic in connection.ts:184
```

good:

```ts
// See the retry logic in ConnectionManager.scheduleRetry
```

A line number is a snapshot fact; a comment isn't a snapshot, it lives in
the file it describes and keeps being read long after the referenced line
has moved. Names — functions, classes, files — stay correct under edits
that renumber everything around them. Line numbers belong in a commit
message or PR description, which really are snapshots.

**Bare reference vs. carried contract** — bad:

```ts
// Rate-limit new control connections per source IP (spec §4.2).
```

good (same codebase, same spec):

```ts
// Deliberately NOT rate-limited (spec §4.2 scopes the bucket to /host
// so a flood of phone dials cannot lock out the single host slot).
```

The first narrates the next line and cites a document; the second explains a
surprising absence and carries the reason inline.

**Locator riding on complete prose** (the subtle case — the surrounding
comment is legitimate; only the tag is dead weight) — bad:

```ts
// The budget is COLUMNS, not UTF-16 length: combining marks 0, wide/emoji
// presentation 2, everything else 1 (child spec §2).
```

good:

```ts
// The budget is COLUMNS, not UTF-16 length: combining marks 0, wide/emoji
// presentation 2, everything else 1.
```

`(child spec §2)` is a real, resolvable citation — that's not the issue.
Every clause already states its own rule; the tag adds nothing a reader
doesn't already have. This differs from the §3.2 example above only in
degree: there the section number carries part of the rule ("must close with
one of these codes and nothing else"); here it carries none of it. Don't
let a comment's overall legitimacy wave the locator through — test the
locator clause on its own.

**History** — bad:

```ts
// switched from a sliding window to a token bucket during the perf rework
```

good: no comment — git history already records it. Note the trap: "switched
from X" is history and `remove`s; "X is used, not Y, because Y does Z under
load" is a reason and `keep`s, even though both mention a rejected past
approach. The tense and the presence of a reason are what matter, not
whether a prior approach is mentioned at all.

**Reviewer address** — bad:

```ts
// per your comment above, moved this check earlier — PTAL
if (!session) return null;
```

good: no comment, or — if the early-return genuinely needs explaining —
state the reason on its own terms:

```ts
// A torn-down session must fail closed before any of the checks below run.
if (!session) return null;
```

A comment written to a reviewer, in review-thread voice, stops meaning
anything the moment the thread closes — "PTAL", "per your comment", "as
discussed" name a conversation the next reader was never part of.

**Inventory that drifts** — bad:

```ts
// Handles the ready, waiting, failed, and stale states.
switch (attention) {
	case "ready": /* ... */
	case "waiting": /* ... */
	case "failed": /* ... */
	case "stale": /* ... */
}
```

good: no comment — the `switch`'s own case list is the inventory, already
enforced by the type checker; the comment is an unenforced second copy that
silently goes wrong the day a 5th case is added here and not there.

**Vague claim** — bad:

```ts
// handle this carefully for robustness
```

good:

```ts
// A half-written frame is retried by the client: dropping here is safe,
// re-processing the same frame twice is not.
```

**Workaround** — bad:

```ts
// workaround for env issue
```

good:

```ts
// WORKAROUND: Metro inlines EXPO_PUBLIC_* at bundle time, so reading it
// dynamically returns undefined in release builds. Remove when the demo
// gate moves server-side.
```

**Rewrite that is still slop** (the trap) — original:

```ts
// As per the implementation plan for Task 2, we store the transitions in
// newest-first order so that the most recent transition appears first.
```

bad rewrite (still narrates, still verbose):

```ts
// Store transitions newest-first so the most recent one is first in the list.
```

good rewrite:

```ts
// newest-first
```

The invariant is the only durable information; everything else restated the
code or the plan.
