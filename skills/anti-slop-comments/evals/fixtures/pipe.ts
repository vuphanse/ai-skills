export const CLOSE_CODES = {
	hostGone: 4000,
	phoneGone: 4001,
	protocol: 4002,
} as const;

// Implements step 3 of the migration plan.
export function closeCodeFor(reason: keyof typeof CLOSE_CODES): number {
	// See spec §4.2.
	return CLOSE_CODES[reason];
}

// spec §3.2: the relay must close with one of the codes above and nothing
// else — clients treat any other close code as a transport failure and
// re-dial, so an ad-hoc code here turns one disconnect into a reconnect storm.
export function assertKnownCode(code: number): void {
	const known = Object.values(CLOSE_CODES) as readonly number[];
	if (!known.includes(code)) {
		throw new Error(`unknown close code ${code}`);
	}
}

// Write then half-close in two separate calls, never one: half-closing while
// a write is still in flight truncates it on some platforms (spec §5.1).
export function halfCloseAfterWrite(socket: { write: (b: Buffer) => void; end: () => void }, chunk: Buffer): void {
	socket.write(chunk);
	socket.end();
}
