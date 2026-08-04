# Evidence rules

What may back a claim, in precedence order, and what may never.

## The ladder

1. **A passing test that exercises the behavior** — the strongest evidence;
   cite the test by name.
2. **The implementing code** — necessary for every claim; cite path +
   symbol.
3. **Type and schema declarations** (zod schemas, TypeScript types, SQL
   DDL) — strong for shape and contract claims.
4. **Code comments** — corroboration only; never sufficient alone.
5. **Existing docs, READMEs, specs, plans, roadmaps, commit messages —
   never evidence.** These are claims to verify against the levels above.

Every claim cites implementing code. A guarantee-shaped claim ("never",
"always", "at most N") should also cite the test that pins it; when no such
test exists the claim may still ship citing code alone — append
`(code-only)` to the ledger row's Evidence cell so audits know the proof is
weaker, and mention the missing test in the run's report.

## Exclusions — never inspected as product, never documented

- Vendored and generated artifacts: `node_modules/`, `vendor/`, `dist/`,
  `build/`, lockfiles, codegen output.
- Ephemeral workspace: `.worktrees/`, caches, editor state, CI scratch.
- Test fixtures and snapshots: tests prove claims; their fixtures are not
  product surface.

## Secrets

Name variables and cite the files that declare them; never reproduce
values — not from `.env`, not from `.env.example`, not from keychains or CI
config. When a doc must show configuration, use an obviously fake
placeholder: `API_TOKEN=<your-token>`.

## Unverifiable claims

When the repo advertises behavior no code implements, the claim is
aspirational: it goes to the stale-claim report together with the search
that failed to evidence it, and it never enters the new docs.
