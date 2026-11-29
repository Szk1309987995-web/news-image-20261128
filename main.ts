import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(__dirname, "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.png");
copyFileSync(join(__dirname, "entry.png"), outFile);
chmodSync(outFile, 0o644);
console.log("entry.png copied to", outDir);
