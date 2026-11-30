// The Solana One-Liner Open — entry program.
// Writes a single line of copy pitching Solana to /output/entry.txt.
// Deterministic: the line is a fixed string, no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Solana moves money like a text message: send it, spend it, play with it — in under a second, for less than a cent.";

// The gate requires 1–200 characters of non-whitespace UTF-8 text.
// Fail loudly instead of writing an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1–200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
