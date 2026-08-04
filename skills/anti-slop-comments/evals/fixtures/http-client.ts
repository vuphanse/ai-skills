export interface SessionDetail {
	id: string;
	state: "active" | "waiting" | "ready" | "failed";
}

/**
 * Gets a session.
 *
 * @param id the session id
 * @returns the session detail
 */
export async function getSession(id: string): Promise<SessionDetail> {
	// build the request url
	const url = `/api/sessions/${encodeURIComponent(id)}`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`getSession ${id}: ${res.status}`);
	return (await res.json()) as SessionDetail;
}

/**
 * Retries are safe here and only here: session reads are idempotent, while
 * the mutation endpoints in this module are not — a duplicated POST
 * double-applies lifecycle verbs on the host.
 */
export async function getSessionWithRetry(id: string, attempts = 3): Promise<SessionDetail> {
	let lastError: unknown;
	for (let i = 0; i < attempts; i++) {
		try {
			return await getSession(id);
		} catch (err) {
			lastError = err;
		}
	}
	throw lastError;
}
