// JSON Cleanup Sprint (Node 22, stdlib only): stdin JSON array ->
// keep first record per id, sort ascending numeric id, preserve fields.
// Writes its own source to entry.txt for the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), readFileSync(new URL(import.meta.url)), { mode: 0o644 });

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => { input += c; });
process.stdin.on("end", () => {
  const first = new Map();
  for (const r of JSON.parse(input || "[]")) {
    if (!first.has(r.id)) first.set(r.id, r);
  }
  const cleaned = [...first.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(cleaned));
});
