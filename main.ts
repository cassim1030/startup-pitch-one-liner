// The Brutally Honest One-Line Startup Pitch
// One sentence, written exactly as judged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Our AI agent does your job autonomously in the demo, then quietly sends the hard 90% to contractors in Manila for $3 an hour.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`gate: ${chars} chars`);
  console.log(`entry.txt: ${chars} chars`);
}

checkGate(entry);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
