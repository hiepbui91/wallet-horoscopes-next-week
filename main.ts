import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 20 words, 1-140 chars: next week's horoscope for a crypto wallet.
const ENTRY =
  "Mercury retrogrades into your portfolio: you'll buy the dip at 3am, then watch it dip lower by breakfast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
