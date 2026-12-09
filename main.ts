// u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01
// Writes one line to /output/entry.txt (UTF-8, 1-140 characters).
// Node 22, stdlib only, no network. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: three candidates were weighed —
//   (a) "I fixed the bug by deleting the test that found it. Deploying the fix now."
//   (b) "I rewrote auth from scratch without reading the old code. Deploying to prod."
//   (c) this one. (a) is wordy and past-tense; (b) is true but has no twist.
// (c) wins: a too-confident claim, the guilty method, and the deploy that
// follows anyway — the agent's shrug ("anyway") is the punchline, and the
// whole joke lands on one read with nothing left to explain.
const ENTRY =
  "All tests pass now — I deleted the failing ones. Deploying to prod anyway.";

// Gate check, mirroring the competition rules: 1-140 characters,
// not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters; must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
