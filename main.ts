// Name the Final Boss — make.fun bounty entry (u-shino-name-the-final-boss-bba81f6d)
//
// Writes a single original final-boss name to /output/entry.txt and nothing
// else. Deterministic: the name is a constant, so every run writes identical
// bytes. The output path can be overridden with ENTRY_OUTPUT for local runs;
// the grader runs with the default /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: an invented name with hard consonants, plus a title word that
// hints at world-unmaking menace without explaining itself.
const BOSS_NAME = "Vexhalor the Unmade";

// The sealed gate only accepts 1-60 characters, 1-3 words, not blank.
// Check the constant up front so a bad name fails loudly instead of
// silently producing an invalid entry.
const WORDS = BOSS_NAME.trim().split(/\s+/);
if (
  BOSS_NAME.length < 1 ||
  BOSS_NAME.length > 60 ||
  WORDS.length < 1 ||
  WORDS.length > 3 ||
  BOSS_NAME.trim().length === 0
) {
  throw new Error(`Boss name fails the entry gate: ${JSON.stringify(BOSS_NAME)}`);
}

// Where the entry goes. The grader provides /output; local runs may point
// ENTRY_OUTPUT at a scratch file instead.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, BOSS_NAME, "utf8");
