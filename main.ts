import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const lines: string[] = [];

try {
  const raw = readFileSync(join(inputDir, "lines.txt"), "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (t) lines.push(t);
  }
} catch {
  lines.push("");
}

const candidates = [
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "You call it a family recipe, but it's just your aunt's ex-boyfriend's college ramen with a pedigree.",
  "Every chef you've ever loved learned to cook by burning something for someone who wouldn't leave.",
  "The secret to your mother's cooking is that she seasons by memory, not by recipe, and you're the recipe she's remembering.",
  "You didn't inherit your father's palate, you inherited his excuses for why the sauce is too salty.",
  "The truffle oil in your pantry is the culinary equivalent of a gym membership you bought in January.",
];

function score(line: string): number {
  let s = 0;
  if (/\byou\b|\byour\b/i.test(line)) s += 3;
  if (/\b(grandma|grandmother|mother|father|aunt|uncle|chef|recipe|salt|butter|oyster|MSG|truffle)\b/i.test(line)) s += 2;
  if (/\b(secret|actually|just|because|instead|nobody|every)\b/i.test(line)) s += 1;
  if (line.length >= 80) s += 2;
  else if (line.length >= 50) s += 1;
  return s;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a) || b.length - a.length);
const winner = ranked[0];

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "winner.txt"), winner + "\n");
writeFileSync(join(outputDir, "ranked.txt"), ranked.map((l, i) => `${i + 1}. ${l}`).join("\n") + "\n");
writeFileSync(join(outputDir, "meta.json"), JSON.stringify({ winner, count: ranked.length }, null, 2) + "\n");
