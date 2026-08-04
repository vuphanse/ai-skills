const RETRYABLE = new Set([500, 502, 503, 504]);

export async function fetchWithRetry(url, { attempts = 3, baseDelayMs = 200, fetchImpl = fetch } = {}) {
	let lastResponse = null;
	for (let attempt = 0; attempt < attempts; attempt++) {
		lastResponse = await fetchImpl(url);
		if (lastResponse.ok) return lastResponse;
		if (!RETRYABLE.has(lastResponse.status)) return lastResponse; // 4xx is the caller's bug — never retried
		if (attempt < attempts - 1) {
			await new Promise((resolve) => setTimeout(resolve, baseDelayMs * 2 ** attempt));
		}
	}
	return lastResponse;
}
