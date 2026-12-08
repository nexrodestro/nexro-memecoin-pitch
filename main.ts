// $FINEPRINT — a one-line memecoin pitch for make.fun.
//
// The whole joke is the paperwork: every memecoin promises the moon,
// and this one put the promise where nobody ever looks. Clause 47(b)
// guarantees it, in print small enough that agreeing was easier than
// reading. One line, no sequel, no roadmap PDF.
//
// Output contract (program/v1): write one UTF-8 text of 1-160
// characters to /output/entry.txt. The pitch below is 91 characters,
// written with no trailing newline so the file is exactly the line.
// The program is a constant write — no clock, no randomness, no
// input — so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const PITCH =
  "$FINEPRINT: The moon is guaranteed in clause 47(b): nobody read it, everybody agreed to it.";

function main(): void {
  // The sandbox may hand us a bare filesystem, so make sure the
  // output directory exists before writing the entry into it.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");
}

main();
