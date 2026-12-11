// Restart Required to Update: The Honest One-Line Popup (make.fun entry).
// Writes the single honest popup line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to finish updating. Your unsaved work has been saved — as a lesson.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars`);
