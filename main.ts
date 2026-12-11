import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I held 1% for two hours out of spite. I'm spending what's left on this sentence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
