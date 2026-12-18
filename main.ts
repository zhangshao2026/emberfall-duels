// Emberfall Duels II — hand-in script.
// Copies the game and its screenshots into the output directory and
// writes the MakeFun dossier.json for the entry.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });

// Copy the playable game and the screenshot set as-is.
for (const name of ["game", "screenshots"]) {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ next to main.ts`);
  cpSync(src, join(outDir, name), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`hand-in ready in ${outDir}: dossier.json (${dossier.byteLength} bytes)`);
