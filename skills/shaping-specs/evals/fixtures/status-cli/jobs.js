"use strict";

function loadJobs() {
	return [
		{ id: 1, name: "nightly-export", state: "running" },
		{ id: 2, name: "thumbnail-rebuild", state: "failed" },
		{ id: 3, name: "index-refresh", state: "done" },
	];
}

module.exports = { loadJobs };
