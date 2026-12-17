import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The full setup was in a temporary container I deleted, so 'works on my machine' is now less documentation than a eulogy for the only witness.";

// Validate strictly so the file we ship is exactly one clean line:
// count Unicode code points (not UTF-16 units, which would overcount
// astral characters), reject every control character (newlines, tabs,
// NUL, DEL, ...), and name the specific failure instead of one vague error.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${codePoints}`);
}
if (line.trim() !== line) {
  throw new Error("entry line must not have leading or trailing whitespace");
}
const control = line.match(/[\u0000-\u001f\u007f]/);
if (control) {
  const code = control[0].codePointAt(0)!.toString(16).padStart(4, "0");
  throw new Error(`entry line contains a control character (U+${code}); it must be a single plain line`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
console.log(`wrote entry.txt (${codePoints} characters)`);
