import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const ENTRY =
  "By the end of 2027, agents will ship better everyday apps because an agent kills its pet feature the week the data turns on it, and a human defends theirs until the next reorg.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS || ENTRY.trim().length === 0) {
    throw new Error(`Invalid entry length: ${chars}`);
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
