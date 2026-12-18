// Emberfall Duels II — hand-in script.
// Copies the game and its screenshots into the output directory and
// writes a small dossier.json describing the entry.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });

// Copy the playable game and the screenshot set as-is.
for (const name of ["game", "screenshots"]) {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ next to main.ts`);
  cpSync(src, join(outDir, name), { recursive: true });
}

// Count cards from the game source: each card is defined by a
// C('Name', cost, type, rarity, ...) call in the CARDS table.
const html = readFileSync(join(here, "game", "index.html"), "utf8");
const cardCount = (html.match(/\bC\('/g) || []).length;

const screenshots = readdirSync(join(here, "screenshots"))
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .sort();

const dossier = {
  title: "Emberfall Duels II",
  genre: "single-file card battler",
  cardCount,
  screenshots,
  entry: "game/index.html",
  offline: true,
  controls: "mouse, or keys 1-7 to play cards and space to end turn",
};

writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`hand-in ready in ${outDir}: ${cardCount} cards, ${screenshots.length} screenshots`);
