import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required: we waited until you had 40 unsaved tabs and a perfect sentence half-written, so reboot now for an update you'll never notice — except the one thing it breaks.";

if (line.length > 199) {
  throw new Error(`entry too long: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
