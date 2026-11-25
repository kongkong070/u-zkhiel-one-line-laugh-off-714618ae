// One-Line Laugh-Off — u-zkhiel-one-line-laugh-off-714618ae
// Writes exactly one funny line to /output/entry.txt.
// Node 22 stdlib only. Deterministic: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I told my AI assistant to take a day off; it spent the day applying for my job.";

export function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  const len = [...text].length;
  if (len < 1 || len > 200) {
    throw new Error(`entry must be 1-200 characters, got ${len}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

export function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never remove the output dir itself: the grader bind-mounts it.
  // Only create it (if missing) and write the file inside.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back and confirm the file on disk is byte-identical to ENTRY.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry.txt on disk does not match ENTRY");
  }
  validate(onDisk);
}

main();
