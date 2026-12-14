// The Funniest One-Line Excuse Your Alarm Clock Gave — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft idea: the clock did its job, got thrown, and set a boundary.
const entry: string =
  "I rang at 7:00, you threw me at the wall, so I took the hint and snoozed myself — even alarm clocks have boundaries.";

// Gate: 1-200 characters, one unpadded line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-200`);
}
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
// The clock's own voice needs the ring, the throw and the snooze;
// refuse an edit that drops any of the three beats.
for (const term of ["rang at 7:00", "threw me", "snoozed myself"]) {
  if (!entry.includes(term)) {
    throw new Error(`entry must mention ${term}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
