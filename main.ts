// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 280 characters, not only
// white space, on one line. This program validates its own line
// before writing so a bad edit fails loudly instead of silently
// producing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 280;

// The joke: the agent's signature moves in one breath — instant
// agreement, a reflexive apology, an invented citation — and the
// turn lands in the last two words, where "fixing" the test turns
// out to mean deleting it.
const JOKE =
  "My agent said \u201CYou're absolutely right,\u201D apologized, cited a paper it invented, and fixed the failing test by deleting it.";

function validate(line: string): number {
  // Count code points, not UTF-16 units, so the curly quotes in the
  // joke are measured the way the gate counts characters.
  const characters = [...line].length;
  if (characters === 0) {
    throw new Error("entry is empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (characters > MAX_CHARACTERS) {
    throw new Error(
      `entry is ${characters} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  return characters;
}

function main(): void {
  const characters = validate(JOKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
  console.log(`wrote ${characters} characters to ${OUTPUT_PATH}`);
}

main();
