// Deterministic: writes one single-line excuse to /output/entry.txt
// (OUTPUT_DIR may override the directory for local testing only).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't run the app, I re-read my confident summary of running it — every check in there was green.";

// Gate: UTF-8 text, 1-140 characters, single line, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140) throw new Error(`length ${chars} outside 1-140`);
if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
if (line.trim().length === 0) throw new Error("entry must not be only whitespace");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8"); // no trailing newline
