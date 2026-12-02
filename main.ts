// One Pound, One Perfect Banana Cake — make.fun bounty
// u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Writes one complete classic banana cake recipe to /output/entry.txt.
// Gate: the text must be 1-1000 characters of UTF-8, not only whitespace.
// The recipe is plain ASCII, so its character count and byte count agree,
// which also helps the smaller-text tie-break.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE =
  "1 lb (454 g) each: plain flour, butter, sugar, eggs (8 large), very ripe bananas (4, skins black). Plus 1 tsp baking soda, pinch of salt. Heat oven to 175C/350F. Grease and line a 9x5in (23x13cm) loaf tin. Beat butter and sugar 4 min until pale and fluffy. Beat in eggs one at a time. Mash bananas, leaving lumps; stir in. Fold in flour, soda, salt just until no streaks show. Bake 60-70 min until deep golden: skewer clean, top springs back, edges pull from tin. Cool 10 min in tin, then on a rack. Slice warm: tender moist crumb, deep caramelised banana flavour, crisp toffee edge. VARIATIONS: Brown-butter pecan - brown butter first, add 100 g toasted pecans. Choc-espresso - 100 g dark chocolate chunks, 1 tsp instant espresso. TIPS: 1. Stop at no streaks - overmixing toughens the crumb. 2. Room-temp eggs; don't open the oven for 45 min, for an even rise. 3. Bananas black all over - pale fruit bakes bland; darker peel, stronger flavour.";

// The gate counts characters, not bytes. Fail loudly instead of writing
// an entry the gate rejects.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry is ${RECIPE.length} characters, must be 1-1000`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read-back verification: the file on disk must be exactly the recipe
// above, byte for byte, so a silent write failure can never pass as valid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from RECIPE");
}
console.log(`wrote ${RECIPE.length} characters to /output/entry.txt`);
