// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh tree for a fixed number of rounds, steered by a simple
// autopilot (always graft the highest-scoring legal word it can see), so the frame
// is what a short game really looks like and the same seed always gives the same
// frame. The end scene spends one shear on purpose, so its report is honest.
import { EVENT_OVER } from './tree.js';
import { LENGTH_POINTS, DEPTH_BONUS } from './config.js';
import { SEEDS } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const PLAY_ROUNDS = 5;
const END_GREEDY_ROUNDS = 7;

/** The best legal graft in the hand right now: most points wins, depth breaks ties. */
function bestGraft(tree) {
  const options = tree.validGrafts();
  if (options.length === 0) return null;
  let best = options[0];
  let bestPoints = -1;
  for (const option of options) {
    const points = option.made.length * LENGTH_POINTS + (option.node.depth + 1) * DEPTH_BONUS;
    if (points > bestPoints) {
      bestPoints = points;
      best = option;
    }
  }
  return best;
}

/** One (affix, node) pair that does NOT grow a real word — the end scene's spent shear. */
function wrongGraft(tree) {
  const legal = new Set(tree.validGrafts().map((g) => `${g.affix.affix}|${g.node.id}`));
  for (const affix of tree.state.hand) {
    for (const node of tree.state.nodes) {
      if (!legal.has(`${affix.affix}|${node.id}`)) return { affix, node };
    }
  }
  return null;
}

/**
 * Set `tree` to the named scene (start, play or end; any other name is start) and
 * return the screen to draw, the best score to show, and what the play scene
 * should have selected so its preview reads like a player mid-thought.
 * The seed word comes from the seed number, so the same seed always shows the
 * same tree — seed 1 grows CARE, a tree with long graft chains.
 */
export function stageShot(name, tree, seed) {
  tree.reset(SEEDS[((seed % SEEDS.length) + SEEDS.length) % SEEDS.length]);
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    while (tree.state.round <= PLAY_ROUNDS && !tree.state.over) {
      const graft = bestGraft(tree);
      if (graft) tree.graft(graft.affix, graft.node);
      else tree.skipHand(); // No card fits this tree: pass and take a fresh hand.
    }
    const next = bestGraft(tree);
    return {
      screen: SCREEN_PLAY,
      best: tree.state.score,
      selectCard: next ? tree.state.hand.indexOf(next.affix) : 0,
      hoverNode: next ? next.node : null,
    };
  }
  // End: seven greedy rounds, one spent shear, then greedy to the limit.
  let greedyRounds = 0;
  let wrongSpent = false;
  while (!tree.state.over) {
    const graft = bestGraft(tree);
    if (graft && greedyRounds < END_GREEDY_ROUNDS) {
      tree.graft(graft.affix, graft.node);
      greedyRounds += 1;
    } else if (!wrongSpent) {
      const wrong = wrongGraft(tree);
      if (wrong) {
        tree.graft(wrong.affix, wrong.node);
        wrongSpent = true;
      } else if (graft) {
        tree.graft(graft.affix, graft.node);
      } else {
        tree.skipHand();
      }
    } else if (graft) {
      const events = tree.graft(graft.affix, graft.node);
      if (events & EVENT_OVER) break;
    } else {
      tree.skipHand();
    }
  }
  return { screen: SCREEN_OVER, best: tree.state.score };
}
