# Mandatory document structure

Every repo the skill documents gets the same suite shape. The spine is
fixed; only the domain pages vary. Structure is not judgment — a reader who
knows one repo's docs knows every repo's docs.

## Suite layout

```
README.md              # front door (own shape — see charter)
docs/
  overview.md          # spine — what / why / for whom
  architecture.md      # spine — shape, boundaries, invariants
  operations.md        # spine — run, test, deploy, configure
  domains/
    <behavior>.md      # one per product domain; count is repo-specific
  audit-ledger.md      # claim → evidence → commit (see ledger-format.md)
```

## Page charters

- **README.md** — exempt from the page skeleton. Its shape: what the
  product is in one paragraph, who it serves, and a linked map of the
  docs/ suite. Nothing else.
- **docs/overview.md** — the whole product's story: what it does, for whom,
  what it guarantees, and how the domains fit together.
- **docs/architecture.md** — the shape: components, boundaries, dependency
  directions, and the invariants that hold them, each one cited.
- **docs/operations.md** — how a human runs it: build, test, run, deploy,
  and configuration (variable names and where they live — never values).
- **docs/domains/<behavior>.md** — one page per product domain. Names are
  kebab-case behaviors ("pairing", "terminal-input"), never directories.
  How many domains a repo has is judgment; that each one gets exactly one
  page here is not.
- **docs/audit-ledger.md** — exempt from the page skeleton; its exact
  format lives in ledger-format.md.

## Mandatory page skeleton

Every spine and domain page carries exactly these top-level sections, in
order:

```
# <Page title>
## What this does        ← the plain-English story
## How it works          ← mechanics, cited at each claim
## Maintainer notes      ← invariants, why-shaped-this-way, what breaks
```

Subsections nest under these three; no page adds a fourth top-level section
or drops one.

## The sparse-repo rule

Mandatory pages always exist. A page whose category has nothing evidenced
says so in one honest sentence ("fetchkit has no deploy story: it is a
library, consumed via npm") instead of being dropped — or padded.

## Induction scope

On the first audit of a repo with pre-existing docs: every git-tracked
prose doc under docs/ plus README.md is inducted — split into claims,
ledgered, verified. Excluded: spec, plan, and design trees (they describe
intended work, not shipped behavior) and gitignored files (the audit diff
cannot track what git does not). Every exclusion is listed in the run's
report. Conformance to this structure is checked on every audit;
restructuring an existing suite waits for approval like any semantic
rewrite.
