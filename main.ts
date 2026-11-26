// Texts From Your Future Self — make.fun entry.
// Writes exactly one funny text message from the writer's future self
// to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "hey, it's future you. DO NOT teach Dad video calling. By 2031 he FaceTimes the whole family group chat from the toilet at 6 a.m. daily — and somehow it's legally your fault.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
