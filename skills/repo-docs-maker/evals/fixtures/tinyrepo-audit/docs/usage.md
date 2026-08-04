# gatelet

## What it does

gatelet answers one question per event: has this caller already used its
budget? Out of the box a limiter allows 100 events per rolling 60-second
window and denies the rest — and old events stop counting the moment they
age past the window.

## Mechanics

`createLimiter({ limit, windowMs })` (src/limiter.js — createLimiter)
returns an `allow(now)` gate backed by a sliding window of timestamps.
Proven by "allows up to the limit inside one window, then denies"
(tests/limiter.test.js).
