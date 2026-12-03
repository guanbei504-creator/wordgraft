// Where each word sits on the screen: a tidy tree layout. Leaves take slots across
// the stage in order; a parent sits over the middle of its children, so branches never
// cross and the tree stays readable as it grows.
import { STAGE, TREE } from './config.js';

/** A chip's width, estimated from its word: bold 21px caps run about 14px a
 * letter, plus padding and border. */
export function chipWidthFor(word) {
  return word.length * 14 + 52;
}

/** Assign x/y (tree-box pixels) to every node of `root`, in place. The row height
 * shrinks as the tree gets taller, so even a deep tree stays inside the box.
 * Leaves are spaced by their chips' real widths (long words take more room), so
 * neighbours never overlap. */
export function layoutTree(root) {
  const leaves = [];
  let maxDepth = 0;
  (function collect(node) {
    maxDepth = Math.max(maxDepth, node.depth);
    if (node.children.length === 0) leaves.push(node);
    else for (const child of node.children) collect(child);
  })(root);

  const totalWidth = leaves.reduce((sum, leaf) => sum + chipWidthFor(leaf.word), 0)
    + (leaves.length - 1) * 20;
  let cursor = (STAGE.width - Math.min(totalWidth, STAGE.width - TREE.sideMargin * 2)) / 2;
  for (const leaf of leaves) {
    leaf.x = cursor + chipWidthFor(leaf.word) / 2;
    cursor += chipWidthFor(leaf.word) + 20;
  }

  (function place(node) {
    if (node.children.length === 0) return;
    for (const child of node.children) place(child);
    const first = node.children[0];
    const last = node.children[node.children.length - 1];
    node.x = (first.x + last.x) / 2;
  })(root);

  const rowHeight = maxDepth === 0
    ? TREE.rowHeight
    : Math.min(TREE.rowHeight, (TREE.areaHeight - TREE.topY) / maxDepth);
  (function depth(node, d) {
    node.y = TREE.topY + d * rowHeight;
    for (const child of node.children) depth(child, d + 1);
  })(root, 0);
}
