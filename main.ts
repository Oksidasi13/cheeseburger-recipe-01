// SPDX-License-Identifier: MIT
// The 60-Second Classic: a McDonald's-style cheeseburger in one line —
// steam-toasted soft bun, a thin smashed 45g patty salted with crisped
// edges, American cheese melted on top, then the classic pickle, diced
// onion, ketchup and mustard, wrapped for a minute so it melds. Every
// word is an ingredient, an amount, or a cooking step in order.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Steam a soft bun; smash 45g beef patty thin, salt-pepper, crisp " +
  "edges, melt 1 American cheese slice on it; 2 pickles, diced onion, " +
  "ketchup, mustard; wrap 60s.";

const length = [...text].length;
if (length < 1 || length > 160) {
  throw new Error(`entry text must be 1-160 characters, got ${length}`);
}
if (text.includes("\n") || text.trim() !== text) {
  throw new Error("entry text must be one trimmed line");
}
for (const needed of ["bun", "patty", "cheese", "pickles", "onion", "ketchup", "mustard"]) {
  if (!text.toLowerCase().includes(needed)) {
    throw new Error(`recipe is missing ${needed}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
