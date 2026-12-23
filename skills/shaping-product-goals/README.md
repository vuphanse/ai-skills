# shaping-product-goals

Holds the conversation between a seed idea and system design, and ends it in
one goal document: what is being built, who it is for, what counts as
accomplished at each stage, and what it must never do. It asks one question
per reply, keeps the owner's words apart from its own calls, and offers
checks that build nothing before anyone builds. Every point of "accomplished"
names who judges it, on what, what judging costs and what each result
decides. The document is written only after the owner approves a closing
proposal. When the goal changes later (a new audience, a finished stage, a
judged point, a changed limit), the same skill reopens the document and adds
to its record.

It is a personal, cross-project skill for Claude Code and Codex. It needs no
project folder, other skill, memory tool or search tool. It never designs the
system, compares stacks, runs a trial, or starts a spec, a plan or a build.
System design is a separate conversation that starts from the document's "For
system design" section.

## Evals

`evals/evals.json` holds 22 single-turn cases. Each is one moment of a
conversation: the prompt carries the conversation so far, and the
expectations describe the next reply or the file it writes. Prompts are
paraphrased, and every name in them is invented. Cases 16 to 21 read
`evals/fixtures/video-tool/`, a small project with a goal document in the
skill's shape.

`evals/triggers.json` holds 23 queries. The trigger run mounts only this
skill, so it cannot show a collision with a neighboring skill such as
`shaping-specs`.

## Develop

    shakespii lint .
    shakespii test .

`shakespii test . --run --triggers` starts sessions with permission checks
skipped. Several trigger queries name files that do not exist, and a session
may search the machine, and any account connected to it, for them. Run it in
a sandbox that closes both.
