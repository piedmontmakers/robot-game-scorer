// Tests one season: score logic, button values, and the built file.
//   node scripts/test.mjs seasons/2026-27-bioglow
// Uses only Node's standard library. Exits 1 if anything fails.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { buildSeason, loadSeason } from "./build.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = process.argv[2];
if (!arg) {
  console.error("Usage: node scripts/test.mjs seasons/<folder>");
  process.exit(1);
}
const seasonDir = path.resolve(arg);
const { season } = loadSeason(seasonDir);
const spec = JSON.parse(fs.readFileSync(path.join(seasonDir, "tests.json"), "utf8"));
const Scorer = vm.runInNewContext(fs.readFileSync(path.join(root, "shared", "engine.js"), "utf8") + "\n;Scorer");

let failures = 0;
let passes = 0;
function check(name, ok, detail = "") {
  if (ok) passes++;
  else {
    failures++;
    console.log(`FAIL  ${name} ${detail}`);
  }
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// 1. Boxes: same ids, same order and same button values as the classpack scoresheet.
const expectedIds = Object.keys(spec.expectedBoxes);
check("box ids and order", same(season.boxes.map((b) => b.id), expectedIds), JSON.stringify(season.boxes.map((b) => b.id)));
for (const b of season.boxes) {
  check(`buttons for ${b.id}`, same(b.values, spec.expectedBoxes[b.id]), JSON.stringify(b.values));
  check(`${b.id} starts with 0`, b.values[0] === 0);
}
check("maximum total", Scorer.maxTotal(season) === spec.maxTotal, String(Scorer.maxTotal(season)));

// 2. Sample sheets with known totals.
for (const sheet of spec.sheets) {
  let state = Scorer.reset();
  for (const b of season.boxes) {
    if (sheet.fill === "max") state = Scorer.press(season, state, b.id, Math.max(...b.values));
    if (sheet.fill === "zero") state = Scorer.press(season, state, b.id, 0);
  }
  for (const [id, v] of Object.entries(sheet.presses || {})) state = Scorer.press(season, state, id, v);
  check(`${sheet.name}: total`, Scorer.total(season, state) === sheet.total, String(Scorer.total(season, state)));
  check(`${sheet.name}: blank boxes`, Scorer.blankCount(season, state) === sheet.blank, String(Scorer.blankCount(season, state)));
}

// 3. Press behavior and Reset.
{
  const id = season.boxes[2].id;
  const vals = season.boxes[2].values;
  let s = Scorer.press(season, {}, id, vals[vals.length - 1]);
  s = Scorer.press(season, s, id, vals[1]);
  check("pressing again replaces the value", s[id] === vals[1] && Scorer.total(season, s) === vals[1]);
  const toggled = Scorer.press(season, s, id, vals[1]);
  check("pressing the selected score again makes the box blank", toggled[id] === undefined && Scorer.blankCount(season, toggled) === season.boxes.length);
  const zeroToggled = Scorer.press(season, Scorer.press(season, {}, id, 0), id, 0);
  check("pressing 0 twice makes the box blank again", zeroToggled[id] === undefined);
  const bad = Scorer.press(season, s, id, 999);
  check("value not on a button is rejected", bad[id] === vals[1]);
  const r = Scorer.reset();
  check("reset leaves every box blank", Scorer.blankCount(season, r) === season.boxes.length && Scorer.total(season, r) === 0);
}

// 4. Built file: current, self-contained, and complete.
const outPath = path.join(seasonDir, "dist", season.outputFile);
check("built file exists", fs.existsSync(outPath), outPath);
if (fs.existsSync(outPath)) {
  const built = fs.readFileSync(outPath, "utf8");
  check("built file is up to date (run build.mjs)", built === buildSeason(seasonDir));
  check("no http or https anywhere in the built file", !/https?:\/\//i.test(built));
  check("no protocol-relative or file loads", !/(src|href)\s*=\s*["']\/\//i.test(built) && !/@import|url\(\s*["']?(?!data:)/i.test(built));
  check("no network calls in code", !/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|importScripts)\b/.test(built));
  check("only the embedded graphic is an image", (built.match(/<img\b/g) || []).length === 1 && /<img src="data:image\//.test(built));
  for (const b of season.boxes) check(`built file contains "${b.name}"`, built.includes(b.name));
}

console.log(`${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
