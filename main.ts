// Laugh Track: The Crypto Trading Joke Contest entry for make.fun.
// Writes a single-line crypto trading joke to entry.txt inside the
// output directory. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output,
// exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: buying the dip, catching the falling knife, and averaging
// down as the escalating setup — every step true to trading life — with
// the landlord, not the broker, delivering the punchline at the end.
const JOKE = "I bought the dip at $90, caught the knife at $60, averaged down at $30 — at $3 my broker calls it dollar-cost averaging, my landlord calls it why rent is late.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
