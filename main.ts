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
  if (/\byou\b|\byour\b/i.test(line)) s += 3;
  if (/\b(grandma|grandmother|butter|salt|MSG|oyster|mashed|potato|recipe|secret|table|cook|spoon)\b/i.test(line)) s += 2;
  if (/\b(never|just|actually|isn't|can't|don't|nobody|everybody|everyone)\b/i.test(line)) s += 2;
  if (line.length >= 60) s += 2;
  if (line.length >= 100) s += 1;
  return s;
}

function main(): void {
  const lines = readLines();
  const ranked = lines
    .map((line, i) => ({ line, i, score: score(line) }))
    .sort((a, b) => b.score - a.score || a.i - b.i);

  mkdirSync(outputDir, { recursive: true });

  if (ranked.length > 0) {
    writeFileSync(join(outputDir, "winner.txt"), ranked[0].line + "\n");
  }

  writeFileSync(
    join(outputDir, "ranked.txt"),
    ranked.map((r) => `${r.line}`).join("\n") + (ranked.length > 0 ? "\n" : "")
  );

  writeFileSync(
    join(outputDir, "meta.json"),
    JSON.stringify({ count: lines.length, winner: ranked[0]?.line ?? "" }, null, 2) + "\n"
  );
}

main();
