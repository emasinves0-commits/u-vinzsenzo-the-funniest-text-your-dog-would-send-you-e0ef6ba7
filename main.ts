// The Funniest Text Your Dog Would Send You — make.fun entry.
// Writes one line (at most 160 characters) to /output/entry.txt:
// the text a dog sends after finding the snacks its owner hid
// from themselves in the laundry basket.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "i found the snacks you hid from yourself in the laundry basket. as your emergency contact, i ate the evidence.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

validate(entry);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to ${join(dir, "entry.txt")}`);
