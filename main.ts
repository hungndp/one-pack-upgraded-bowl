// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes a pho-style upgraded instant-noodle recipe to entry.txt.
// Node 22 stdlib only: no network, no secrets, deterministic output.
// The gate needs 1-1000 characters of UTF-8 text; this recipe is 984.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADER = "PHO-STYLE BOWL — 1 pack noodles";
const INGREDIENTS =
  "BROTH: 500 ml water, pack seasoning, 1 star anise, 1 cinnamon stick, 1 tsp fish sauce, 1 tsp sugar. " +
  "PROTEIN: 80 g sliced beef, 1 egg. VEG: 1/2 onion, 30 g ginger, 60 g sprouts, 1 spring onion, 6 basil. " +
  "TOPPINGS: 1 lime wedge, 1 tsp hoisin, 1 tsp sriracha, pepper.";
const STEPS = [
  "1. Char onion, ginger in a dry pan on high heat, 3 min. Boil with star anise and cinnamon 5 min on medium heat; lift out, stir in seasoning, fish sauce, sugar.",
  "2. Add noodles, cook 3 min on medium-high; lay beef on top for the last 1 min.",
  "3. Boil the egg 6 min, cool 1 min, halve.",
  "4. Bowl it: noodles, broth, beef, egg, sprouts, spring onion, basil; lime, hoisin, sriracha, pepper.",
].join("\n");
const EXTRAS = [
  "VARIATIONS: (1) Prawns: 100 g prawns instead of beef, last 2 min. (2) Veggie: 100 g fried tofu, 40 g mushrooms, no beef.",
  "TIPS: (1) Eat in 5 min — noodles drink broth and go soggy. (2) Fish sauce after the boil keeps its aroma bright. (3) Slice beef paper-thin while half-frozen so it cooks in 60 seconds.",
].join("\n");

const RECIPE = `${HEADER}\n${INGREDIENTS}\n\n${STEPS}\n\n${EXTRAS}`;

const MAX_CHARS = 1000;

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function assertGate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`recipe is ${text.length} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("recipe is only whitespace, gate needs real text");
  }
}

function main(): void {
  assertGate(RECIPE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, RECIPE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== RECIPE) {
    throw new Error("read-back mismatch: entry.txt differs from the recipe text");
  }
  console.log(`wrote entry.txt (${RECIPE.length} chars)`);
}

main();
