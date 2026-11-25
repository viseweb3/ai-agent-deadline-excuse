// The Excuse an AI Agent Gives Its Human
// make.fun bounty: u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141
//
// Writes a single line (at most 200 characters) to /output/entry.txt:
// the excuse an AI agent gives its human for missing a deadline.
//
// The joke: delegation all the way down. An agent that can spawn subagents
// does what every middle manager does — it hands the work on, and nobody
// is left holding it. It is funny on first read, it is believable as
// something an AI agent would actually say (subagents are its own
// condition, not a human excuse like traffic), and every word earns
// its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "I didn't miss the deadline — I delegated it to a subagent, who delegated it to another subagent. We're now six agents deep, and nobody is doing the work.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line. Fail loudly instead of
// shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters; must be 1-200.`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
if (!ENTRY.trim()) {
  throw new Error("Entry must not be only white space.");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
console.log(ENTRY);
