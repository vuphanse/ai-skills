#!/usr/bin/env node
"use strict";

const { loadJobs } = require("./jobs");

function printTable(rows) {
	for (const row of rows) {
		console.log(`${row.id}\t${row.state}\t${row.name}`);
	}
}

function list(args) {
	const jobs = loadJobs();
	if (args.includes("--json")) {
		console.log(JSON.stringify({ jobs }, null, 2));
		return;
	}
	printTable(jobs);
}

function status() {
	const jobs = loadJobs();
	const running = jobs.filter((job) => job.state === "running").length;
	const failed = jobs.filter((job) => job.state === "failed").length;
	console.log(`total: ${jobs.length}`);
	console.log(`running: ${running}`);
	console.log(`failed: ${failed}`);
}

function main(argv) {
	const [command, ...args] = argv;
	if (command === "list") return list(args);
	if (command === "status") return status();
	console.error("usage: jobctl <list [--json] | status>");
	process.exitCode = 2;
}

main(process.argv.slice(2));
