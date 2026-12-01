import { mkdirSync, writeFileSync } from "node:fs";

const word = "Buffering";
const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, word, "utf8");
