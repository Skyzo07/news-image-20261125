// news-image-20261125 — "Six Stories, One Day — 25 November 2026"
// Node 22 entry: copies the finished news-summary poster (entry.png, kept
// beside this file in the repo) into $MAKEFUN_OUTPUT_DIR as entry.png.
//
// The poster itself was composed for this bounty: six verified 25 Nov 2026
// stories (Shenzhou-24 / first Pakistani in orbit, CIA & ODNI breach,
// Huawei guilty verdict, AI stock sell-off, Zelenskiy confirms Ukraine
// ship strike, Champions League night), with the date printed on the image.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (!existsSync(SOURCE)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${HERE})`);
}

// Fail loudly on a corrupt asset instead of shipping a bad file: a real
// PNG always starts with the 8-byte signature 89 50 4E 47 0D 0A 1A 0A.
const head = readFileSync(SOURCE).subarray(0, 8);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.equals(PNG_MAGIC)) {
  throw new Error("entry.png does not start with a PNG signature");
}

const target = resolve(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(SOURCE, target);

const bytes = statSync(target).size;
if (bytes > 1024 * 1024) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
}
console.log(`wrote ${target} (${bytes} bytes)`);
