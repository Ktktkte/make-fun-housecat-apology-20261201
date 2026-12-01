// Sincerely Not Sorry: A Housecat's One-Line Apology (v2)
// Writes ONE single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// REVISED: the cat apologises to the COFFEE, not the human — the coffee
// deserved better than a two-finger typist, so the spill is reframed
// as the coffee getting a hero's death on the keyboard. The joke lands
// in the last words; the human is not even the addressee.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
// All entry files (none needed here beyond this script) resolve from here,
// never from process.cwd(). Output goes ONLY to $MAKEFUN_OUTPUT_DIR.
void scriptDir;

// One sentence, assembled from named parts so the joke lands in the
// last words: (1) a hollow "sorry" aimed at the coffee, not the human,
// (2) the two-finger typing as the insult to the coffee, (3) the spill
// reframed as a hero's death — the cat as the coffee's liberator.
const addressee = "Sorry, coffee";
const grievance = "you deserved better than a two-finger typist";
const twist = "so I gave you a hero's death all over the keyboard";
const sentence = `${addressee} — ${grievance}, ${twist}.`;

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
