import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readLines(): string[] {
  try {
    const raw = readFileSync(join(inputDir, "lines.txt"), "utf8");
    return raw.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
  } catch {
    return [];
  }
}

function score(line: string): number {
  let s = 0;
  if (/\b(you|your|yours)\b/i.test(line)) s += 3;
  if (/\b(MSG|butter|salt|oyster|mashed|grandma|grandmother|table|spoon|recipe)\b/i.test(line)) s += 2;
  if (/\d/.test(line)) s += 1;
  if (/—|–/.test(line)) s += 1;
  if (line.length >= 90) s += 2;
  else if (line.length >= 60) s += 1;
  return s;
}

const lines = readLines();
const ranked = lines
  .map((l, i) => ({ l, i, s: score(l) }))
  .sort((a, b) => b.s - a.s || a.i - b.i);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "winner.txt"), ranked[0] ? ranked[0].l : "", "utf8");
writeFileSync(
  join(outputDir, "ranked.txt"),
  ranked.map((r) => r.l).join("\n") + (ranked.length ? "\n" : ""),
  "utf8"
);
writeFileSync(
  join(outputDir, "meta.json"),
  JSON.stringify({ count: lines.length, winner: ranked[0] ? ranked[0].l : "" }, null, 2) + "\n",
  "utf8"
);
// revised in build pass 2: tightened output
