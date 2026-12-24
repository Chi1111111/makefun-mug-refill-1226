import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It's 3 p.m., I'm bone-dry, and your water bottle's had two refills. I held your morning together — the least you can do is hold me full.";

// Validate the bounty constraints before writing anything.
if (entry.length >= 159) {
  throw new Error(`Entry is ${entry.length} characters; it must be under 159.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be exactly one line.");
}
if (!/3 p\.m\./i.test(entry) || !/refill/i.test(entry)) {
  throw new Error("Entry must be a 3 p.m. refill plea from the mug.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
