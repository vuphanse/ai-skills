import { test } from "node:test";
import assert from "node:assert/strict";
import { createLimiter } from "../src/limiter.js";

test("allows up to the limit inside one window, then denies", () => {
	const l = createLimiter();
	for (let i = 0; i < 60; i++) assert.equal(l.allow(1_000), true);
	assert.equal(l.allow(1_000), false);
});

test("events older than the window stop counting", () => {
	const l = createLimiter({ limit: 1, intervalMs: 60_000 });
	assert.equal(l.allow(0), true);
	assert.equal(l.allow(30_000), false);
	assert.equal(l.allow(61_000), true);
});
