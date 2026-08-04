# Audit ledger format

`docs/audit-ledger.md` is the machine-checkable index of every claim the
docs make. The format is exact because the audit's diffs are computed from
it.

## Format

The file is a level-one heading `# Audit ledger` followed by one markdown
table:

| ID | Doc location | Claim | Evidence | Verified at |
| -- | ------------ | ----- | -------- | ----------- |
| XV-01 | docs/domains/terminal.md § Typing into a live agent | Typed text rejects all control bytes | packages/command-contract/src/capabilities/pty-input.ts:4-26; packages/command-contract/tests/pty-input.test.ts:57-66 | ad07dde |

- **ID** — `<PREFIX>-<NN>`. The prefix is two to four uppercase letters
  chosen once per repo from its name; numbers are assigned in order and
  never reused, including after retirement.
- **Doc location** — `path § heading` of the section carrying the claim.
- **Claim** — the claim compressed to one falsifiable sentence.
- **Evidence** — semicolon-separated `path:start-end` spans; implementing
  code first, proving tests after. A `(code-only)` suffix marks a claim
  with no pinning test.
- **Verified at** — the short hash of the commit at which the evidence was
  last read. Never write a hash you did not actually verify at.

## Row lifecycle

- **Add** — a new claim is documented → new row stamped with the current
  commit.
- **Re-stamp** — an audit found the evidence unchanged (or changed but the
  claim still true) → update Verified at to HEAD.
- **Fix** — mechanical drift → update the Evidence spans (and the prose
  citation), then re-stamp.
- **Retire** — the behavior is gone → delete the row, remove or rewrite the
  prose per approval, and record the retirement in the report.

## The audit mechanic

For each row run `git diff <verified-at>..HEAD -- <each evidence path>`.

- Empty diff → re-stamp.
- Non-empty diff → re-read the evidence and classify the claim (still true /
  mechanical drift / semantic drift) per the Procedure's severity gate.
- Evidence path no longer exists → treat as mechanical drift first (find
  where it moved: `git log --follow -- <path>`); it becomes semantic drift
  only if the behavior left with the file.

## Induction — docs that predate the ledger

1. Split the existing pages into declarative sentences; each one is a
   claim.
2. Evidence each claim per the evidence rules; build rows for the ones that
   hold, stamped with the current commit.
3. Claims that fail evidencing go to the stale-claim report — stale (code
   contradicts them) or aspirational (nothing implements them) — each with
   the search that failed.
4. Commit the ledger and the verified docs; rewrites of failed claims wait
   for approval like any semantic drift.
