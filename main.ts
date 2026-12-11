import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required: close your 40 unsaved tabs, abandon that perfect sentence, and reboot so we can install an update you'll never notice—except right now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
