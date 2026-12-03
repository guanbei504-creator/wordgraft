// Drawing only: the tree's state and the current screen in, pixels out. The game is
// DOM, not canvas, so every word stays crisp text: an SVG under the nodes draws the
// branches, the nodes are buttons, and the cards are buttons. The stage is a fixed
// 1280x800 area scaled to the window, so the layout is the same on any screen.
import { ROUNDS, SHEARS } from './config.js';
import { rankFor } from './config.js';
import { exampleFor } from './words.js';
import { layoutTree, chipWidthFor } from './layout.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** Build the renderer around the page's elements. `onAction` receives UI intents. */
export function createRenderer(onAction) {
  const stage = document.getElementById('stage');
  const titleScreen = document.getElementById('screen-title');
  const playScreen = document.getElementById('screen-play');
  const overScreen = document.getElementById('screen-over');
  const treeBox = document.getElementById('tree');
  const branches = document.getElementById('branches');
  const treeOverBox = document.getElementById('tree-over');
  const branchesOver = document.getElementById('branches-over');
  const hudScore = document.getElementById('hud-score');
  const hudRound = document.getElementById('hud-round');
  const hudShears = document.getElementById('hud-shears');
  const hudBest = document.getElementById('hud-best');
  const feedback = document.getElementById('feedback');
  const preview = document.getElementById('preview');
  const cardsBox = document.getElementById('cards');
  const status = document.getElementById('status');

  let selectedCard = -1;
  let selectedNode = null;

  function fitStage() {
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function showOnly(screen) {
    titleScreen.hidden = screen !== SCREEN_TITLE;
    playScreen.hidden = screen !== SCREEN_PLAY;
    overScreen.hidden = screen !== SCREEN_OVER;
  }

  function announce(message) {
    status.textContent = message;
  }

  function shearMarks(left) {
    let marks = '';
    for (let i = 0; i < SHEARS; i += 1) marks += i < left ? '✂' : '·';
    return marks;
  }

  /** Draw the tree into `box` (branch curves in `svg`, word chips as buttons over them). */
  function drawTree(state, clickable, box, svg) {
    layoutTree(state.root);
    // A very wide tree is scaled down as a whole, so it never clips at the edges.
    let minX = Infinity;
    let maxX = -Infinity;
    for (const node of state.nodes) {
      minX = Math.min(minX, node.x - chipWidthFor(node.word) / 2);
      maxX = Math.max(maxX, node.x + chipWidthFor(node.word) / 2);
    }
    const span = maxX - minX;
    const scale = span > 1140 ? 1140 / span : 1;
    box.style.transform = scale === 1 ? '' : `scale(${scale})`;
    box.style.transformOrigin = 'center top';
    svg.innerHTML = '';
    box.querySelectorAll('.node').forEach((el) => el.remove());
    const svgNS = 'http://www.w3.org/2000/svg';
    const lines = [];
    (function walk(node) {
      for (const child of node.children) {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', `M ${node.x} ${node.y + 22} C ${node.x} ${node.y + 52}, ${child.x} ${child.y - 52}, ${child.x} ${child.y - 24}`);
        path.setAttribute('class', 'branch');
        svg.appendChild(path);
        lines.push(path);
        walk(child);
      }
    })(state.root);
    for (const node of state.nodes) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'node' + (node.depth === 0 ? ' root' : '') + (selectedNode === node.id ? ' selected' : '');
      chip.style.left = `${node.x}px`;
      chip.style.top = `${node.y}px`;
      chip.textContent = node.word;
      chip.dataset.nodeId = String(node.id);
      chip.setAttribute('aria-label', `Word ${node.word}, level ${node.depth}`);
      if (!clickable) chip.disabled = true;
      chip.addEventListener('click', () => onAction({ kind: 'node', node }));
      chip.addEventListener('mouseenter', () => onAction({ kind: 'hover', node }));
      chip.addEventListener('mouseleave', () => onAction({ kind: 'hover', node: null }));
      box.appendChild(chip);
    }
  }

  function drawCards(state) {
    cardsBox.innerHTML = '';
    state.hand.forEach((affix, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card' + (selectedCard === index ? ' selected' : '');
      card.innerHTML = `<span class="card-affix">${affix.affix}</span>`
        + `<span class="card-side">${affix.side === 'pre' ? 'prefix · goes in front' : 'suffix · goes behind'}</span>`
        + `<span class="card-example">${exampleFor(affix)}</span>`
        + `<span class="card-key">${index + 1}</span>`;
      card.setAttribute('aria-label', `Card ${index + 1}: ${affix.affix}, ${exampleFor(affix)}`);
      card.addEventListener('click', () => onAction({ kind: 'card', index }));
      cardsBox.appendChild(card);
    });
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.className = 'skip';
    skip.textContent = 'Skip hand ⟳';
    skip.setAttribute('aria-label', 'Skip this hand');
    skip.addEventListener('click', () => onAction({ kind: 'skip' }));
    cardsBox.appendChild(skip);
  }

  function drawHud(state, best) {
    hudScore.textContent = `Score ${state.score}`;
    hudRound.textContent = state.over ? 'Season done' : `Round ${Math.min(state.round, ROUNDS)} / ${ROUNDS}`;
    hudShears.textContent = `Shears ${shearMarks(state.shears)}`;
    hudBest.textContent = `Best ${best}`;
  }

  function drawFeedback(state) {
    const result = state.lastResult;
    if (!result) {
      feedback.className = 'feedback idle';
      feedback.textContent = 'Pick a card below, then click a word on the tree to graft it on.';
      return;
    }
    if (result.ok === true) {
      feedback.className = 'feedback good';
      feedback.textContent = `✓ ${result.text}  ·  +${result.points} points${result.bloom ? '  ·  FULL BLOOM +40!' : ''}`;
    } else if (result.ok === false) {
      feedback.className = 'feedback bad';
      feedback.textContent = `✗ ${result.text} — a branch is pruned.`;
    } else {
      feedback.className = 'feedback idle';
      feedback.textContent = result.text;
    }
  }

  function drawPreview(state, hoverNode) {
    if (selectedCard < 0 || selectedCard >= state.hand.length) {
      preview.textContent = 'Choose one of the three affix cards, then a word on the tree.';
      return;
    }
    const affix = state.hand[selectedCard];
    const base = hoverNode ? hoverNode.word : '…';
    const made = affix.side === 'pre'
      ? affix.affix.slice(0, -1) + base
      : base + affix.affix.slice(1);
    preview.textContent = hoverNode
      ? `${affix.affix} + ${base} = ${made} — click the word to graft`
      : `${affix.affix} selected — now click a word on the tree.`;
  }

  function drawTitle(best) {
    showOnly(SCREEN_TITLE);
    document.getElementById('title-best').textContent = best > 0 ? `Best score: ${best}` : '';
    announce('Wordgraft. Grow words, grow a tree. Press Space or click Start to play.');
  }

  function drawPlay(state, best, hoverNode) {
    showOnly(SCREEN_PLAY);
    drawHud(state, best);
    drawTree(state, true, treeBox, branches);
    drawCards(state);
    drawFeedback(state);
    drawPreview(state, hoverNode);
  }

  function drawOver(state, best) {
    showOnly(SCREEN_OVER);
    drawTree(state, false, treeOverBox, branchesOver);
    const rank = rankFor(state.score);
    document.getElementById('over-score').textContent = String(state.score);
    document.getElementById('over-rank').textContent = rank.title;
    document.getElementById('over-blurb').textContent = rank.blurb;
    document.getElementById('over-best').textContent = `Best ${best}`;
    document.getElementById('stat-words').textContent = String(state.grafts);
    document.getElementById('stat-best-graft').textContent = state.bestGraft ?? '—';
    const accuracy = state.attempts === 0 ? 100 : Math.round((state.grafts / state.attempts) * 100);
    document.getElementById('stat-accuracy').textContent = `${accuracy}% (${state.grafts}/${state.attempts})`;
    document.getElementById('stat-height').textContent = `+${state.heightBonus} pts`;
    announce(`Season complete. Score ${state.score}. Rank ${rank.title}.`);
  }

  /** Paint one screen: the tree, the HUD and the panels for the screen the game is on. */
  function draw(state, screen, best, hoverNode) {
    fitStage();
    if (screen === SCREEN_TITLE) drawTitle(best);
    else if (screen === SCREEN_PLAY) drawPlay(state, best, hoverNode);
    else drawOver(state, best);
  }

  function selectCard(index) { selectedCard = index; }
  function selectNode(id) { selectedNode = id; }
  function clearSelection() { selectedCard = -1; selectedNode = null; }
  function getSelection() { return { card: selectedCard, node: selectedNode }; }

  /** Refresh only the preview line (hover): no full repaint, so the chip under the
   * cursor is never rebuilt mid-hover. */
  function setPreview(hoverNode, state) { drawPreview(state, hoverNode); }
  /** Put a plain hint in the preview line, e.g. after a word is picked with no card. */
  function setHint(text) { preview.textContent = text; }

  fitStage();
  window.addEventListener('resize', fitStage);
  return {
    draw, announce, selectCard, selectNode, clearSelection, getSelection,
    setPreview, setHint,
  };
}
