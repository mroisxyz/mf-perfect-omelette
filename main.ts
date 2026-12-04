// One Pan, One Perfect Omelette.
// Writes a single complete omelette recipe (UTF-8, 1-1000 chars) to /output/entry.txt.
// No network, no randomness, no clock: the output is fully deterministic.

import { writeFileSync, mkdirSync } from "node:fs";

const RECIPE = `FLUFFY GOLDEN OMELETTE (1 serving, ~5 min)
20 cm non-stick pan, medium heat.

INGREDIENTS
- 3 large eggs (~150 g)
- 1 tsp (5 ml) water or milk, optional
- 1 tsp (5 g) unsalted butter + extra 1 tsp finishing
- 1/4 tsp salt, 1/8 tsp pepper
- Filling, optional, 15 g: cheddar + chives OR ham OR spinach

METHOD
1. Beat eggs + salt + pepper + water 20 s until just mixed.
2. Heat pan 30 s. Melt butter 10 s, swirl. Pour eggs, stir 5 s. Hands off.
3. Cook 15 s. Lift edges 3x, 10 s each, pulling set curd to center, tilt so runny egg flows under. Stop ~50 s at 80% set.
4. Add filling; fold one third once; slide onto plate. Dot with butter. Serve hot.

VARIATIONS
1. Cheese & herb: stir 15 g grated mozzarella + 1 tsp chives into eggs; add 10 g feta inside.
2. Spinach mushroom: saute 30 g spinach + 30 g mushroom in butter 1 min; add inside.

TIPS
1. Cold eggs + gentle heat + no over-mixing = tender; stop at 80% set.
2. Fold once, fast, pan off heat; butter = golden, never rubbery; salt at end.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, RECIPE, "utf8");

// Self-check: 1-1000 characters, not only whitespace.
const len = [...RECIPE].length;
if (len < 1 || len > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe length ${len} out of range`);
}
