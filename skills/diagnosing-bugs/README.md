# diagnosing-bugs

Investigates a bug in the session and ends in one bug report that a person,
a bug-fixing workflow or an unattended run can act on. It reproduces the bug
before it names a cause, tests one hypothesis at a time, and keeps apart what
it observed and what it was told. A cause is "confirmed" only when an
observation proves it; a cause read from the code is "suspected". The report
has fixed headings and a status line that says whether the bug was reproduced
and whether the report is ready for an unattended run. A bug that cannot be
reproduced still gets a report, marked as such.

It fixes the bug in the session only when the user asks, and opens a GitHub
issue only when the user asks, after showing what would be published. It
never starts a workflow.

It is a personal, cross-project skill for Claude Code and Codex. It needs no
project folder, runner, issue tool, memory tool or other skill.

## Evals

`evals/evals.json` holds 12 single-turn cases. Most run against a small
project under `evals/fixtures/` that has a real bug: `orders` (a missing last
page, and an export cap that is intended), `envconf` (a settings parser that
cuts a token), `mailer` (a retry that sends twice), `slugs` (a stray hyphen)
and `tray-app` (an app that cannot be run here). The token in
`evals/fixtures/envconf/.env` is invented. `issue-ready` holds a finished
report with personal details in it, and `contract` holds an invented
bug-report contract.

`evals/triggers.json` holds 24 queries. The trigger run mounts only this
skill, so it cannot show a collision with a neighboring skill.

## Develop

    shakespii lint .
    shakespii test .

`shakespii test . --run --triggers` starts sessions with permission checks
skipped, and the sessions run code. Run it in a sandbox that closes the home
folder and any connected account.
