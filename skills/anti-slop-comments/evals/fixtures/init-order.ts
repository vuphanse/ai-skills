import { registerCrypto } from "./crypto-registry";
import { registerTransport } from "./transport-registry";

export function initRuntime(): void {
	// don't change this order
	registerCrypto();
	registerTransport();
}
