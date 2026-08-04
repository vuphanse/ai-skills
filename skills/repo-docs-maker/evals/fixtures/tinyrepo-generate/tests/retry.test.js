import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchWithRetry } from "../src/retry.js";

const responder = (statuses) => {
	const calls = [];
	return {
		calls,
		fetchImpl: async (url) => {
			calls.push(url);
			const status = statuses[Math.min(calls.length - 1, statuses.length - 1)];
			return { ok: status < 400, status };
		},
	};
};

test("retries 503 up to three attempts, then returns the failure", async () => {
	const r = responder([503, 503, 503]);
	const res = await fetchWithRetry("https://x.test/a", { baseDelayMs: 1, fetchImpl: r.fetchImpl });
	assert.equal(res.status, 503);
	assert.equal(r.calls.length, 3);
});

test("a 404 is returned immediately, never retried", async () => {
	const r = responder([404]);
	const res = await fetchWithRetry("https://x.test/b", { baseDelayMs: 1, fetchImpl: r.fetchImpl });
	assert.equal(res.status, 404);
	assert.equal(r.calls.length, 1);
});

test("recovers when a retry succeeds", async () => {
	const r = responder([502, 200]);
	const res = await fetchWithRetry("https://x.test/c", { baseDelayMs: 1, fetchImpl: r.fetchImpl });
	assert.equal(res.ok, true);
	assert.equal(r.calls.length, 2);
});
