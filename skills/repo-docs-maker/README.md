# repo-docs-maker

Turns a repository into human-facing documentation a maintainer can trust:
plain-English pages grounded in inspected code and tests, every claim cited
and recorded in an audit ledger (claim → evidence `path:line` → verified-at
commit). Re-audits are mechanical — diff each claim's evidence since it was
last verified, fix mechanical drift in place, report semantic drift for
approval — so the docs stay aligned with the codebase instead of quietly
rotting. Docs are repo-canonical: README + `docs/` suite, committed like
code.

## Develop

    shakespii lint .
    shakespii test .
