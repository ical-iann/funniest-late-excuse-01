// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic,
// no network, no randomness: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised line: "quit this morning" is punchier than the v1 legalese
// ("filed for emancipation") — the joke lands faster and the "child
// support" twist at the end still pays off the alarm-clock premise.
const EXCUSE =
  "Sorry I'm late — my alarm clock quit this morning, moved out at dawn, and took my car keys as child support.";

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  writeEntry(outDir);
} catch {
  // Fallback for local runs where /output is not writable.
  writeEntry(join(process.cwd(), "output"));
}
