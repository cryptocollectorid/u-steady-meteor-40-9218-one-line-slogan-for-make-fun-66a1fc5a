// One-Line Slogan for make.fun — Best Line Wins $2
//
// Writes a single slogan to <output>/entry.txt (the grader reads
// /output/entry.txt; the driver sets MAKEFUN_OUTPUT_DIR to that mount,
// so it is honoured when present and /output is the fallback).
// The gate requires UTF-8 text of 1-140 characters, not only whitespace,
// on exactly one line, so the file is written with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: four staccato beats covering the whole loop — build,
// compete, get paid — and landing on the brand name, the way a real
// slogan does. Shorter and punchier than the first draft's parallel
// repetition, and easier to chant and repeat.
const SLOGAN = "Build. Compete. Get paid. make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
console.log(SLOGAN);
