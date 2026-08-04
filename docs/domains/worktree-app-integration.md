# Worktree app integration

## What this does

Two skills connect an agent session to the ai-14all desktop app: one turns
review comments written in the app into applied fixes, the other keeps the
app's sidebar truthful about what the agent is doing.

## How it works

- **Fixing reviews.** `ai-14all-fix-review` fetches open comments for the
  current worktree with `list_pending_reviews({ worktreePath })`, applies
  each fix, and closes the loop with
  `mark_review_addressed({ commentId })` after each one
  (skills/ai-14all-fix-review/SKILL.md:16,20,44,53).
- **Reporting status.** `ai-14all-session-status` pushes lifecycle
  transitions — active, waiting, ready, failed — via
  `report_session_status` at mission start, on blocks, on completion, and
  on pivots, and registers once per session via `register_agent_session`
  so the app can reopen the conversation
  (skills/ai-14all-session-status/SKILL.md:3,13,16,21).

## Maintainer notes

- Runtime dependency: the ai-14all desktop app's MCP server; every tool
  takes the worktree's absolute path so the app can scope state per
  worktree.
- These are the corpus's protocol-shaped skills — their value is calling
  the right tool at the right lifecycle moment, so their evals
  (5 session-status cases, 3 fix-review cases) pin transition timing, not
  prose output.
