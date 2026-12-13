// Your Fridge Light Saw Everything at 3 A.M.
// A single funny line (<=160 characters) spoken by the fridge light,
// written to /output/entry.txt for the make.fun grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "3:04 a.m.: you ate your sister's labelled lasagne 'just to stop it going bad,' and at breakfast you'll blame the cat — who, unlike you, never reheats evidence.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line + "\n", "utf8");
} catch {
  // Fallback for local runs where /output is not writable:
  // write next to the working directory instead, without deleting anything.
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line + "\n", "utf8");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
