# Emberfall Duels

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/zhangshao2026/emberfall-duels/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/zhangshao2026/emberfall-duels/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original one-file card battler. You are the Ember Knight; across the table sits the
Ashen Queen. Energy crystals refill and grow each turn — spend them on creatures and
spells, command your warband, respect her Guards, and reduce her from 30 life to zero
before she returns the favour.

## How to play

- Click a card in your hand (or press 1–8) to play it. Creatures wake next turn unless
  they have **Charge**.
- Click a glowing creature, then click an enemy creature or the Queen to attack.
  **Guard** creatures must be struck first.
- **Lifesteal** heals your hero for the damage dealt. Spells burn, mend, rally, or
  scorch the whole enemy field.
- Press E or END TURN when done. The Queen plays greedily and takes favourable trades.

## Run it

Open `game/index.html` in a desktop browser — no build step, no network. Or serve it:

```sh
npx serve game   # or any static server
```

Hand-in (copies `game/` + `screenshots/` to the output dir and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Design notes

- 14 original cards across four rarities, three keywords, four spells; 24-card decks,
  fatigue on an empty deck, hand and board limits.
- Deterministic seeded RNG (`?seed=`), plus staged screenshot states
  (`?shot=title|play|win|lose`) for reproducible captures.
- All art is CSS gradients and Unicode glyphs — zero external assets, works fully
  offline. Tiny WebAudio blips, mutable.
- The AI scores plays greedily (most expensive first), respects Guard, holds healing
  and board-clears until they matter, and takes trades that kill and survive.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
