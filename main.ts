// Kitchen Candle: an original inspired-by Mahogany Teakwood recipe,
// written to /output/entry.txt.
//
// The blend is built only from the public notes (rich mahogany,
// black teakwood, dark oak, frosted lavender) and is my own
// proportioning, not the brand's formula: the two woods carry the
// body, dark oak dries the base out, and a small frosted-lavender
// top keeps the first sniff cool instead of sweet. Amounts are
// weighed for one 240 ml jar so a first-timer can scale by grams.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const title = "Mahogany Teakwood, kitchen version (inspired-by blend)";

const amounts = [
  "200 g soy-coconut container wax",
  "16 g fragrance oil total (8% load): 6 g mahogany, 5 g black teakwood,",
  "3 g dark oak, 2 g frosted lavender",
  "1 cotton wick, CD-10 size (about 1 g), stuck centred in a 240 ml jar",
];

const steps = [
  "1. Melt the wax in a double boiler to 75 C, stirring now and then;",
  "   never heat it over a direct flame.",
  "2. Take it off the heat, cool to 60 C, stir in the 16 g fragrance",
  "   for a full 2 minutes so it binds instead of pooling.",
  "3. Warm the jar with hot tap water, dry it, then at 55 C pour",
  "   slowly down the wall; centre the wick with a pencil across",
  "   the rim and leave it untouched overnight. A small sinkhole",
  "   by the wick is normal: melt the top smooth with a hair dryer.",
  "4. Cure 7 days before burning; the woods need the week to settle",
  "   or the lavender shouts over them.",
];

const safety =
  "Safety: trim the wick to 6 mm before every burn, give the first " +
  "burn 2-3 hours so the melt pool reaches the glass, and never " +
  "leave it lit unattended.";

const recipe = [title, "", ...amounts, "", ...steps, "", safety].join("\n");

// The gate wants UTF-8 text of 1 to 1000 characters, not only white
// space. Fail loudly here rather than ship an invalid entry.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry is ${recipe.length} characters, outside 1..1000`);
}
if (recipe.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
console.log(`(${recipe.length} characters)`);
