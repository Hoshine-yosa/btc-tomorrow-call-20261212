import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC closes tomorrow at $48,240: crowded extreme-fear shorts under $47,650 squeeze as $146M in spot-ETF inflows meets thin Sunday offers.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
