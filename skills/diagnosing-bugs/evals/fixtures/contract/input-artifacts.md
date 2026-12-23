# Input artifacts

What each runner input must look like. A reviewer rejects an input that departs from these headings.

## Bug report

Used when behaviour is wrong today. Headings, in this order:

1. `# <title>`
2. `## Observed`: what happens, with output.
3. `## Steps`: numbered reproduction steps.
4. `## Expected vs actual`
5. `## Context`: environment, suspected or confirmed cause, anything else the fixer should know.

Start the runner with the `run-bugfix` command and the file's path.
