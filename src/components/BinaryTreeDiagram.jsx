import React, { useMemo } from 'react';
import { computeBinaryTreeLayout } from '../utils/binaryTreeLayout';

const BinaryTreeDiagram = ({ diagram }) => {
  const layout = useMemo(() => computeBinaryTreeLayout(diagram), [diagram]);
  if (!layout) return null;

  const {
    width,
    height,
    radius,
    maxDepth,
    topMargin,
    rowStep,
    nodes,
    edges,
    showLevels,
    highlightRoles,
    highlightSet,
  } = layout;

  const getNodeStyle = (n) => {
    if (highlightSet.has(n.val)) {
      return { fill: '#fef3c7', stroke: '#d97706', txt: '#92400e', strokeW: 2.6 };
    }
    if (!highlightRoles) {
      // Exam-safe uniform textbook styling (never spoils root/internal/leaf questions)
      return { fill: '#ffffff', stroke: '#1e293b', txt: '#0f172a', strokeW: 2.2 };
    }
    if (n.role === 'root') {
      return { fill: '#1e3a8a', stroke: '#1e3a8a', txt: '#ffffff', strokeW: 2.2 };
    }
    if (n.role === 'internal') {
      return { fill: '#dbeafe', stroke: '#1d4ed8', txt: '#1e3a8a', strokeW: 2.2 };
    }
    return { fill: '#d1fae5', stroke: '#059669', txt: '#065f46', strokeW: 2.2 };
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-xl mx-auto h-auto select-none"
      role="img"
      aria-label={diagram.caption || 'Binary Tree Diagram'}
    >
      <rect
        x="4"
        y="4"
        width={width - 8}
        height={height - 8}
        rx="12"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.4"
      />

      {/* Optional level guide lines (useful in solutions/notes) */}
      {showLevels &&
        Array.from({ length: maxDepth + 1 }).map((_, lvl) => {
          const ly = topMargin + lvl * rowStep;
          return (
            <g key={`lvl-${lvl}`}>
              <line
                x1="64"
                y1={ly}
                x2={width - 18}
                y2={ly}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x="14"
                y={ly + 4}
                fontSize="10.5"
                fontWeight="700"
                fill="#64748b"
                fontFamily="monospace"
              >
                L{lvl}
              </text>
            </g>
          );
        })}

      {/* Edges */}
      {edges.map((e) => (
        <line
          key={e.key}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke="#334155"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      ))}

      {/* Nodes */}
      {nodes.map((n) => {
        const st = getNodeStyle(n);
        const fontSize = n.val.length >= 4 ? 10 : n.val.length === 3 ? 11.5 : 13.5;
        return (
          <g key={n.key}>
            <circle
              cx={n.x}
              cy={n.y}
              r={radius}
              fill={st.fill}
              stroke={st.stroke}
              strokeWidth={st.strokeW}
            />
            <text
              x={n.x}
              y={n.y + 4.5}
              textAnchor="middle"
              fontSize={fontSize}
              fontWeight="800"
              fill={st.txt}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {n.val}
            </text>
          </g>
        );
      })}

      {/* Optional legend when highlightRoles is enabled (e.g., inside solutions) */}
      {highlightRoles && (
        <g transform={`translate(${width / 2 - 115}, ${height - 22})`}>
          <circle cx="8" cy="0" r="5" fill="#1e3a8a" />
          <text x="18" y="3.5" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="sans-serif">
            Root
          </text>
          <circle cx="72" cy="0" r="5" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="82" y="3.5" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="sans-serif">
            Internal
          </text>
          <circle cx="152" cy="0" r="5" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
          <text x="162" y="3.5" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="sans-serif">
            Leaf (External)
          </text>
        </g>
      )}
    </svg>
  );
};

export default BinaryTreeDiagram;