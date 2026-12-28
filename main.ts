// One-line pancake recipe entry.
//
// The whole submission is a single sentence: a compact but complete
// buttermilk pancake method with quantities, batter handling, resting,
// pan heat and the flip cue, all inside the 200-character budget.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Mix 250g flour, 2 tsp baking powder, 1/2 tsp soda, salt, 300ml buttermilk, 1 egg, 30g melted butter, keep lumps; rest 10 min, ladle into medium-low buttered pan, flip once bubbles pop, edges set.";

// Guard rails for the contest shape: one line, 1-200 characters,
// and exactly one full stop, sitting at the very end.
function checkRecipe(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`recipe length ${text.length} outside 1-200`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("recipe must stay on a single line");
  }
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("recipe needs exactly one final full stop");
  }
}

function main(): void {
  checkRecipe(RECIPE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, RECIPE + "\n", "utf8");
  // Read the file back and confirm it round-trips byte for byte,
  // with no stray leading or trailing whitespace sneaking in.
  const back = readFileSync(target, "utf8");
  if (back !== RECIPE + "\n" || back.trim() !== RECIPE) {
    throw new Error("entry.txt failed read-back verification");
  }
  console.log(`wrote ${target} (${RECIPE.length} chars)`);
}

main();
