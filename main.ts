// The codebase feels like a flat where the light switches are labelled in a dead language
// and the whole app lives in a drawer marked DO NOT OPEN, next to config_final_REAL_v2.json.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const LINE = "My codebase gives off the vibe of a flat where the light switches are labelled in a dead language and the whole app lives in a drawer marked DO NOT OPEN, next to config_final_REAL_v2.json.";
function emitLine(text: string): string { const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output"); if (!existsSync(dir)) { mkdirSync(dir, { recursive: true }); } const target = resolve(dir, "entry.txt"); writeFileSync(target, text, { encoding: "utf8" }); return target; }
const written = emitLine(LINE);
console.log(`Wrote entry to ${written}`);
