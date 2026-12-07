import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const lines: string[] = [];

try {
  const raw = readFileSync(join(inputDir, "lines.txt"), "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (t.length > 0) lines.push(t);
  }
} catch {
  lines.push(
    "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
    "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
    "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
    "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
    "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt."
  );
}

function score(line: string): number {
  let s = 0;
  if (/\byou\b/i.test(line)) s += 3;
  if (/\b(grandma|grandmother|butter|salt|MSG|oysters|mashed potatoes|recipe|ingredient)\b/i.test(line)) s += 2;
  if (/\b(just|isn't|actually|nobody|never)\b/i.test(line)) s += 2;
  if (/[—-]/.test(line)) s += 1;
  s += Math.min(line.length, 140) / 10;
  return s;
}

const ranked = [...lines].sort((a, b) => score(b) - score(a) || a.localeCompare(b));
const winner = ranked[0] || "";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "winner.txt"), winner + "\n");
writeFileSync(join(outputDir, "ranked.txt"), ranked.join("\n") + "\n");
writeFileSync(
  join(outputDir, "meta.json"),
  JSON.stringify({ winner, count: ranked.length, top: ranked.slice(0, 3) }, null, 2) + "\n"
);
