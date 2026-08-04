import { timingSafeEqual } from "node:crypto";

export function tokensMatch(presented: Buffer, stored: Buffer): boolean {
	// compare the two buffers
	if (presented.length !== stored.length) return false;
	// timingSafeEqual, not ===: a byte-by-byte early-exit compare leaks how
	// many leading bytes matched, letting an attacker brute-force the token
	// one byte at a time.
	return timingSafeEqual(presented, stored);
}

export function refreshWindowMs(): number {
	// return the refresh window
	// Refresh 5 minutes early: mobile clients suspend mid-request, and a
	// token that expires in flight turns into a hard logout on iOS because
	// the OS won't retry the background fetch.
	return 5 * 60 * 1000;
}
