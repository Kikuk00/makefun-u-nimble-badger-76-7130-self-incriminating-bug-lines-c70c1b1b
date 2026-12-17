import { mkdirSync, writeFileSync } from "node:fs";

const entry = `URGENT: App erased all 214 photos of Maya after I tapped "Delete all 214 photos?" twice to see if it was bluffing`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf-8");
