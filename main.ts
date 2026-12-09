// Your Cat's One-Line Review of Your Life Choices — u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
// Writes one line, in the cat's own voice reviewing its human's life choices,
// to /output/entry.txt. Gate: entry.txt must be UTF-8, 1-199 characters,
// not whitespace only. Deterministic: no network, no clock, no randomness.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why the kicker works: the first three beats list purchases the human made
// for himself, so the final clause flips ownership — the cat does not complain
// about the purchases, it has already taken them and is hiring a new human.
const SENTENCE =
  "He bought a $400 ergonomic chair for his back, a $90 lamp for his mood, and a five-year plan for his life — I own all three now, and I am interviewing his replacement.";

if (SENTENCE.length < 1 || SENTENCE.length > 199 || SENTENCE.trim().length === 0) {
  throw new Error(`entry out of gate: ${SENTENCE.length} characters (must be 1-199)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
chmodSync(outPath, 0o644);
