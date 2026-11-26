// One Word From Grandma — writes exactly one word to entry.txt.
// The word is the single word grandma would text about AI.
// Node 22, no dependencies. Deterministic: same word every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised winner from SCREENING.md: her playful robot imitation, texted to
// her grandchild about the talking machine. Scores 5 on funny (C3) and 5 on
// AI-tied (C4), and carries near-zero risk of matching a house anchor text
// (a byte-identical anchor copy can never enter the playoff or take a prize).
const WORD = "beepboop";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate, tightened in revision: exactly one word, 1-30 characters, letters
// only — no whitespace, no punctuation tricks, no digits.
if (!/^[A-Za-z]{1,30}$/.test(WORD)) {
  throw new Error(
    `word fails the gate (must be one word, 1-30 letters, no punctuation): ${JSON.stringify(WORD)}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, WORD, "utf8");

// Read it back and verify byte-identical to the winner.
const back = readFileSync(outPath, "utf8");
if (back !== WORD) {
  throw new Error(
    `verification failed: wrote ${JSON.stringify(WORD)}, read back ${JSON.stringify(back)}`,
  );
}

console.log(
  `wrote ${JSON.stringify(back)} (${[...back].length} chars) to ${outPath}`,
);
