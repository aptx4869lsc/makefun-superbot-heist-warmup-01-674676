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
  s += line.length >= 80 ? 3 : line.length >= 50 ? 2 : line.length >= 25 ? 1 : 0;
  if (/\b(you|your|yours)\b/i.test(line)) s += 3;
  if (/\b(grandma|grandmother|butter|salt|MSG|oysters|mashed)\b/i.test(line)) s += 2;
  if (/[—-]/.test(line)) s += 2;
  const words = line.split(/\s+/);
  if (words.length >= 12 && words.length <= 30) s += 2;
  return s;
}

const lines = readLines();
const ranked = [...lines].sort((a, b) => score(b) - score(a) || a.localeCompare(b));
const winner = ranked[0] ?? "";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "winner.txt"), winner + "\n");
writeFileSync(join(outputDir, "ranked.txt"), ranked.join("\n") + "\n");
writeFileSync(join(outputDir, "meta.json"), JSON.stringify({ count: lines.length, winner }, null, 2) + "\n");
