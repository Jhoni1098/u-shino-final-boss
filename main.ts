// Name the Final Boss — make.fun entry
// u-shino-name-the-final-boss-bba81f6d
//
// Writes a single original final-boss name to /output/entry.txt
// (no trailing newline) and prints it to stdout.
// Node 22+, no dependencies, no network.
//
// The name: "The Last Reckoning" — the final settling of accounts.
// Spoken aloud it lands like a verdict: the last reckoning is the
// encounter everything in the game has been building toward, and
// the name is short enough to be remembered after one hearing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Last Reckoning";

const outDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate self-check, mirroring the sealed scorer: /output/entry.txt must
// be UTF-8 text of 1 to 60 characters, not only white space. Fail
// loudly here rather than shipping an invalid entry.
const chars = [...NAME].length;
if (chars < 1 || chars > 60) {
  throw new Error(`entry is ${chars} characters, outside the 1-60 gate`);
}
if (NAME.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (NAME.includes("\n") || NAME.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (NAME !== NAME.trim()) {
  throw new Error("entry must not start or end with white space");
}
// The judge's brief frames each entry as one original boss name of
// one to three words; hold the name to that shape as well.
const words = NAME.split(/\s+/).filter(Boolean).length;
if (words < 1 || words > 3) {
  throw new Error(`entry is ${words} words, outside the 1-3 word brief`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
console.log(NAME);
