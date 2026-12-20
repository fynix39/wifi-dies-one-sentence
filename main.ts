// Backup plan for a total Wi-Fi outage, in one sentence: the streaming
// cliffhanger survives, it just moves to the fridge door.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "When the Wi-Fi dies, I'll turn the fridge magnets into a soap opera and end tonight's episode on a cliffhanger.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
// Mode 0644 at creation, then chmod as well so a pre-existing file with
// tighter permissions is still readable by the grader.
writeFileSync(outputFile, sentence + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputFile, 0o644);
