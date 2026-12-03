// One-Line Office Joke Laugh-Off: entry program.
// Writes one office-life joke, a single line within the gate's 200 characters, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 200;
const JOKE = "I commuted 90 minutes so my manager could join our Teams call from the desk behind me, camera off.";

function checkGate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) throw new Error(`joke is ${chars} chars; gate allows 1-${GATE_MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("joke must be a single line");
  return chars;
}

const joke = JOKE.trim();
const chars = checkGate(joke);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
