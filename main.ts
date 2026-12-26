// One-Line Recipe for the Perfect Pancakes
// Deterministic, standard library only. Writes /output/entry.txt:
// a single cookable sentence (1-200 characters, one line).
//
// The recipe, engineered to fit one sentence without losing a step:
//   flour:liquid  250g flour to 300ml buttermilk — thick, ladleable batter
//   leavening     2 tsp baking powder for lift, plus 1/2 tsp soda whose
//                 acid is the buttermilk itself, so it fizzes on contact
//   enrichment    1 egg and 30g melted butter in the batter
//   the trick     keep the lumps — overmixing develops gluten and makes
//                 pancakes tough; lumps hydrate during the rest instead
//   rest          10 min, so the flour hydrates and the batter thickens
//   pan           medium-low and buttered: gentle heat, crisp lacy edges
//   flip cue      once only, when bubbles pop on the surface and the
//                 edges look set — the visible signal the base is done

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mix 250g flour, 2 tsp baking powder, 1/2 tsp soda, salt, 300ml " +
  "buttermilk, 1 egg, 30g melted butter, keep lumps; rest 10 min, " +
  "ladle into medium-low buttered pan, flip once bubbles pop, edges set.";

function check(entry: string): void {
  if (entry.trim().length === 0) throw new Error("entry is blank");
  if (entry.includes("\n") || entry.includes("\r"))
    throw new Error("entry must be a single line");
  if (entry.length < 1 || entry.length > 200)
    throw new Error(`entry length ${entry.length} outside 1-200`);
  // One sentence: exactly one full stop, at the very end. Semicolons
  // carry the clause breaks so the recipe reads as a single breath.
  const stops = entry.split(".").length - 1;
  if (stops !== 1 || !entry.endsWith("."))
    throw new Error("entry must be exactly one sentence");
}

function main(): void {
  check(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY + "\n") throw new Error("read-back mismatch");
  check(back.trimEnd());
  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
  console.log(ENTRY);
}

main();
