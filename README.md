# GALEDECK

[![Make the best roguelike deckbuilder game](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![Rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/rz7mong/makefun-deckbuilder-game-20261212/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![Reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/rz7mong/makefun-deckbuilder-game-20261212/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder in the sky. You are Captain Wren of the sky-ship
*The Petrel*, sailing a branching map of 15 rooms — battles, elites, camps,
shops and treasure — to face The Storm Leviathan, whose crown ends the run.

## How to play

Open `game/index.html` in a desktop browser. No build step, no network.

- Pick a glowing room on the map each floor.
- In battle you draw 5 cards and spend 3 Energy orbs per turn.
- Click a card, then click an enemy to attack. Skills and Powers play at once.
- The bubble over each enemy is its **intent**: sword = damage coming,
  shield = it will block, skull = a debuff, arrow = it grows stronger.
- Block absorbs damage; Weak cuts damage dealt; Vulnerable adds 50% taken.
- Win battles to draft 1 of 3 cards from a 24-card pool. Rest or upgrade at
  camps, buy cards/relics/potions at shops, collect passive relics, and
  drink potions from the top bar.
- Keys: `1`–`5` select a card, `Space` ends the turn, `M` map, `Esc` closes.

## Structure

- `game/js/cards.js` — starter deck, 24-card reward pool, relics, potions
- `game/js/enemies.js` — 8 storm creatures, 2 elites, the boss, intent patterns
- `game/js/map.js` — 15-floor branching room map, camp/shop/treasure rooms
- `game/js/combat.js` — energy orbs, hand, intents, block/status resolution
- `game/js/render.js` / `game/js/hud.js` — canvas art, HUD, room-progress rail
- `game/js/audio.js` — synthesized WebAudio, no audio files
- `game/js/shots.js` — deterministic `?shot=1..4` screenshot staging
- `main.ts` — copies `game/` + `screenshots/` to the output and writes the dossier
