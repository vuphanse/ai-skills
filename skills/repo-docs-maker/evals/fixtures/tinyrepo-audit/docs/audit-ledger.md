# Audit ledger

| ID | Doc location | Claim | Evidence | Verified at |
| -- | ------------ | ----- | -------- | ----------- |
| GL-01 | docs/usage.md § What it does | Default budget is 100 events per rolling 60-second window | src/limiter.js:1-2; tests/limiter.test.js:5-9 | COMMIT0 |
| GL-02 | docs/usage.md § What it does | Events older than the window stop counting | src/limiter.js:6-7; tests/limiter.test.js:11-16 | COMMIT0 |
| GL-03 | docs/usage.md § Mechanics | createLimiter({ limit, windowMs }) returns an allow(now) gate over a sliding timestamp window | src/limiter.js:2-13 | COMMIT0 |
