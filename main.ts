import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Eggs, cold butter, chives: stir on lowest heat 10 minutes, lifting pan off heat every 30 seconds, for glossy custard curds like a Paris hotel breakfast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
