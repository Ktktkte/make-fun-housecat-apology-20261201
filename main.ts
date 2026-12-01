// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes ONE single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The cat apologises for knocking a full cup of coffee onto a keyboard,
// with no genuine regret anywhere in it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
// All entry files (none needed here beyond this script) resolve from here,
// never from process.cwd(). Output goes ONLY to $MAKEFUN_OUTPUT_DIR.
void scriptDir;

// One sentence, built from three beats so the joke lands in the last words:
// (1) a hollow "sorry", (2) the cup was in the cat's sunbeam + the typing
// was deafening, (3) the spill reframed as debugging help.
const beats = [
  "Sorry about your coffee baptizing the keyboard",
  "it was sitting in my sunbeam and your typing was deafening",
  "somebody had to debug that racket with a splash",
];
const sentence = `${beats[0]} — ${beats[1]}, and ${beats[2]}.`;

// Gate: UTF-8, 1–200 chars, not only whitespace, exactly one sentence.
if (
  sentence.length < 1 ||
  sentence.length > 200 ||
  !sentence.trim() ||
  (sentence.match(/\./g) ?? []).length !== 1
) {
  throw new Error(`Invalid entry sentence (${sentence.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
