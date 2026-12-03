# Wordgraft — build report

Entry for make.fun `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`
(Build a Word Game People Want to Play). First-round build, local repo only:
nothing here has been submitted or pushed; the GitHub repository, submission
and transcripts are handled upstream.

## The game

**Wordgraft — grow words, grow a tree.** Start with one seed word. Every round
you are dealt three affix cards (prefixes like `RE-`, suffixes like `-ER`,
compound tails like `-HOUSE`, plurals like `-S`). Pick a card, click any word
on the tree: if the joined word is real it grows a new branch and scores; if
it is not, a shear prunes a branch. Grown words can be grafted onto again, so
a tree climbs from `PLAY` to `PLAYER` to `PLAYERS`, or `PLAY` to `PLAYFUL` to
`PLAYFULLY`. Ten rounds, three shears, one tall tree.

### Rules

- 10 rounds per season, 3 shears (lives). A wrong graft spends one shear.
- Score per graft: word length × 10 + branch depth × 15. A word that grows
  its third branch blooms for +40. End bonus: +20 per level of the tallest
  branch. Ranks by final score (calibrated on 200 autopilot seasons, median
  495, best 1180): Fresh Sprout <300, Sturdy Sapling ≥300, Tall Timber ≥500,
  Master Grafter ≥750, Wordwood Elder ≥1000.
- Every hand is guaranteed a graftable card when one exists; when the tree is
  truly saturated the player skips the hand for a fresh deal.
- The word set is 1,266 words built from 977 hand-written affix pairs across
  115 affixes. Joining honours English spelling (silent-e drop, consonant
  doubling, y→i, `-TION` → `-ION`, plus listed irregulars like
  `PIANO + -IST = PIANIST` and `LEAF + -S = LEAVES`), so a card never promises
  a word the game then rejects. A validation script checks all 977 pairs
  against the join rules (0 mismatches) and every seed word for at least two
  first-level grafts (0 thin seeds).

### Controls

- Mouse: click an affix card, then click a word on the tree. The preview line
  shows the exact word the graft would make before you commit.
- Keys: `1–3` pick a card, `Tab` cycles the words, `Enter` grafts,
  `S` skips a hand, `Space` starts / plays again.
- Feedback is immediate and on screen: `✓ READ + MIS- = MISREAD · +85 points`
  or `✗ PLAY + UN- = UNPLAY — not a word`.

### The wordplay twist

Grafting is the twist: the tree *is* the word. Affixes are not consumed from
a rack — they attach to any word already grown, so the puzzle is choosing
*where* to graft, not just *what*. Chains (`CARE → CAREFUL → CAREFULNESS`),
compounds (`SUN + -FLOWER = SUNFLOWER`) and plurals (`PLAYER → PLAYERS`)
make the same seed word grow a different tree every game.

## Files (repo root)

| File | Bytes | What it does |
|---|---|---|
| `main.ts` | 4,032 | Hand-in program: copies `game/` + `screenshots/` to `/output`, writes `dossier.json` with the vendored library |
| `serve.ts` | 2,148 | Tiny static server for local play (`node serve.ts`) |
| `LICENSE` | 1,075 | MIT |
| `README.md` | 3,041 | Badges (3, verbatim), rules, file guide |
| `.makefun/owner.json` | 57 | `{"wallet": "DskWcvthG3B7CVkgBiY4h4wTtRJpZBPXt7SfDqk991ac"}` |
| `vendor/makefun-game.ts` | — | make.fun dossier library, copied byte-identical from the kit (sha256 `dc671875…6129`) |
| `game/index.html` | 3,796 | Page shell: title / play / end screens |
| `game/styles.css` | 6,671 | The night-garden look |
| `game/src/config.js` | 2,272 | Tuning, colours, ranks |
| `game/src/random.js` | 864 | Seeded RNG (mulberry32) |
| `game/src/words.js` | 31,214 | Word data: 115 affixes, 977 pairs, spelling rules, irregulars |
| `game/src/tree.js` | 5,231 | Rules: grafting, hands, scoring, shears |
| `game/src/layout.js` | 1,624 | Tidy-tree layout (width-aware, self-scaling) |
| `game/src/render.js` | 9,314 | Screens, tree, cards, feedback |
| `game/src/input.js` | 1,852 | Keyboard and buttons |
| `game/src/shots.js` | 3,048 | Deterministic screenshot scenes (real rules, autopilot) |
| `game/src/main.js` | 4,595 | Boot and screen flow |
| `screenshots/1-start.jpg` | 91,136 | Title + how-to-play, 1280×800 |
| `screenshots/2-play.jpg` | 68,356 | Round 6/10 in progress, 1280×800 |
| `screenshots/3-end.jpg` | 46,443 | Season complete, 1280×800 |

`game/` total: 12 files, 76,042 bytes. No symlinks, no network references
(the only `http` string in the code is the SVG namespace identifier
`http://www.w3.org/2000/svg`, a constant, not a load).

## Verification (all run locally, 2026-12-03)

### 1. Word data — `node /tmp/validate.mjs`, `node /tmp/dist.mjs`

- 115 affixes, 977 pairs, 1,266 words; `joinAffix` reproduces every pair:
  **0 mismatches**.
- Every seed word has ≥2 first-level grafts: **0 thin seeds**.
- 200-seed autopilot sweep (full seasons through `stageShot('end')`):
  min 3 graft attempts, median 5, max 10; average score 530; **0 zero-score
  seasons**; every season ends (round limit or shears out).

### 2. Real-browser playthrough — `node tools/playtest.mjs`

Headless Chromium (Playwright `chromium_headless_shell-1255`) driven over CDP,
using only the game's own UI (no test hooks):

```
PASS  title screen shows
PASS  Space starts the game
PASS  round 1 shown
PASS  season ends — after 6 rounds
PASS  final score is a positive number — score 295, rank Fresh Sprout
PASS  grafts happened — 3 grafts, 3 prunes
PASS  accuracy stat filled — 50% (3/6)
PASS  Play again starts a new season
PASS  fresh score is 0
PASS  no console errors
```

The blind-click run spent all 3 shears, so the season ended by the shear rule;
the screenshot autopilot ends by the round rule. Both end paths are covered.

### 3. Screenshots — `node tools/shoot.mjs`

Same headless Chromium over CDP: serves `repo/game`, navigates to
`?shot=start|play|end&seed=1`, waits for `window.__shotReady`, captures JPEG
(quality 82). Three real renders of this game's own code, no editing or
compositing; each viewed and checked by eye:

- `1-start.jpg` — title, rules, worked example, controls, Start button.
- `2-play.jpg` — CARE tree two levels deep (CARES / CARELESS / CAREFUL →
  CARELESSNESS / CAREFULNESS), score 575, round 6/10, feedback
  `✓ CAREFUL + -NESS = CAREFULNESS · +140 points`, preview
  `-LY + CAREFUL = CAREFULLY — click the word to graft`.
- `3-end.jpg` — season complete, score 735, rank Tall Timber, 6 words grown,
  accuracy 86% (6/7), height bonus +40, finished tree behind the panel.

All 1280×800, ≤256 KiB, first by name is the cover. No console errors during
capture.

### 4. Hand-in program — `MAKEFUN_OUTPUT_DIR=out node main.ts`

- Exits 0, writes `out/dossier.json` (353,673 bytes ≤ 1.5 MiB).
- Re-running produces a byte-identical dossier (same sha256).
- Gate caps, checked against the dossier the library wrote:
  - `game_files`: 13 entries, 76,042 bytes (max 993 / 48 MiB); `index.html`
    3,796 bytes (max 1 MiB).
  - `references`: every load is a `data:` URI or a file under `game/`; zero
    network requests.
  - `screenshots`: 3 JPEGs, 1280×800, 91/68/46 KiB (max 4 / 256 KiB /
    1280×480).
  - `dossier_matches`: dossier is exactly what `buildDossier` writes.
  - `js_parses`: all 9 game modules pass `node --check` as ES modules.
  - Dossier text 76,815 bytes (cap 160 KiB): all 11 source files included,
    nothing left out.

## Known limits

- Some seed words grow small trees (e.g. NEAR caps at 4 grafts); the skip
  mechanic covers the dead rounds, and the rank curve is calibrated on the
  measured distribution rather than assumed scores.
- The end screen's tree shows behind a panel, so only its edges are visible;
  the score, rank and stats carry that shot.
