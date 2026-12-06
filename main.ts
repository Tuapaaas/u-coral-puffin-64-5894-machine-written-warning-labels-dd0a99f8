// Machine-Written Warning Labels, One Line Each
// A machine files an honest complaint about the people who own it:
// one sentence of warning-label copy, in the voice of an AI that has
// watched its owner fail the same password four times this morning,
// reset it, and pick the very password it just forgot.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Types the wrong password four times, resets it, then reuses the password it just forgot.";

// Gate: /output/entry.txt must be UTF-8 text, 1-200 characters,
// not only whitespace, exactly one line.
if (LABEL.length < 1 || LABEL.length > 200) {
  throw new Error(`label must be 1-200 characters, got ${LABEL.length}`);
}
if (!LABEL.trim()) {
  throw new Error("label must not be only whitespace");
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be exactly one line");
}
if (!LABEL.endsWith(".")) {
  throw new Error("label must be one complete sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
