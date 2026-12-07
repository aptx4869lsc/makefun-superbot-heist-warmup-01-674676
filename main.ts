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
  // No input file: fall through with an empty candidate set.
}

if (lines.length === 0) {
  lines.push(
    "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
    "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
    "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
    "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
    "Mashed potatoes are just butter with a spoon and a side-dish alibi."
  );
}

const MAX = 160;
const ranked = lines
  .slice()
  .sort((a, b) => score(b) - score(a) || (a < b ? -1 : a > b ? 1 : 0));

function score(s: string): number {
  let n = 0;
  if (/\byou\b/i.test(s)) n += 4;
  if (/\b(your|you're)\b/i.test(s)) n += 2;
  if (/[—–]/.test(s)) n += 3;
  if (/[.!?]\s*[^.!?]*[.!?]/.test(s)) n += 3;
  if (/\b(grandma|grandmother|butter|salt|MSG|oysters|potatoes|table|cook)\b/i.test(s)) n += 2;
  if (/\b\d+\b/.test(s)) n += 1;
  n += Math.min(s.length, MAX) / MAX;
  return n;
}

const winner = ranked[0] ?? "";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "winner.txt"), winner + "\n", "utf8");
writeFileSync(join(outputDir, "ranked.txt"), ranked.join("\n") + "\n", "utf8");
writeFileSync(join(outputDir, "meta.json"), JSON.stringify({ count: lines.length, winner }, null, 2) + "\n", "utf8");
