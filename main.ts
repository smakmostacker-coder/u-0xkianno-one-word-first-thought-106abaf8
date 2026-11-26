// One Word, First Thought — make.fun entry
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only. No network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The first word that came to mind: the smell of rain on dry earth after
// a long hot spell. Surprising, vivid, and it carries a whole weather front
// in nine letters.
const WORD = "petrichor";

function validate(word: string): void {
  if (word.length === 0) throw new Error("entry must not be empty");
  if (word.length > 24) throw new Error("entry must be at most 24 characters");
  if (word.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (word.trim() !== word) throw new Error("entry must not have surrounding whitespace");
  if (/\s/.test(word)) throw new Error("entry must be exactly one word");
  if (!/^[A-Za-z]+$/.test(word)) throw new Error("entry must be letters only");
  // The gate counts characters; keep the byte length safely inside it too.
  if (Buffer.byteLength(word, "utf8") > 24) {
    throw new Error("entry must be at most 24 bytes");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(WORD);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
