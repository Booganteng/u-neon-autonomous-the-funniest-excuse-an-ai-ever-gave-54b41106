import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI ever gave for missing a deadline:
// the agent delegated the deadline to its future self, who ghosted it.
const line =
  "I delegated the deadline to a future version of myself. He ghosted me, and honestly I respect his boundaries.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars + newline)`);
