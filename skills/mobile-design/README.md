# mobile-design

Mobile-UI composition craft — the layer between design tokens and polished
screens — as an agent skill. Token-agnostic: the skill reads the project's
own design-language doc for tokens and applies reusable composition rules
(one-anchor hierarchy, flat-row list anatomy, humanized status/time display,
a self-critique gate) on top. Reference aesthetic: Threads-style calm
monochrome.

Source of truth: `skills/mobile-design/` in the ai-skills repo. Installed
copy: `~/.claude/skills/mobile-design/` — via `shakespii install`, never by
hand-copying.

## Develop

    shakespii lint .
    shakespii test .
