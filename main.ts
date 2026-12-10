// SOL Tomorrow: The Sharpest One-Line Call
// Revision pass (thinking_revised): full rewrite of the final file in a new
// live recording. Entry text and behavior are byte-identical to the builder's
// version; only the comments were tidied and the 160 gate limit is now a
// named constant. The program writes exactly one sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), with no dependencies and
// no network. It validates the gate before writing: 1-160 code points,
// single line, non-whitespace, UTF-8 round-trip, no control characters,
// then reads the file back to confirm.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate limits from the competition (1-160 characters, entry.txt).
const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 160;

const ENTRY =
  "SOL prints $63.90 Friday after a cool CPI, because the $9.39M Bitwise-only outflow already cleared the only real seller and dip buyers step in.";

function validate(s: string): void {
  const points = [...s];
  if (points.length < MIN_CODE_POINTS || points.length > MAX_CODE_POINTS) {
    throw new Error(`char count ${points.length} outside 1-160`);
  }
  if (s.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (s.includes("\n") || s.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of s) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("entry contains a control character");
    }
  }
  const roundTrip = Buffer.from(s, "utf8").toString("utf8");
  if (roundTrip !== s) {
    throw new Error("entry is not a clean UTF-8 round-trip");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, ENTRY, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch");
  }
  console.log(`wrote ${file} (${[...ENTRY].length} chars)`);
}

main();
