---
name: repo-docs-maker
description: "Use when the user asks to update, sync, or refresh a repo's docs after a change, document a repository into human-facing docs, audit a README or docs/ for stale claims, or explain the product inside-out in an end-to-end walkthrough — 'update the docs for this refactor', 'document this repo', 'are the docs still accurate?'. Writes plain-English, evidence-cited pages plus an audit ledger. Not for API references, docstrings, changelogs, release notes, agent instructions, or specs and plans."
version: 0.1.0
---

# repo-docs-maker

## Intent

Turn a repository into documentation a human can trust: plain-English pages
that explain the product inside-out for users and future maintainers, where
every claim is backed by inspected code or tests, and an audit ledger makes
re-verification mechanical — so stale claims are caught by the next audit,
not by a misled reader.

## Inputs

- The repository root — defaults to the current working directory; must be a
  git worktree.
- The mode, inferred from the request:
  - **generate** — no trusted docs exist, or the user wants a rewrite
    ("document this repo", "walk me through this product end to end and
    write it up").
  - **audit** — check existing docs against the code ("are the docs still
    accurate?").
  - **update** — refresh docs after a known change ("update the docs for
    this refactor"); optionally scoped by a diff range or changed-file list
    the user names.
- Optional scope: a subsystem, package, or directory when the request names
  one.
- Audit and update modes: the existing `README.md`, `docs/` pages, and
  `docs/audit-ledger.md` when present. Docs without a ledger are inducted
  (Procedure step 8).

## Preconditions

- `git` on PATH and the target is a readable git repository — verified-at
  commits and the audit diff both need history.
- Source and tests are readable. The skill writes only what it can evidence;
  a repo whose source cannot be inspected yields no docs, not guessed docs.
- Write access to the repo root (`README.md`) and `docs/`.
- Docs are repo-canonical: written into the repo and committed like code,
  mirrored nowhere else.

## Procedure

Every mode starts with the survey; the evidence rules bind every step.

**Survey — inventory evidence before writing a word.**

1. Map the product, not the tree. From entry points, manifests, exported
   surfaces, and test suites, list what the software does for its users —
   capabilities, flows, guarantees. Each item is a claim to prove, not a
   directory to describe. How claims group into domains is judgment; that
   every claim gets evidence is not.
2. Evidence each claim before writing it: the implementing code (path +
   symbol) and, where one exists, the test that proves the behavior. What
   counts as evidence, the precedence ladder (tests over code over types
   over comments; prose is never evidence), the exclusion list (vendored and
   generated code, ephemeral dirs, fixtures), and the secrets rule (names
   and paths, never values) are exact — follow
   [references/evidence-rules.md](references/evidence-rules.md).
3. A claim with no evidence is not written. When the repo advertises one
   anyway (a README boast, a roadmap feature), it goes into the stale-claim
   report labeled aspirational — never repeated in new docs.

**Write — generate mode.**

4. Produce the mandatory suite — the same shape in every repo: `README.md`
   as the front door; the spine (`docs/overview.md`, `docs/architecture.md`,
   `docs/operations.md`); one `docs/domains/<behavior>.md` per product
   domain (domains come from what the product does, never from the
   directory tree); and `docs/audit-ledger.md`. The suite layout, each
   spine page's charter, the mandatory page skeleton (What this does / How
   it works / Maintainer notes), and the sparse-repo rule are exact —
   follow [references/doc-structure.md](references/doc-structure.md). The
   writing bar — the any-repo test, banned filler, citation placement —
   lives in
   [references/plain-english-rules.md](references/plain-english-rules.md).
5. Cite as you write. Prose carries durable anchors (path plus symbol or
   test name); each claim's ledger row carries exact `path:line` spans plus
   the commit being documented. Row format and ID scheme are exact — follow
   [references/ledger-format.md](references/ledger-format.md).

**Audit — audit mode. Update mode runs the same loop scoped to the rows
citing the changed files, plus a survey pass over the change for new
claims.**

6. For each ledger row, diff its evidence since verification:
   `git diff <verified-at>..HEAD -- <evidence paths>`. An empty diff
   re-stamps the row to HEAD. A non-empty diff means re-read the evidence
   and classify the claim.
7. Classify and act by severity:
   - **Still true** — the edit didn't touch the claimed behavior: re-stamp.
   - **Mechanical drift** — moved file, renamed symbol, shifted lines,
     behavior intact: fix citations and prose references in place, re-stamp,
     note the fix in the report.
   - **Semantic drift** — the behavior itself changed: do not touch the
     prose. Add the claim, its citation, and what the code now does to the
     stale-claim report. Rewrite only what the human approves (approval
     granted in the request counts).
8. Docs with no ledger are inducted: every git-tracked prose doc under
   `docs/` plus the README is split into claims; evidence each one, build
   its row, and send the failures to the report as stale or aspirational.
   Spec, plan, and design trees stay excluded, and gitignored files are
   skipped (the audit diff cannot track them) — list every skip in the
   report. Audit runs also compare the suite against the mandatory
   structure and report nonconformance; restructuring waits for approval
   like any semantic rewrite. Induction detail lives in
   [references/ledger-format.md](references/ledger-format.md).

**Deliver.**

9. Close with the run's ledger arithmetic and the stale-claim report — rows
   added, re-stamped, fixed, retired; claims stale, aspirational, or
   awaiting approval — in the final message. Docs and ledger are the
   committed artifacts; the report lives in the conversation.

## Output

- `README.md` — what the product is, who it serves, and the map into
  `docs/`.
- The mandatory spine — `docs/overview.md`, `docs/architecture.md`,
  `docs/operations.md` — plus one `docs/domains/<behavior>.md` per product
  domain, every page carrying the What this does / How it works /
  Maintainer notes skeleton ([structure](references/doc-structure.md)).
- `docs/audit-ledger.md` — one row per claim: ID, doc location, claim,
  `path:line` evidence, verified-at commit
  ([format](references/ledger-format.md)).
- The stale-claim report in the final message — claim, citation, what the
  code now does — with mechanical fixes already applied and semantic
  rewrites awaiting approval. Audit and update runs always produce one;
  generate runs produce one whenever they hit aspirational or contradicted
  claims.

## Examples

**Generate — one claim, end to end.** Input: in the ai-xavier repo the user
asks "document this repo". The survey reaches the phone-to-terminal input
capability and collects evidence: `PtyText` rejects every C0/DEL/C1 control
character, `PtyInputChunk` is a strict one-of-`text`|`key` union, and
`ptyInputCapability` declares risk `high` under `control:pty-write`
(packages/command-contract/src/capabilities/pty-input.ts); the contract test
proves the rejections
(packages/command-contract/tests/pty-input.test.ts).

A first draft said: "The command contract provides robust, comprehensive
input validation." Any-repo test: that sentence fits any codebase, so it
dies. Output — what ships in `docs/domains/terminal.md`:

> **Typing into a live agent.** From the phone you can type into a coding
> agent's terminal: free text plus five named keys — Enter, Up, Down, Esc,
> Ctrl-C. Typed text can never smuggle terminal control bytes: every control
> character, including the bytes behind Enter, Esc, and Ctrl-C, is rejected
> at the schema boundary, so the named keys are the only path to them. Each
> chunk is exactly one of text or key; a chunk carrying both is rejected.
> Sending input is a high-risk capability gated by the `control:pty-write`
> permission.
>
> Evidence: `PtyText`, `PtyInputChunk`, `ptyInputCapability`
> (packages/command-contract/src/capabilities/pty-input.ts); proven by
> "rejects control bytes in { text } but accepts ordinary content" and
> "enforces exactly-one: both text+key and neither reject"
> (packages/command-contract/tests/pty-input.test.ts).

and its rows in `docs/audit-ledger.md`:

| ID | Doc location | Claim | Evidence | Verified at |
| -- | ------------ | ----- | -------- | ----------- |
| XV-14 | docs/domains/terminal.md § Typing into a live agent | Typed text rejects all control bytes; named keys are the only path to them | packages/command-contract/src/capabilities/pty-input.ts:4-26; packages/command-contract/tests/pty-input.test.ts:57-66 | ad07dde |
| XV-15 | docs/domains/terminal.md § Typing into a live agent | pty-input is a high-risk capability under control:pty-write | packages/command-contract/src/capabilities/pty-input.ts:46-55; packages/command-contract/tests/pty-input.test.ts:17-23 | ad07dde |

**Audit — a stale claim caught.** The fetchkit fixture repo (shipped in this
skill's evals) has a README claiming it "retries failed requests up to 5
times". The audit evidences the claim against the code — the default is
`attempts = 3` (evals/fixtures/tinyrepo-generate/src/retry.js —
fetchWithRetry), pinned by the test "retries 503 up to three attempts, then
returns the failure". The claim enters the stale-claim report:

> **Stale.** README.md § intro: "retries failed requests up to 5 times" —
> the code retries at most 3 (src/retry.js — fetchWithRetry,
> `attempts = 3`; tests/retry.test.js — "retries 503 up to three
> attempts"). Proposed rewrite: "retries transient failures (500/502/503/
> 504) up to 3 attempts with exponential backoff."

Nothing is rewritten until the human approves; the same README's "built-in
circuit breaking" claim, which no code implements, is reported as
aspirational and never repeated.

## Anti-patterns

- **Writing from prose.** The old README, code comments, a spec, a roadmap —
  all claims to verify, never sources to copy. Copying them is how
  aspirational features get documented as shipped.
- **The file tour.** "src/utils contains utility functions" describes the
  tree, not the product. Domains come from behavior.
- **The freestyle suite.** Inventing a per-repo layout instead of the
  mandatory structure is how documentation diverges across repos until no
  reader knows where anything lives. The spine is fixed; only
  `docs/domains/` varies.
- **Any-repo filler.** "A robust, production-grade toolkit" fits every repo
  and therefore describes none. If a sentence survives transplantation into
  another repo's docs, delete it.
- **The unledgered claim.** A claim without a ledger row is invisible to the
  next audit — which is exactly how stale claims survive refactors.
- **Silent semantic rewrites.** Mechanical drift is fixed in place;
  rewriting behavior claims without approval puts words in the product's
  mouth.
- **Quoting secrets.** Documenting configuration means naming variables and
  the files that declare them — never copying values out of env or
  credential files, "example" values included.
- **Documenting the excluded.** Vendored and generated code, test fixtures,
  and ephemeral workspace dirs are not product surface.
- **Scope creep into neighbors.** API references and docstrings, changelogs
  and release notes, agent instructions (CLAUDE.md/AGENTS.md), and specs or
  plans are different jobs — this skill does not fire for them.
