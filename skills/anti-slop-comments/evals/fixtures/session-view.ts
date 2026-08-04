const TEAM_ID = process.env.TEAM_ID ?? "default";

// TODO(#482): support multi-region failover once the second region is live.
export function regionFor(userId: string): string {
	return TEAM_ID === "default" ? "us-east" : "eu-west";
}

// Skipped for now — phase 2 will handle multi-user registration.
export function registerUsers(users: string[]): void {
	if (users.length > 1) return;
	users.forEach((u) => console.log(`registered ${u}`));
}

export function computeTotal(items: { price: number; qty: number }[]): number {
	let d = items.reduce((sum, i) => sum + i.price * i.qty, 0) * 0.9;
	// the discounted total
	return d;
}

// Read node.textContent, not node.innerText.
export function visibleText(node: { textContent: string | null }): string {
	return node.textContent ?? "";
}

// Annoyingly, the vendor auth SDK silently no-ops a second concurrent
// refreshToken() call instead of queuing it.
let refreshing = false;
export async function refreshToken(sdk: { refreshToken(): Promise<string> }): Promise<string | null> {
	if (refreshing) return null;
	refreshing = true;
	try {
		return await sdk.refreshToken();
	} finally {
		refreshing = false;
	}
}

// See the retry policy in retry-config.ts:42
export const MAX_RETRIES = 3;

// A stale write can land after a fresher read already completed; the
// sequence guard drops it instead of corrupting newer state.
let latestSeq = 0;
export function applyIfCurrent(seq: number, apply: () => void): void {
	if (seq < latestSeq) return;
	latestSeq = seq;
	apply();
}
