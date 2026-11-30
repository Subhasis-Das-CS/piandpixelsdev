import React from 'react';

/* ============================================================================
   1. MOCK PAPER 1 — Q11(b) BINARY TREE (ROOT P)
   ============================================================================ */
export const Mock1BinaryTreeSvg = () => {
  const nodes = [
    { id: 'P', x: 260, y: 46, type: 'root' },
    { id: 'Q', x: 150, y: 112, type: 'internal' },
    { id: 'R', x: 370, y: 112, type: 'internal' },
    { id: 'S', x: 92, y: 178, type: 'leaf' },
    { id: 'T', x: 208, y: 178, type: 'internal' },
    { id: 'U', x: 318, y: 178, type: 'leaf' },
    { id: 'V', x: 422, y: 178, type: 'leaf' },
    { id: 'W', x: 162, y: 242, type: 'leaf' },
  ];
  const edges = [
    ['P', 'Q'], ['P', 'R'],
    ['Q', 'S'], ['Q', 'T'],
    ['R', 'U'], ['R', 'V'],
    ['T', 'W'],
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox="0 0 520 278"
      className="w-full max-w-lg mx-auto h-auto select-none"
      role="img"
      aria-label="Mock Paper 1 Question 11 Binary Tree with Root P"
    >
      <rect x="6" y="6" width="508" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {edges.map(([u, v]) => (
        <line
          key={`${u}-${v}`}
          x1={byId[u].x}
          y1={byId[u].y}
          x2={byId[v].x}
          y2={byId[v].y}
          stroke="#475569"
          strokeWidth="2.2"
        />
      ))}

      {nodes.map((n) => {
        const st =
          n.type === 'root'
            ? { fill: '#1e3a8a', stroke: '#1e3a8a', txt: '#ffffff' }
            : n.type === 'internal'
            ? { fill: '#dbeafe', stroke: '#1d4ed8', txt: '#1e3a8a' }
            : { fill: '#d1fae5', stroke: '#059669', txt: '#065f46' };
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="19" fill={st.fill} stroke={st.stroke} strokeWidth="2.2" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={st.txt} fontFamily="monospace">
              {n.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/* ============================================================================
   2. MOCK PAPER 2 — Q11(b) BINARY TREE (ROOT 10)
   ============================================================================ */
export const Mock2BinaryTreeSvg = () => {
  const nodes = [
    { id: '10', x: 250, y: 46, type: 'root' },
    { id: '20', x: 146, y: 112, type: 'internal' },
    { id: '30', x: 354, y: 112, type: 'internal' },
    { id: '40', x: 92, y: 178, type: 'leaf' },
    { id: '50', x: 200, y: 178, type: 'leaf' },
    { id: '60', x: 408, y: 178, type: 'internal' },
    { id: '70', x: 354, y: 242, type: 'leaf' },
  ];
  const edges = [
    ['10', '20'], ['10', '30'],
    ['20', '40'], ['20', '50'],
    ['30', '60'],
    ['60', '70'],
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox="0 0 520 278"
      className="w-full max-w-lg mx-auto h-auto select-none"
      role="img"
      aria-label="Mock Paper 2 Question 11 Binary Tree with Root 10"
    >
      <rect x="6" y="6" width="508" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {edges.map(([u, v]) => (
        <line
          key={`${u}-${v}`}
          x1={byId[u].x}
          y1={byId[u].y}
          x2={byId[v].x}
          y2={byId[v].y}
          stroke="#475569"
          strokeWidth="2.2"
        />
      ))}

      {nodes.map((n) => {
        const st =
          n.type === 'root'
            ? { fill: '#5b21b6', stroke: '#5b21b6', txt: '#ffffff' }
            : n.type === 'internal'
            ? { fill: '#ede9fe', stroke: '#7c3aed', txt: '#4c1d95' }
            : { fill: '#d1fae5', stroke: '#059669', txt: '#065f46' };
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="19" fill={st.fill} stroke={st.stroke} strokeWidth="2.2" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={st.txt} fontFamily="monospace">
              {n.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
};