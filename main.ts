import { mkdirSync, writeFileSync } from "node:fs";

// Revised: real Friday flush low and today's high replace the Sunday ETF flow.
const entry =
  "BTC closes tomorrow at $48,540: shorts who chased Friday's $45,649 flush get squeezed through today's $47,857 high into thin Sunday books.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
