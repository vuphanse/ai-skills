type Clock = () => number;

export interface BucketOptions {
	capacity: number;
	refillPerSec: number;
}

// Per-IP token bucket for new connections (spec §4.2).
export class IpBuckets {
	private readonly buckets = new Map<string, { tokens: number; last: number }>();

	constructor(
		private readonly opts: BucketOptions,
		private readonly now: Clock,
	) {}

	// check if the ip is allowed
	allow(ip: string): boolean {
		const t = this.now();
		// get the bucket for this ip or create a new one
		let b = this.buckets.get(ip);
		if (!b) {
			b = { tokens: this.opts.capacity, last: t };
			this.buckets.set(ip, b);
		}
		// This used to use a sliding-window counter before the perf rework
		// switched it to a token bucket.
		const elapsed = (t - b.last) / 1000;
		b.tokens = Math.min(this.opts.capacity, b.tokens + elapsed * this.opts.refillPerSec);
		b.last = t;
		if (b.tokens < 1) return false;
		b.tokens -= 1;
		return true;
	}

	// The /accept path is deliberately NOT rate-limited: the bucket is scoped
	// to /host so a flood of phone dials can never lock out the single host
	// slot (spec §4.2).
	exempt(path: string): boolean {
		return path === "/accept";
	}

	// prune old buckets
	prune(maxIdleMs: number): void {
		const t = this.now();
		for (const [ip, b] of this.buckets) {
			if (t - b.last > maxIdleMs) this.buckets.delete(ip);
		}
	}
}

export interface Transition {
	at: number;
	from: string;
	to: string;
}

export interface DetailView {
	recent: Transition[]; // newest-first (Task 2)
}
