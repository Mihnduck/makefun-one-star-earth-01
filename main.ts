import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict (u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
// A two-sentence one-star review of Earth from a disappointed alien tourist.
// Gate: UTF-8 text, 1-250 characters, not only whitespace.
const ENTRY =
  "Breakfast was served in a room full of strangers staring at small glowing rectangles instead of eating, which the staff called 'atmosphere'. One star: the shower had two temperatures, scalding and glacial, and both were labelled 'warm'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
