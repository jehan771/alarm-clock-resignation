// alarm-clock-resignation — make.fun entry
// Bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// "Your Alarm Clock's Resignation Letter, In One Line"
// The program writes one resignation line to <output>/entry.txt.
// No network, no input files: the line lives here as a constant.

import { accessSync, constants, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const LINE =
  "I resign, effective 6 a.m. tomorrow: nine years, never once late, never once believed — I leave my post to the snooze button, the only colleague you have ever listened to.";

const OUT = process.env.OUTPUT_DIR ?? "/output";

function checkLine(text: string): number {
  const n = [...text].length;
  if (n < 1 || n > 199) throw new Error(`line is ${n} chars, gate is 1-199`);
  if (text.trim() === "" || text.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }
  return n;
}

function emptyDir(dir: string): void {
  // Only the contents go; the directory itself must stay put,
  // or the grader cannot write into it afterwards.
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  const chars = checkLine(LINE);
  emptyDir(OUT);
  const target = join(OUT, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  accessSync(OUT, constants.R_OK);
  const sha = createHash("sha256").update(LINE, "utf8").digest("hex");
  console.log(`wrote ${target} (${chars} chars, sha256 ${sha})`);
}

main();
