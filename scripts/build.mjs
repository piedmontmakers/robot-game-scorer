// Builds one season into a single self-contained HTML file.
//   node scripts/build.mjs seasons/2026-27-bioglow
// Uses only Node's standard library. Output goes to <season>/dist/<outputFile>.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const mimeTypes = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };

export function loadSeason(seasonDir) {
  const source = fs.readFileSync(path.join(seasonDir, "season.js"), "utf8");
  return { source, season: vm.runInNewContext(source + "\n;SEASON") };
}

export function buildSeason(seasonDir) {
  const { source, season } = loadSeason(seasonDir);
  const read = (...p) => fs.readFileSync(path.join(...p), "utf8");

  const bannerPath = path.join(seasonDir, season.banner);
  const mime = mimeTypes[path.extname(bannerPath).toLowerCase()];
  if (!mime) throw new Error("Unsupported banner type: " + season.banner);
  const bannerUri = `data:${mime};base64,` + fs.readFileSync(bannerPath).toString("base64");

  const engine = read(root, "shared", "engine.js");
  for (const [name, code] of [["season.js", source], ["engine.js", engine]]) {
    if (/<\/script/i.test(code)) throw new Error(name + " contains </script>");
  }

  const values = {
    TITLE: escapeHtml(`${season.title} · ${season.name} ${season.year}`),
    HEADING: escapeHtml(season.title),
    BANNER: bannerUri,
    BANNER_ALT: escapeHtml(season.bannerAlt),
    FOOTER: escapeHtml(season.footer),
    THEME_CSS: read(seasonDir, "theme.css"),
    BASE_CSS: read(root, "shared", "base.css"),
    SEASON_JS: source,
    ENGINE_JS: engine
  };
  // Function replacers so "$" in code is never treated as a replacement pattern.
  return read(root, "shared", "template.html").replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => {
    if (!(key in values)) throw new Error("Unknown placeholder " + m);
    return values[key];
  });
}

function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error("Usage: node scripts/build.mjs seasons/<folder>");
    process.exit(1);
  }
  const seasonDir = path.resolve(arg);
  const { season } = loadSeason(seasonDir);
  const html = buildSeason(seasonDir);
  const out = path.join(seasonDir, "dist", season.outputFile);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`Wrote ${path.relative(process.cwd(), out)} (${Math.round(html.length / 1024)} KB)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
