import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "No gym today, my Fitbit thinks I died on Tuesday and I don't want to get its hopes up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
