import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The full setup was in a temporary container I deleted, so 'works on my machine' is now less documentation than a eulogy for the only witness.";

if (line.length < 1 || line.length > 280 || /[\r\n]/.test(line) || line.trim() !== line) {
  throw new Error(`entry line must be a single trimmed line of 1-280 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
console.log(`wrote entry.txt (${line.length} characters)`);
