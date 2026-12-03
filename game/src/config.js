// Every tuning number, colour and rank in one place. The stage is a fixed 1280x800
// logical area; the renderer scales it to the window, so no rule below depends on the
// screen size.

export const STAGE = { width: 1280, height: 800 };

/** Rounds in one game (one season) and shears (lives) before the tree is pruned out. */
export const ROUNDS = 10;
export const SHEARS = 3;

/** Affix cards dealt each round. */
export const HAND_SIZE = 3;

/** Score: each new word pays its length times this, plus depth times DEPTH_BONUS. */
export const LENGTH_POINTS = 10;
export const DEPTH_BONUS = 15;
/** A node that grows its third branch blooms: a flat bonus. */
export const BLOOM_BONUS = 40;
/** End-of-game bonus per level of the tallest branch. */
export const HEIGHT_BONUS = 20;

/** Tree geometry, in tree-box pixels (the box is 1280x536). */
export const TREE = {
  topY: 88,
  rowHeight: 92,
  areaHeight: 500,
  sideMargin: 70,
};

/** Grower ranks by final score, shown on the end screen. Calibrated on 200
 * autopilot seasons: median 495, 75th percentile 635, 90th 935, best 1180. */
export const RANKS = [
  { min: 1000, title: 'Wordwood Elder', blurb: 'A forest in one tree. Legendary grafting.' },
  { min: 750, title: 'Master Grafter', blurb: 'Branches everywhere — the tree sings.' },
  { min: 500, title: 'Tall Timber', blurb: 'A sturdy tree with room to climb.' },
  { min: 300, title: 'Sturdy Sapling', blurb: 'Roots are in. Keep grafting.' },
  { min: 0, title: 'Fresh Sprout', blurb: 'Every forest starts with one seed.' },
];

export function rankFor(score) {
  for (const rank of RANKS) if (score >= rank.min) return rank;
  return RANKS[RANKS.length - 1];
}

export const PALETTE = {
  backdrop: '#171f1a',
  panel: '#223026',
  panelEdge: '#3a5240',
  trunk: '#8a6a44',
  branch: '#5d7a52',
  leaf: '#7fb069',
  leafDeep: '#4e7a45',
  node: '#f4e9c8',
  nodeEdge: '#c9a86a',
  text: '#f2efe4',
  muted: '#a9b8a4',
  gold: '#f2c94c',
  card: '#2b3d2f',
  cardEdge: '#6b8f5e',
  cardHot: '#f2c94c',
  good: '#8fd694',
  bad: '#e5534b',
  sky: '#1d2b22',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'wordgraft.best';
