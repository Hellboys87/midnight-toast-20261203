import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps = [
  "Midnight Honey-Chili Crunch Toast: Toast 1 thick slice of white sandwich bread until deep golden and crisp at the edges.",
  "While it is still hot, spread 2 tbsp peanut butter edge to edge so it melts into a glossy pool.",
  "Drizzle 1 tbsp honey over in a slow zigzag and let it sink in for 10 seconds.",
  "Dust with 1/2 tsp cinnamon, then a pinch of chili flakes - the sweet heat blooms in the warm honey.",
  "Take the first bite at the counter - honey dripping, peanut butter molten, crust shattering - before midnight swallows the crunch.",
];
const recipe = steps.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} chars) to ${outDir}`);
