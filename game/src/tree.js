// The game's rules and state, with no drawing and no browser in it: the word tree,
// the hand of affix cards, grafting, scoring, shears and the end of a season.
// A graft is legal only when the joined word is in the word set (see words.js).
import {
  BLOOM_BONUS, DEPTH_BONUS, HAND_SIZE, HEIGHT_BONUS, LENGTH_POINTS, ROUNDS, SHEARS,
} from './config.js';
import { AFFIXES, SEEDS, buildWordSet, joinAffix } from './words.js';
import { pick, shuffled } from './random.js';

export const WORDS = buildWordSet();

export const EVENT_GRAFT = 1;
export const EVENT_PRUNE = 2;
export const EVENT_OVER = 4;
export const EVENT_BLOOM = 8;

let nextNodeId = 1;

function makeNode(word, depth, parent) {
  return { id: nextNodeId, word, depth, parent, children: [], x: 0, y: 0 };
}

export function createTree(random, seedWord) {
  nextNodeId = 1;
  const rootWord = seedWord ?? pick(random, SEEDS);
  const root = makeNode(rootWord, 0, null);
  const state = {
    root,
    nodes: [root],
    round: 1,
    score: 0,
    shears: SHEARS,
    hand: [],
    grafts: 0,
    prunes: 0,
    attempts: 0,
    bestGraft: null,
    bestPoints: 0,
    heightBonus: 0,
    over: false,
    lastResult: null,
  };

  /** Every (affix, node) pair in the hand that would grow a real word right now. */
  function validGrafts() {
    const found = [];
    for (const affix of state.hand) {
      for (const node of state.nodes) {
        const made = joinAffix(affix, node.word);
        if (WORDS.has(made) && !node.children.some((child) => child.word === made)) {
          found.push({ affix, node, made });
        }
      }
    }
    return found;
  }

  /** Deal a fresh hand: 3 affixes, with at least one that can graft onto the tree. */
  function dealHand() {
    const deck = shuffled(random, AFFIXES);
    state.hand = deck.slice(0, HAND_SIZE);
    if (validGrafts().length === 0) {
      // Swap one card for an affix that grows a word not already on this tree.
      const workable = [];
      for (const node of state.nodes) {
        for (const affix of AFFIXES) {
          const made = joinAffix(affix, node.word);
          if (WORDS.has(made) && !node.children.some((child) => child.word === made)) {
            workable.push(affix);
          }
        }
      }
      if (workable.length > 0) state.hand[0] = pick(random, workable);
      // If nothing can graft anywhere, the hand stands as dealt and the player skips.
    }
  }

  function tallestDepth() {
    let depth = 0;
    for (const node of state.nodes) depth = Math.max(depth, node.depth);
    return depth;
  }

  /**
   * Graft `affix` onto `node`. A real word grows a new branch and scores; anything
   * else is pruned: one shear is spent and the round still advances. Returns an
   * event bitmask and records the outcome in `lastResult` for the screen to show.
   */
  function graft(affix, node) {
    if (state.over) return 0;
    state.attempts += 1;
    const made = joinAffix(affix, node.word);
    const already = node.children.some((child) => child.word === made);
    let events = 0;
    if (WORDS.has(made) && !already) {
      const child = makeNode(made, node.depth + 1, node);
      node.children.push(child);
      state.nodes.push(child);
      const points = made.length * LENGTH_POINTS + child.depth * DEPTH_BONUS;
      state.score += points;
      state.grafts += 1;
      if (points > state.bestPoints) {
        state.bestPoints = points;
        state.bestGraft = `${node.word} + ${affix.affix} = ${made}`;
      }
      state.lastResult = { ok: true, text: `${node.word} + ${affix.affix} = ${made}`, points, made };
      events |= EVENT_GRAFT;
      if (node.children.length === 3) {
        state.score += BLOOM_BONUS;
        state.lastResult.bloom = true;
        events |= EVENT_BLOOM;
      }
    } else {
      state.shears -= 1;
      state.prunes += 1;
      state.lastResult = {
        ok: false,
        text: already
          ? `${made} already grows here`
          : `${node.word} + ${affix.affix} = ${made} — not a word`,
        points: 0,
        made,
      };
      events |= EVENT_PRUNE;
      if (state.shears <= 0) {
        finish();
        events |= EVENT_OVER;
        return events;
      }
    }
    advanceRound();
    return events;
  }

  /** Skip this hand: no graft, no shear, the round still advances. */
  function skipHand() {
    if (state.over) return;
    state.lastResult = { ok: null, text: 'Hand skipped — a fresh hand is dealt.', points: 0 };
    advanceRound();
  }

  function advanceRound() {
    state.round += 1;
    if (state.round > ROUNDS) finish();
    else dealHand();
  }

  function finish() {
    if (state.over) return;
    state.over = true;
    state.heightBonus = tallestDepth() * HEIGHT_BONUS;
    state.score += state.heightBonus;
  }

  function reset(seedWord) {
    nextNodeId = 1;
    const word = seedWord ?? pick(random, SEEDS);
    const fresh = makeNode(word, 0, null);
    state.root = fresh;
    state.nodes = [fresh];
    state.round = 1;
    state.score = 0;
    state.shears = SHEARS;
    state.hand = [];
    state.grafts = 0;
    state.prunes = 0;
    state.attempts = 0;
    state.bestGraft = null;
    state.bestPoints = 0;
    state.heightBonus = 0;
    state.over = false;
    state.lastResult = null;
    dealHand();
  }

  dealHand();
  return { state, graft, skipHand, reset, validGrafts, tallestDepth, dealHand };
}
