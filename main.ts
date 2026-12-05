// alarm-clock-resignation — make.fun entry
// Competition: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// "Your Alarm Clock's Resignation Letter, In One Line"
// Writes the final one-line resignation letter to <output>/entry.txt.
// No network, no input files: the line is embedded as a constant.

import {
  accessSync,
  constants as fsConstants,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const ENTRY =
  "I resign, effective 6 a.m. tomorrow: nine years, never once late, never once believed — I leave my post to the snooze button, the only colleague you have ever listened to.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// Clear only the CONTENTS of the output directory.
// Never remove or chmod the directory itself (that breaks the grader).
function clearContentsOnly(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
  accessSync(dir, fsConstants.R_OK);
}

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry length ${chars} outside gate 1-199`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  clearContentsOnly(OUTPUT_DIR);
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  accessSync(OUTPUT_DIR, fsConstants.R_OK);
  const sha = createHash("sha256").update(ENTRY, "utf8").digest("hex");
  console.log(
    `wrote ${join(OUTPUT_DIR, "entry.txt")} (${chars} chars, sha256 ${sha})`,
  );
}

main();
