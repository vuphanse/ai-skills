# anti-slop-comments

Judges source-code comments by one policy — default to no comment; a comment
earns its place only by stating a non-obvious "why" the code cannot express —
in three modes: prevention (while writing code), audit (classify each comment
keep/rewrite/remove/human-review, report only), and cleanup (minimal,
behavior-preserving, verified comment-only edits). License headers, tool
directives, generated-file markers, and public API docs are protected
categories with their own rules, never silently deleted.

## Develop

    shakespii lint .
    shakespii test .
