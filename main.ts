import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Twelve yoghurts, a single cucumber for show, and a cake you hid under the kale, and I am telling your loyalty card everything.";

// The till only ever speaks once: one line, one sentence, one sting.
function assertOneSentence(text: string): void {
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1) {
    throw new Error("line must be exactly one sentence");
  }
}
assertOneSentence(LINE);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const outFile = `${outDir}/entry.txt`;

const MAX_CHARS = 200;
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > MAX_CHARS) {
  throw new Error(`line is ${codePoints} code points, gate is 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace only");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.includes("—")) {
  throw new Error("line must not contain an em dash");
}
// No padding: the machine never repeats itself and never leaves gaps.
if (LINE.includes("  ")) {
  throw new Error("line must not contain a double space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: written file differs from the line");
}
if (!back.endsWith(".")) {
  throw new Error("line must end with a period");
}
console.log(`wrote ${codePoints} code points to ${outFile}`);
