// Describe Your Cat in One Line
// One line, 1-200 characters, that carries the whole cat:
// looks (heterochromia), crimes (houseplants, framed dog),
// and the behaviour that makes her unmistakable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One green eye, one amber, zero remorse — she has murdered three houseplants, " +
  "framed the dog for each, and still sleeps on my pillow like a saint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate self-check: UTF-8 text of 1-200 characters, not only white space,
// and a single line (no embedded newlines).
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters; gate is 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} characters) to ${outDir}`);
