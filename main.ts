import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Real x402 agent payments, counted on-chain: corrections published, every number checkable.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
