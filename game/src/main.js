// Boot and the one flow: the game moves between three screens — title, play and
// season over — and every click or key flows through handleAction, which asks the
// tree for the outcome and repaints. No animation loop: the picture only changes
// when the player does something.
//
// ?seed=N fixes the seed word and the hands. ?shot=start|play|end (with &seed=N)
// stages that scene instead of running the game, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createTree } from './tree.js';
import { createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const random = createRandom(seed);
const tree = createTree(random);
let screen = SCREEN_TITLE;
let best = readBest();
let hoverNode = null;

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function paint() {
  document.body.dataset.screen = screen;
  renderer.draw(tree.state, screen, best, hoverNode);
}

function endSeason() {
  screen = SCREEN_OVER;
  if (tree.state.score > best) {
    best = tree.state.score;
    saveBest(best);
  }
  renderer.announce(`Season complete. Score ${tree.state.score}.`);
}

function graftSelected(cardIndex, node) {
  const affix = tree.state.hand[cardIndex];
  if (!affix || !node) return;
  const events = tree.graft(affix, node);
  renderer.clearSelection();
  hoverNode = null;
  if (tree.state.over) endSeason();
  paint();
  if (events !== 0) {
    // The feedback line already carries the result; the announcement is for ears.
    renderer.announce(tree.state.lastResult ? tree.state.lastResult.text : '');
  }
}

function handleAction(action) {
  if (action.kind === 'start') {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
      tree.reset();
      renderer.clearSelection();
      hoverNode = null;
      screen = SCREEN_PLAY;
      paint();
      renderer.announce('Playing. Ten rounds, three shears.');
    }
    return;
  }
  if (screen !== SCREEN_PLAY) return;
  if (action.kind === 'card') {
    renderer.selectCard(action.index);
    paint();
  } else if (action.kind === 'node') {
    const selection = renderer.getSelection();
    if (selection.card >= 0) {
      graftSelected(selection.card, action.node);
    } else {
      renderer.selectNode(action.node.id);
      hoverNode = action.node;
      paint();
      renderer.setHint(`${action.node.word} picked — now choose an affix card to graft onto it.`);
    }
  } else if (action.kind === 'hover') {
    hoverNode = action.node;
    renderer.setPreview(hoverNode, tree.state);
  } else if (action.kind === 'cycle') {
    const nodes = tree.state.nodes;
    const current = nodes.findIndex((node) => node.id === renderer.getSelection().node);
    const next = nodes[(current + (action.back ? -1 : 1) + nodes.length) % nodes.length];
    renderer.selectNode(next.id);
    hoverNode = next;
    paint();
    renderer.setPreview(hoverNode, tree.state);
  } else if (action.kind === 'confirm') {
    const selection = renderer.getSelection();
    const node = tree.state.nodes.find((candidate) => candidate.id === selection.node);
    if (selection.card >= 0 && node) graftSelected(selection.card, node);
  } else if (action.kind === 'skip') {
    tree.skipHand();
    renderer.clearSelection();
    hoverNode = null;
    if (tree.state.over) endSeason();
    paint();
  }
}

const renderer = createRenderer(handleAction);
createInput(handleAction);

function runShot(name) {
  const scene = stageShot(name, tree, seed);
  screen = scene.screen;
  best = Math.max(best, scene.best);
  if (scene.selectCard !== undefined) renderer.selectCard(scene.selectCard);
  hoverNode = scene.hoverNode ?? null;
  let painted = 0;
  function paintShot() {
    paint();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintShot);
}

if (shot) runShot(shot);
else paint();
