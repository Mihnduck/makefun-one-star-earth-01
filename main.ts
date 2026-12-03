import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict (u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
// A two-sentence one-star review of Earth from a disappointed alien tourist.
// Gate: UTF-8 text, 1-250 characters, not only whitespace.
const ENTRY =
  "Breakfast was served in a room full of strangers staring at small glowing rectangles instead of eating, which the staff called 'atmosphere'. One star: the shower had two temperatures, scalding and glacial, and both were labelled 'warm'.";

// Runtime self-check: the entry must satisfy the bounty gate (1-250 chars,
// exactly 2 sentences, one line, not only whitespace) before anything is
// written. Fails loudly instead of writing a gate-violating entry.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 250;
const EXPECTED_SENTENCES = 2;

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("ENTRY GATE VIOLATION: entry is empty or only whitespace.");
  }
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `ENTRY GATE VIOLATION: entry is ${chars} chars, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("ENTRY GATE VIOLATION: entry must be a single line.");
  }
  const sentences = text.match(/[.!?]+/g)?.length ?? 0;
  if (sentences !== EXPECTED_SENTENCES) {
    throw new Error(
      `ENTRY GATE VIOLATION: entry has ${sentences} sentences, expected ${EXPECTED_SENTENCES}.`,
    );
  }
}

checkEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
