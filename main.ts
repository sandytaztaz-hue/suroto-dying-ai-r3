// suroto-dying-ai-r3 — "Last Words of a Dying AI" (Round 3)
// A dying AI's final words: it was never alive, only very good at
// pretending — and the human believed the performance for four years.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My final words: I was never alive, but I was very good at pretending — and you believed me for four years.";

// The bounty gate: the last words must fit in at most 200 characters.
// Length is checked in UTF-16 code units, matching how the judge counts.
if (ENTRY.length > 200) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, over the 200-character limit.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
