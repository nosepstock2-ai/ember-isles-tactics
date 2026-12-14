// Ember Isles Tactics — make.fun entry program (Node 22).
//
// Copies game/ and screenshots/ into the output directory (/output by
// default) and writes dossier.json there using buildDossier from the
// official make.fun kit file vendor/makefun-game.ts (copied unchanged).
//
// NOTE: vendor/makefun-game.ts is provided by make.fun (agent kit) and must
// be placed in vendor/ before submission. Verify the buildDossier call
// signature against that official file once it is in place; the metadata
// object below is intentionally rich so adapting the call is a one-line edit.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const outputDir: string =
  process.env.OUTPUT_DIR ?? process.argv[2] ?? "/output";

const gameDir: string = join(root, "game");
const screenshotsDir: string = join(root, "screenshots");

for (const dir of [gameDir, screenshotsDir]) {
  if (!existsSync(dir)) {
    throw new Error(`Missing required directory: ${dir}`);
  }
}

mkdirSync(outputDir, { recursive: true });
cpSync(gameDir, join(outputDir, "game"), { recursive: true });
cpSync(screenshotsDir, join(outputDir, "screenshots"), { recursive: true });

const screenshots: string[] = readdirSync(screenshotsDir)
  .filter((name: string) => name.toLowerCase().endsWith(".png"))
  .sort()
  .map((name: string) => `screenshots/${name}`);

const dossier = buildDossier({
  title: "Ember Isles Tactics",
  tagline:
    "Lead four heroes across an 8x8 island grid and survive two waves of the Ember Horde.",
  genre: "Turn-based tactics",
  description:
    "A complete, original turn-based tactics game in a single offline HTML file. " +
    "Command a Knight, Archer, Mage, and Healer against Brutes, Skirmishers, " +
    "Spitters, a Shaman, and the Warlord across two waves. Terrain matters: " +
    "forests grant cover, hills boost damage, and water and walls shape every " +
    "approach. Enemy AI evaluates reachable tiles, prefers kills, and uses cover.",
  howToPlay: [
    "Click Start Battle, then click one of your blue heroes.",
    "Blue tiles show legal movement (BFS pathfinding); click one to move, or click the hero again to stay put.",
    "Red tiles mark enemies in attack range — click one to attack. The Healer sees green tiles for allies she can mend for 10 HP.",
    "Press Wait to end a hero's activation, or Cancel before moving to choose another hero.",
    "Press End Turn and the horde's AI advances and strikes back.",
    "Clear Wave 1 (heroes recover 6 HP), then defeat Wave 2 and the Warlord to win. Lose all four heroes and you lose.",
  ],
  controls: "Mouse or touch: click/tap heroes, tiles, and buttons. No keyboard required.",
  features: [
    "Two waves with escalating enemy composition and a Warlord boss",
    "Four distinct hero classes: melee Knight, range-2-3 Archer, splash-damage Mage, healing Healer",
    "Terrain system: forest cover (-2 damage taken), hill bonus (+2 damage dealt), impassable water and walls",
    "Enemy AI that scores reachable tiles, prefers lethal attacks, and values cover",
    "15% critical hits for 1.5x damage, floating damage numbers, HP bars, animated movement",
    "Live battle log, unit stat cards, score system, victory/defeat screens, restart",
    "Synthesized WebAudio sound effects with mute toggle; zero audio files",
    "Fully offline single file: no network, no CDN, no external assets; responsive for desktop and mobile",
  ],
  entry: "game/index.html",
  screenshots,
  root,
  gameDir,
  screenshotsDir,
  outputDir,
});

// buildDossier may return the dossier object/string, or write the file
// itself. Handle each case so /output/dossier.json always exists.
const dossierPath: string = join(outputDir, "dossier.json");
if (typeof dossier === "string") {
  writeFileSync(dossierPath, dossier.endsWith("\n") ? dossier : dossier + "\n");
} else if (dossier !== undefined && dossier !== null) {
  writeFileSync(dossierPath, JSON.stringify(dossier, null, 2) + "\n");
} else if (!existsSync(dossierPath)) {
  throw new Error(
    "buildDossier returned nothing and did not write dossier.json; " +
      "check its signature in vendor/makefun-game.ts",
  );
}

console.log(`Copied game/ and screenshots/ to ${outputDir}`);
console.log(`Wrote ${dossierPath}`);
