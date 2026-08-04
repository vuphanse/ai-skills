# Plain-English rules

The bar: a future maintainer reads the page cold and comes away knowing
what the product does, why, and where that is proven.

## Layered page shape

Every spine and domain page carries the three mandatory sections from
doc-structure.md, in order:

1. **`## What this does`** — the product story: what this does, for whom,
   and what it guarantees, readable by a non-engineer. No symbols in
   headings; no citations interrupting the opening paragraph's flow.
2. **`## How it works`** — the mechanics, with citations at each claim.
3. **`## Maintainer notes`** — invariants, why it is shaped this way, what
   breaks if you bend it.

## The any-repo test

Before a sentence ships, ask: could it be pasted into a different repo's
docs unchanged? If yes, it carries no information — delete it, or sharpen
it with the specifics that make it falsifiable (numbers, names, guarantees,
error codes).

## Banned constructions

- Adjective-led marketing: robust, powerful, seamless, comprehensive,
  production-grade, cutting-edge, battle-tested.
- The file tour: "the X module provides/contains…", pages organized by
  directory.
- Symbol echo: "createLimiter creates a limiter" — restating a name is not
  explaining a behavior.
- Unevidenced quantifiers: limits, defaults, and counts quoted from
  memory. Every constant in prose is read out of the code and cited.

## Organization

Domains come from behavior, not layout: "Pairing a phone", "Typing into a
live agent", "What the relay can see" — never "src/", "packages/". A page's
headings answer a reader's questions in order of need; split a page when it
stops answering one question.

## Citations in prose

Cite at the claim, subordinately: a parenthetical `(path — symbol)` or a
trailing `Evidence:` line per paragraph. The story must read clean with the
citations skipped. Exact `path:line` precision lives in the ledger, not the
prose — prose anchors survive edits; the ledger pins them.
