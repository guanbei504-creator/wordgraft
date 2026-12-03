# Wordgraft — Grow Words, Grow a Tree

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/guanbei504-creator/wordgraft/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/guanbei504-creator/wordgraft/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game about growing words. Start with one seed word; every round you are
dealt three affix cards — prefixes like `RE-`, suffixes like `-ER`. Graft a card
onto any word on your tree: if the joined word is real, it grows a new branch
and scores; if it is not, a shear prunes a branch. Grown words can be grafted
onto again, so a tree can climb from `PLAY` to `PLAYER`, or `PLAY` to `PLAYFUL`
to `PLAYFULLY`. Ten rounds, three shears, one tall tree.

## How to play

1. **Pick an affix card** — three are dealt each round.
2. **Click a word on the tree** — the affix joins that word.
3. **Grow the tallest tree** — longer words and deeper branches score more; a
   word that grows its third branch blooms for +40. A wrong graft costs a shear.

Mouse: click a card, then click a word. Keys: `1–3` pick a card, `Tab` picks a
word, `Enter` grafts, `S` skips a hand, `Space` starts.

## Play it

Serve `game/` with any static server and open `index.html` — no build step, no
network, no install:

```sh
node serve.ts
# open http://localhost:8080
```

Deterministic screenshot states: `?shot=start&seed=1`, `?shot=play&seed=1`,
`?shot=end&seed=1`.

## Files

- `game/index.html` + `game/styles.css` — the page and its look.
- `game/src/config.js` — tuning, colours, ranks.
- `game/src/words.js` — the word data: every affix with the real words it builds.
- `game/src/tree.js` — the rules: grafting, hands, scoring, shears.
- `game/src/layout.js` — where each word sits on the tree.
- `game/src/render.js` — the screens, the tree, the cards, the feedback.
- `game/src/input.js` — keyboard and buttons.
- `game/src/shots.js` — the deterministic screenshot scenes.
- `game/src/main.js` — boot and the screen flow.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit.
