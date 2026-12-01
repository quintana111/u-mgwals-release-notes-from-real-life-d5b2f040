// Release Notes From Real Life — entry program.
// Writes one brutally honest changelog line to /output/entry.txt
// (or the path resolved from MAKEFUN_OUTPUT_DIR / OUTPUT_PATH / argv[2]).
import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "v2.3.0 — Bedtime moved to 10 p.m. for the 9th time this year. " +
  "Actual bedtime: 1:47 a.m., watching a documentary about sleep. (#SLEEP-147)";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(envDir, "entry.txt");
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) return envPath;
  const arg = process.argv[2];
  if (arg) {
    const p = isAbsolute(arg) ? arg : join(process.cwd(), arg);
    // A directory argument means <dir>/entry.txt; a file argument is used directly.
    // Detect an existing directory, otherwise treat a non-.txt path as a directory.
    const isDir = (existsSync(p) && statSync(p).isDirectory()) || !p.endsWith(".txt");
    return isDir ? join(p, "entry.txt") : p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
