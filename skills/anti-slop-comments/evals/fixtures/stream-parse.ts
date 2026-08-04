export const COMMENT_PREFIX = "// not a real comment: this string is data";

export function stripLineComments(src: string): string {
	// remove line comments from the source
	const out: string[] = [];
	for (const line of src.split("\n")) {
		const i = line.indexOf("//");
		// check whether the marker is inside a string literal
		out.push(i >= 0 && !insideString(line, i) ? line.slice(0, i) : line);
	}
	return out.join("\n");
}

// A naive indexOf split would break URLs ("https://…") and quoted markers;
// scan quote state up to the index instead.
function insideString(line: string, idx: number): boolean {
	let quote: string | null = null;
	for (let i = 0; i < idx; i++) {
		const ch = line[i];
		if (quote) {
			if (ch === quote) quote = null;
		} else if (ch === '"' || ch === "'" || ch === "`") {
			quote = ch;
		}
	}
	return quote !== null;
}
