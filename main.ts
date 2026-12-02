// One Pound, One Perfect Banana Cake — make.fun entry program.
// Writes the recipe text to /output/entry.txt (UTF-8, 1-1000 characters).
// Node 22, no dependencies. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One-Pound Banana Cake. Cream 1 lb butter (454 g) with 1 lb sugar (454 g) until pale, about 3 minutes. " +
  "Add 1 lb eggs (454 g, about 8 large) one by one, beating after each, then stir in 1 tsp vanilla and a pinch of salt. " +
  "Mash 1 lb very ripe bananas (454 g, skins black) and fold them in with 1 lb flour (454 g), stirring just until the flour disappears. " +
  "Divide the batter between two buttered 9x5-inch loaf pans and bake at 350°F (175°C) for 60–70 minutes, until a skewer comes out with moist crumbs and the top springs back. " +
  "Leave them in the pans for 10 minutes. The crumb is tender, buttery and damp, and the crust smells of caramelised banana. " +
  "Variations: fold in dark chocolate chunks and toasted walnuts; or replace half the sugar with brown sugar and add cinnamon. " +
  "Tips: use black-skinned bananas — moist and sweet; green ones bake dry and bland; stop stirring once the flour is gone, or the cake turns tough and sinks; " +
  "rest it overnight — the banana flavour deepens as it sits.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
