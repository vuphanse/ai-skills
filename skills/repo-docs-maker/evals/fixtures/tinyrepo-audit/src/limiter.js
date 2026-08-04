// Sliding-window rate limiter: at most `limit` events per `windowMs` window.
export function createLimiter({ limit = 100, windowMs = 60_000 } = {}) {
	const hits = [];
	return {
		allow(now = Date.now()) {
			const cutoff = now - windowMs;
			while (hits.length > 0 && hits[0] <= cutoff) hits.shift();
			if (hits.length >= limit) return false;
			hits.push(now);
			return true;
		},
	};
}
