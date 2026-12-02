// The Midnight Toast Recipe Contest
// Entry for the make.fun bounty "The Midnight Toast Recipe Contest".
// One short toast recipe: one slice of bread, at most four ordinary pantry
// ingredients, fast steps. Gate: at most 600 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Midnight Honey-Chilli Toast
Toast 1 thick slice of bread until golden. Mash half a ripe banana with a fork and spread it on thick. Drizzle with honey, scatter a pinch of chilli flakes, and finish with a tiny pinch of flaky salt. Eat standing in the dark kitchen, like it never happened.
Why it works: warm banana turns custardy, honey goes toffee-ish, chilli wakes it all up, and salt makes you want another bite.`;

// Gate from the bounty rules: at most 600 characters. The check names the
// actual count so a failure tells you exactly how far over the limit it is.
const MAX_CHARS = 600;

const charCount = ENTRY.length;

if (charCount > MAX_CHARS) {
  throw new Error(
    `Recipe is ${charCount} characters, over the ${MAX_CHARS}-character limit.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt: ${charCount} characters.`);
