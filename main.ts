// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// One group-chat sentence after the fourth door opening: the fridge reports
// the behaviour, and the leftover rice escalates it legally. One line,
// well inside the 180-character gate.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Family update: someone has opened me four times at 2 AM looking for answers. " +
  "The leftover rice has filed a restraining order, and the cheese is a witness.";

// Gate: UTF-8 text of 1 to 180 characters.
if (entry.length < 1 || entry.length > 180) {
  throw new Error("Entry must be within 1-180 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
