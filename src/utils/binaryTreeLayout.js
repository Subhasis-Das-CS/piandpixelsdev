// Shared Binary Tree parser & collision-free layout engine
// Supports 3 JSON formats inside diagram:
//   1. Nested object:    { type: 'binary-tree', tree: { val: 'A', left: { val: 'B' }, right: { val: 'C' } } }
//   2. Level-order list: { type: 'binary-tree', nodes: ['A', 'B', 'C', 'D', null, 'E', 'F'] }
//   3. Edge list:        { type: 'binary-tree', root: 'A', edges: [['A', 'B', 'L'], ['A', 'C', 'R']] }

const isEmptyVal = (v) => v === null || v === undefined || v === '';

const normalizeTreeObject = (node) => {
  if (!node || typeof node !== 'object') return null;
  const val = node.val ?? node.value ?? node.label ?? node.id;
  if (isEmptyVal(val)) return null;
  return {
    val: String(val),
    left: normalizeTreeObject(node.left),
    right: normalizeTreeObject(node.right),
  };
};

const buildFromLevelOrder = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0 || isEmptyVal(arr[0])) return null;
  const makeNode = (idx) => {
    if (idx >= arr.length || isEmptyVal(arr[idx])) return null;
    return {
      val: String(arr[idx]),
      left: makeNode(2 * idx + 1),
      right: makeNode(2 * idx + 2),
    };
  };
  return makeNode(0);
};

const buildFromEdgeList = (rootVal, edges = []) => {
  if (isEmptyVal(rootVal)) return null;
  const map = new Map();
  const getOrCreate = (v) => {
    const key = String(v);
    if (!map.has(key)) map.set(key, { val: key, left: null, right: null });
    return map.get(key);
  };

  const root = getOrCreate(rootVal);
  edges.forEach((edge) => {
    if (!Array.isArray(edge) || edge.length < 2) return;
    const [parentVal, childVal, sideRaw] = edge;
    if (isEmptyVal(parentVal) || isEmptyVal(childVal)) return;
    const parent = getOrCreate(parentVal);
    const child = getOrCreate(childVal);
    const side = String(sideRaw || '').trim().toLowerCase();
    if (side === 'l' || side === 'left') {
      parent.left = child;
    } else if (side === 'r' || side === 'right') {
      parent.right = child;
    } else if (!parent.left) {
      parent.left = child;
    } else {
      parent.right = child;
    }
  });
  return root;
};

export const parseBinaryTreeDiagram = (diagram) => {
  if (!diagram || typeof diagram !== 'object') return null;
  if (diagram.tree) return normalizeTreeObject(diagram.tree);
  if (Array.isArray(diagram.nodes)) return buildFromLevelOrder(diagram.nodes);
  if (diagram.root !== undefined && Array.isArray(diagram.edges)) {
    return buildFromEdgeList(diagram.root, diagram.edges);
  }
  return null;
};

export const computeBinaryTreeLayout = (diagram) => {
  const root = parseBinaryTreeDiagram(diagram);
  if (!root) return null;

  const nodes = [];
  const edges = [];
  let colCounter = 0;
  let maxDepth = 0;
  let idCounter = 0;

  // In-order traversal guarantees left.x < parent.x < right.x strictly with zero overlaps
  const assign = (node, depth) => {
    if (!node) return null;
    if (depth > maxDepth) maxDepth = depth;

    const leftLayout = assign(node.left, depth + 1);
    const myCol = colCounter++;
    const rightLayout = assign(node.right, depth + 1);

    const isLeaf = !leftLayout && !rightLayout;
    const role = depth === 0 ? 'root' : isLeaf ? 'leaf' : 'internal';
    const item = {
      key: `n${idCounter++}`,
      val: node.val,
      col: myCol,
      depth,
      role,
    };
    nodes.push(item);

    if (leftLayout) edges.push({ from: item, to: leftLayout, side: 'L' });
    if (rightLayout) edges.push({ from: item, to: rightLayout, side: 'R' });

    return item;
  };

  assign(root, 0);

  const colCount = Math.max(1, colCounter);
  const showLevels = Boolean(diagram.showLevels);
  const highlightRoles = Boolean(diagram.highlightRoles);

  const radius = colCount > 13 ? 17 : 20;
  const colStep = colCount <= 7 ? 56 : colCount <= 11 ? 46 : 38;
  const rowStep = 66;
  const leftMargin = showLevels ? 74 : 38;
  const rightMargin = 38;
  const topMargin = 38;
  const bottomMargin = highlightRoles ? 58 : 36;

  const innerSpanW = (colCount - 1) * colStep;
  const width = Math.max(260, innerSpanW + leftMargin + rightMargin);
  const offsetX =
    leftMargin + Math.max(0, (width - leftMargin - rightMargin - innerSpanW) / 2);
  const height = topMargin + maxDepth * rowStep + bottomMargin;

  nodes.forEach((n) => {
    n.x = offsetX + n.col * colStep;
    n.y = topMargin + n.depth * rowStep;
  });

  // Pre-clip edges to circle boundaries so lines meet node borders cleanly
  const clippedEdges = edges.map((e) => {
    const dx = e.to.x - e.from.x;
    const dy = e.to.y - e.from.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    return {
      key: `${e.from.key}-${e.to.key}`,
      side: e.side,
      x1: e.from.x + ux * radius,
      y1: e.from.y + uy * radius,
      x2: e.to.x - ux * radius,
      y2: e.to.y - uy * radius,
    };
  });

  return {
    width,
    height,
    radius,
    maxDepth,
    topMargin,
    rowStep,
    nodes,
    edges: clippedEdges,
    showLevels,
    highlightRoles,
    highlightSet: new Set((diagram.highlightNodes || []).map(String)),
  };
};