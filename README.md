# 🔥 Ember Isles Tactics

A complete, original **turn-based tactics game** in a single offline HTML file.
Command four heroes on an 8×8 island grid, use terrain to your advantage, and
survive **two waves** of the Ember Horde — including its Warlord.

![Gameplay](screenshots/02-move-tiles.png)

## Play it

Open `game/index.html` in any desktop or mobile browser. That's it — no
install, no build step, no network requests, no external assets. Everything
(styles, logic, synthesized sound effects) lives in that one file.

## How to play

1. Click **Start Battle**, then click one of your blue heroes.
2. **Blue tiles** show where the hero can move (BFS pathfinding around water,
   walls, and other units). Click a blue tile to move there — or click the
   hero again to stay put.
3. After moving, **red tiles** mark enemies in attack range: click one to
   attack. The Healer instead sees **green tiles** for allies she can mend.
   Press **Wait** to end a hero's activation without attacking, or **Cancel**
   before moving to pick a different hero.
4. When every hero has acted (or any time you're ready), press **End Turn**.
   The horde's AI advances, picks targets, and strikes back.
5. Clear Wave 1 and your heroes recover 6 HP — then Wave 2 arrives with the
   Warlord. Defeat both waves to win; lose all four heroes and the isles fall.
   Your score rewards damage dealt, kills, healing, surviving HP, and speed.

## Your heroes

| Hero | Role |
| --- | --- |
| 🛡️ **Knight** | Sturdy frontline blade — 30 HP, heavy melee hit |
| 🏹 **Archer** | Long-range bow (range 2–3), cannot shoot adjacent foes |
| 🔮 **Mage** | Fire magic that splashes 3 damage onto foes beside the target |
| ✨ **Healer** | Mends an ally for 10 HP, or zaps a foe at range |

## The horde

👹 Brutes, 👺 fast Skirmishers, 🦎 ranged Spitters, 💀 a Shaman, and in
Wave 2 the 👿 **Warlord** himself. Enemy AI evaluates every reachable tile,
prefers kills and high damage, values forest cover, and advances on your
heroes when no target is in range.

## Terrain matters

- 🌲 **Forest** — a unit standing here takes −2 damage.
- ⛰️ **Hill** — attacking from here deals +2 damage.
- 🌊 **Water** and 🧱 **Wall** — impassable; they shape every approach.
- Attacks have a 15% chance to **crit** for 1.5× damage.

## Features

- Full game loop: title screen → two waves → victory/defeat screen with
  score, turn count, and Play Again / Restart.
- Animated movement step-by-step along the path, hit shake, floating damage
  numbers (gold for crits, green for heals), HP bars, ready-unit bobbing.
- Live battle log, unit stat cards, turn/wave/score banner, terrain legend.
- Synthesized WebAudio sound effects (select, steps, hits, crits, heals,
  deaths, win/lose jingles) with a mute toggle — zero audio files.
- Responsive layout for desktop and mobile; mouse and touch both work.
- Completely offline: no CDN, no fonts, no images, no network calls.

## Repository layout

- `game/index.html` — the entire playable game (single file).
- `screenshots/` — real renders of the game in play.
- `main.ts` — entry program (Node 22): copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` via `buildDossier` from
  `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — make.fun kit file, copied unchanged.
- `LICENSE` — MIT.

## License

MIT — see `LICENSE`.
