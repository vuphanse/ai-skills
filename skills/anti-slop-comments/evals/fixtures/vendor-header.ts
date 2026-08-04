/*
 * Copyright (c) 2024 Acme Corp.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 */

/* eslint-disable no-bitwise -- CRC32 needs xor/shift on raw ints */

// prettier-ignore
const CRC_TABLE = [0x00000000, 0x77073096, 0xee0e612c, 0x990951ba];

export function crc32(bytes: Uint8Array): number {
	// initialize the crc to all ones
	let crc = 0xffffffff;
	for (const b of bytes) {
		// @ts-expect-error -- table index is always in range by construction
		crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ b) & 0xff];
	}
	return (crc ^ 0xffffffff) >>> 0;
}
