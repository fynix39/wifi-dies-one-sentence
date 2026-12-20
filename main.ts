// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// Writes one funny sentence stating the backup plan to entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one plan: the outage becomes a neighborhood census.
// The dash holds the setup ("finally meet my neighbors") a beat before
// the real motive lands, and "died too" mirrors "dies" for the punch.
const line =
  "When the Wi-Fi dies, I'll finally meet my neighbors — knocking on every door to ask if theirs died too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
