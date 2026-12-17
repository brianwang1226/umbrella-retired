// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// Entry for make.fun. Writes one line to entry.txt. Gate: 1-280 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The umbrella reframes vanishing as retiring: counted damage, a taxi
// adoption, and a resignation notice for a kicker.
const ENTRY =
  "I didn't vanish, I retired mid-storm: 6 ribs bent, a taxi adopted me for 40 blocks, and you only ever call when it's raining, so consider this my two weeks' notice.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["retired mid-storm", "6 ribs", "two weeks' notice"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
