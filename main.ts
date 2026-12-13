// One number, one reason: a capped-bounce call for next Friday's close.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC closes Friday Dec 18 at $45,880: post-hike ETF outflows mean every bounce meets breakeven sellers before it meets new buyers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
