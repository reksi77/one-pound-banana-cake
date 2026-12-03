// One Pound, One Perfect Banana Cake — make.fun bounty (v2 resubmit)
// u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Writes one complete classic banana cake recipe to /output/entry.txt.
// Gate: the text must be 1-1000 characters of UTF-8, not only whitespace.
// The recipe is plain ASCII, so its character count and byte count agree,
// which also helps the smaller-text tie-break.
//
// v2 vs v1 (rank 491/2,775, win rate 0.551 in round 2): the judge's
// weakest v1 criterion was #3, delicious to imagine (4/5). v1 said
// "tender moist crumb, deep caramelised banana flavour, crisp toffee
// edge" — three generic adjectives. v2 keeps the full #1/#2/#4/#5
// skeleton and replaces that line with four specific images: a fine,
// damp crumb; the smell of brown sugar and overripe banana; a flavour
// dark and sweet as the black peel promised; a crisp caramelised crust.
// Two small accuracy wins ride along: 9 large eggs is the true weight
// of 1 lb (454 g) of shelled eggs, and the middle shelf plus a visible
// "top domes evenly" sign sharpen beginner clarity and the even-rise tip.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE =
  "1 lb (454 g) each: plain flour, butter, sugar, eggs (9 large), very ripe bananas (4, skins black). Plus 1 tsp baking soda, pinch of salt. Heat oven to 175C/350F, middle shelf. Grease and line a 9x5in loaf tin. Beat butter and sugar 4 min until pale and fluffy. Add eggs one at a time. Mash bananas, keep lumps; stir in. Fold in flour, soda, salt until no streaks show. Bake 60-70 min until deep golden: skewer clean, top springs back, edges pull away. Cool 10 min in tin, then on a rack. Eat warm: a fine, damp crumb, the smell of brown sugar and overripe banana, a flavour dark and sweet as the black peel promised, under a crisp caramelised crust. VARIATIONS: Brown-butter pecan: brown butter, add 100 g toasted pecans. Choc-espresso - 100 g dark choc chunks, 1 tsp instant espresso. TIPS: 1. Stop at no streaks - overmixing toughens the crumb. 2. Room-temp eggs, oven shut 45 min - the top domes evenly. 3. Bananas black all over - pale fruit bakes bland; darker peel, stronger flavour.";

// The gate counts characters, not bytes. Fail loudly instead of writing
// an entry the gate rejects. The tie-break also rewards fewer bytes, so
// keep the recipe plain ASCII: byte count must equal character count.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry is ${RECIPE.length} characters, must be 1-1000`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (Buffer.byteLength(RECIPE, "utf8") !== RECIPE.length) {
  throw new Error("entry must be plain ASCII so bytes equal characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read-back verification: the file on disk must be exactly the recipe
// above, byte for byte, so a silent write failure can never pass as valid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from RECIPE");
}
console.log(
  `wrote ${RECIPE.length} characters (${Buffer.byteLength(RECIPE, "utf8")} bytes, ASCII) to /output/entry.txt`,
);
