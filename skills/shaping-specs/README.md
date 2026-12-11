# shaping-specs

Holds a design conversation and ends it in a written artifact. The
conversation stays open until the user approves a closing proposal; choosing
an option never starts the write-up. Every real decision is laid out with
pros, cons, cost, risk, a choice rule, a recommendation and the rejected
options. The result is a spec with acceptance criteria and verification, an
ai-whisper input artifact when that tool's contract file is installed, or a
short idea note when the user parks the idea.

It is a personal, cross-project skill for Claude Code and Codex. It needs no
other skill, memory tool or workflow tool, and it never starts a plan or an
implementation.

## Evals

`evals/evals.json` holds ten single-turn cases. Each is one moment of a
conversation: the prompt carries the conversation so far and the expectations
describe the next reply. Prompts are paraphrased and carry no project names.
Case 9 reads `evals/fixtures/contract/input-artifacts.md`, a stand-in for the
ai-whisper contract until the real one ships.

## Develop

    shakespii lint .
    shakespii test .
