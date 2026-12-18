# Emberfall Duels II — Ashes of the Ember Throne

![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg) ![rank](https://make.fun/badge/best-card-game-20261218-0000/zhangshao2026/emberfall-duels/rank.svg) ![reward](https://make.fun/badge/best-card-game-20261218-0000/zhangshao2026/emberfall-duels/reward.svg)

Entry for [make.fun best card game](https://make.fun/bounty/best-card-game-20261218-0000).

A one-file card battler. Open `game/index.html` in any desktop browser — fully offline, no build step, no network.

## What's new in Season II
- 24 unique cards across 4 rarities (common / rare / epic / legendary): minions, spells and relics with procedural SVG card art
- Mechanics: Rush, Taunt, Lifesteal, Freeze, Deathrattle, armor, board-wide buffs and AoE
- Boss intent system — read the Ashen Warlord's next move and plan around it
- Polished title screen, how-to-play tutorial, full card collection browser, victory/defeat screens
- Animated embers, summon/draw animations, floating damage numbers, HP bars, energy pips, score

## How to play
Spend energy (refills and grows each round, max 10) to play cards. Click a glowing minion, then a target; Taunt minions must be attacked first. Reduce the Warlord from 42 HP to 0 before he burns you down. Mouse, or keys 1–7 to play cards and Space to end turn.

## Hand-in
`node main.ts` (Node 22+, standard library only) copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` with the vendored make.fun library under the scorer's caps.

MIT licensed. All art is procedural CSS/SVG generated in-file; no external assets.
