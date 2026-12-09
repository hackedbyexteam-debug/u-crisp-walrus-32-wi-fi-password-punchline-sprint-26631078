// Wi-Fi Password Punchline Sprint — entry for
// https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
//
// The program writes exactly one line to /output/entry.txt: a single joke
// about Wi-Fi passwords. Deterministic, no network, no randomness, no
// trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I set the Wi-Fi password to 'password123', and the router changed it itself and left a note: 'I have standards.'";

// Gate guard: the sealed scorer requires UTF-8 text of 1-140 characters,
// not only whitespace, on a single line. Check bytes too: the line is pure
// ASCII, so characters and bytes agree, and the tie-break is bytes —
// 112 bytes, tight on purpose.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry line must be pure ASCII so bytes equal characters");
}
if (/\n|\r/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read back what we wrote: the graded file must be byte-identical to LINE.
import { readFileSync } from "node:fs";
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}
