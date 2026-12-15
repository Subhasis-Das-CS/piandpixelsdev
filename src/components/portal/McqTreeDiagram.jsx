import React from 'react';

/* ============================================================================
   1. BINARY TREE SVG RENDERER
   ============================================================================ */
const BinaryTreeSvg = ({ visual }) => {
  const { nodes = [], edges = [], width = 540 } = visual;
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const maxY = nodes.reduce((m, n) => Math.max(m, n.y), 180);
  const height = maxY + 46;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-lg mx-auto h-auto select-none"
      role="img"
      aria-label={visual.caption || 'Binary Tree Diagram'}
    >
      <rect
        x="6"
        y="6"
        width={width - 12}
        height={height - 12}
        rx="14"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />

      {edges.map(([u, v]) => {
        const from = byId[u];
        const to = byId[v];
        if (!from || !to) return null;
        return (
          <line
            key={`${u}-${v}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="#475569"
            strokeWidth="2.2"
          />
        );
      })}

      {nodes.map((n) => {
        const st =
          n.type === 'root'
            ? { fill: '#1e3a8a', stroke: '#1e3a8a', txt: '#ffffff' }
            : n.type === 'internal'
            ? { fill: '#dbeafe', stroke: '#1d4ed8', txt: '#1e3a8a' }
            : { fill: '#d1fae5', stroke: '#059669', txt: '#065f46' };

        const label = String(n.label ?? n.id);
        const fontSize = label.length >= 3 ? 11.5 : 14;

        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="19"
              fill={st.fill}
              stroke={st.stroke}
              strokeWidth="2.2"
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fontSize={fontSize}
              fontWeight="800"
              fill={st.txt}
              fontFamily="monospace"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/* ============================================================================
   2. SINGLY LINKED LIST SVG RENDERER
   ============================================================================ */
const LinkedListSvg = ({ visual }) => {
  const { nodes = [], pointers = [] } = visual;
  const nodeW = 78;
  const dataW = 48;
  const nodeH = 38;
  const gap = 36;
  const startX = 24;
  const boxY = 58;
  const totalW = startX + nodes.length * (nodeW + gap) + 74;
  const height = 116;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      className="w-full max-w-xl mx-auto h-auto select-none"
      role="img"
      aria-label={visual.caption || 'Singly Linked List Diagram'}
    >
      <defs>
        <marker
          id="mcq-ll-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
        </marker>
      </defs>

      <rect
        x="4"
        y="4"
        width={totalW - 8}
        height={height - 8}
        rx="14"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />

      {pointers.map((p, idx) => {
        const cx = startX + p.index * (nodeW + gap) + nodeW / 2;
        const color = p.color || '#1d4ed8';
        return (
          <g key={`${p.label}-${idx}`}>
            <rect x={cx - 26} y="14" width="52" height="20" rx="6" fill={color} />
            <text
              x={cx}
              y="28"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#ffffff"
              fontFamily="monospace"
            >
              {p.label}
            </text>
            <line
              x1={cx}
              y1="34"
              x2={cx}
              y2={boxY - 4}
              stroke={color}
              strokeWidth="2"
              markerEnd="url(#mcq-ll-arrow)"
            />
          </g>
        );
      })}

      {nodes.map((val, i) => {
        const x = startX + i * (nodeW + gap);
        const arrowStartX = x + dataW + (nodeW - dataW) / 2;
        const arrowEndX = x + nodeW + gap - 4;
        const midY = boxY + nodeH / 2;

        return (
          <g key={i}>
            <rect
              x={x}
              y={boxY}
              width={dataW}
              height={nodeH}
              rx="6"
              fill="#dbeafe"
              stroke="#1d4ed8"
              strokeWidth="1.8"
            />
            <rect
              x={x + dataW}
              y={boxY}
              width={nodeW - dataW}
              height={nodeH}
              rx="4"
              fill="#ffffff"
              stroke="#1d4ed8"
              strokeWidth="1.8"
            />
            <text
              x={x + dataW / 2}
              y={midY + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill="#1e3a8a"
              fontFamily="monospace"
            >
              {val}
            </text>
            <circle cx={arrowStartX} cy={midY} r="3.5" fill="#1e3a8a" />
            <line
              x1={arrowStartX + 3.5}
              y1={midY}
              x2={arrowEndX}
              y2={midY}
              stroke="#334155"
              strokeWidth="2"
              markerEnd="url(#mcq-ll-arrow)"
            />
          </g>
        );
      })}

      <g>
        <rect
          x={startX + nodes.length * (nodeW + gap)}
          y={boxY + 4}
          width="54"
          height={nodeH - 8}
          rx="7"
          fill="#fee2e2"
          stroke="#dc2626"
          strokeWidth="1.6"
        />
        <text
          x={startX + nodes.length * (nodeW + gap) + 27}
          y={boxY + nodeH / 2 + 4}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill="#991b1b"
          fontFamily="monospace"
        >
          null
        </text>
      </g>
    </svg>
  );
};

/* ============================================================================
   3. 4-VARIABLE KARNAUGH MAP (SOP / POS) SVG RENDERER
   ============================================================================ */
const KMAP_CELL_INDICES = [
  [0, 1, 3, 2],
  [4, 5, 7, 6],
  [12, 13, 15, 14],
  [8, 9, 11, 10],
];

const KMapSvg = ({ visual }) => {
  const {
    mode = 'SOP', // 'SOP' | 'POS'
    rowVars = 'AB',
    colVars = 'CD',
    cells = [], // indices containing 1 (SOP) or 0 (POS)
    groups = [], // [{ r, c, rs, cs, color, stroke }]
  } = visual;

  const isPos = mode === 'POS';
  const targetVal = isPos ? '0' : '1';
  const activeSet = new Set(cells);

  const rowLabels = isPos
    ? [`${rowVars[0]}+${rowVars[1]}`, `${rowVars[0]}+${rowVars[1]}'`, `${rowVars[0]}'+${rowVars[1]}'`, `${rowVars[0]}'+${rowVars[1]}`]
    : [`${rowVars[0]}'${rowVars[1]}'`, `${rowVars[0]}'${rowVars[1]}`, `${rowVars[0]}${rowVars[1]}`, `${rowVars[0]}${rowVars[1]}'`];

  const colLabels = isPos
    ? [`${colVars[0]}+${colVars[1]}`, `${colVars[0]}+${colVars[1]}'`, `${colVars[0]}'+${colVars[1]}'`, `${colVars[0]}'+${colVars[1]}`]
    : [`${colVars[0]}'${colVars[1]}'`, `${colVars[0]}'${colVars[1]}`, `${colVars[0]}${colVars[1]}`, `${colVars[0]}${colVars[1]}'`];

  const grayCodes = ['00', '01', '11', '10'];
  const gx = 112;
  const gy = 58;
  const cellW = 74;
  const cellH = 54;
  const width = gx + 4 * cellW + 24;
  const height = gy + 4 * cellH + 22;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-md mx-auto h-auto select-none"
      role="img"
      aria-label={visual.caption || '4-Variable Karnaugh Map'}
    >
      <rect
        x="4"
        y="4"
        width={width - 8}
        height={height - 8}
        rx="14"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />

      {/* Diagonal Variable Header */}
      <line x1="20" y1="14" x2={gx} y2={gy} stroke="#64748b" strokeWidth="1.5" />
      <text x={gx - 12} y="30" textAnchor="end" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
        {colVars}
      </text>
      <text x="26" y={gy - 8} fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
        {rowVars}
      </text>

      {/* Column Headers */}
      {colLabels.map((lbl, c) => (
        <g key={`col-${c}`}>
          <text
            x={gx + c * cellW + cellW / 2}
            y="28"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#0f172a"
            fontFamily="monospace"
          >
            {lbl}
          </text>
          <text
            x={gx + c * cellW + cellW / 2}
            y="45"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#64748b"
            fontFamily="monospace"
          >
            {grayCodes[c]}
          </text>
        </g>
      ))}

      {/* Row Headers */}
      {rowLabels.map((lbl, r) => (
        <g key={`row-${r}`}>
          <text
            x={gx - 12}
            y={gy + r * cellH + 24}
            textAnchor="end"
            fontSize="11"
            fontWeight="800"
            fill="#0f172a"
            fontFamily="monospace"
          >
            {lbl}
          </text>
          <text
            x={gx - 12}
            y={gy + r * cellH + 40}
            textAnchor="end"
            fontSize="10"
            fontWeight="700"
            fill="#64748b"
            fontFamily="monospace"
          >
            {grayCodes[r]}
          </text>
        </g>
      ))}

      {/* K-Map Grid Cells */}
      {KMAP_CELL_INDICES.map((rowArr, r) =>
        rowArr.map((idx, c) => {
          const x = gx + c * cellW;
          const y = gy + r * cellH;
          const isFilled = activeSet.has(idx);
          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width={cellW}
                height={cellH}
                fill={isFilled ? '#eff6ff' : '#ffffff'}
                stroke="#94a3b8"
                strokeWidth="1.4"
              />
              <text
                x={x + cellW - 6}
                y={y + 13}
                textAnchor="end"
                fontSize="9.5"
                fontWeight="700"
                fill="#94a3b8"
                fontFamily="monospace"
              >
                {idx}
              </text>
              {isFilled && (
                <text
                  x={x + cellW / 2}
                  y={y + cellH / 2 + 7}
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="900"
                  fill={isPos ? '#be123c' : '#1d4ed8'}
                  fontFamily="monospace"
                >
                  {targetVal}
                </text>
              )}
            </g>
          );
        })
      )}

      {/* Optional Highlighted Groups */}
      {groups.map((g, i) => (
        <rect
          key={i}
          x={gx + g.c * cellW + 5}
          y={gy + g.r * cellH + 5}
          width={g.cs * cellW - 10}
          height={g.rs * cellH - 10}
          rx="12"
          fill={g.color || 'rgba(37, 99, 235, 0.12)'}
          stroke={g.stroke || '#2563eb'}
          strokeWidth="2.4"
          strokeDasharray={g.dashed ? '6 4' : undefined}
        />
      ))}
    </svg>
  );
};

/* ============================================================================
   4. ISC LOGIC GATE CIRCUIT SVG RENDERER
   ============================================================================ */
const LogicCircuitSvg = ({ visual }) => {
  const { preset } = visual;

  // Preset 1: Two 2-input NOR gates in series (ISC Board PYQ)
  if (preset === 'nor-series') {
    return (
      <svg viewBox="0 0 540 165" className="w-full max-w-lg mx-auto h-auto select-none" role="img" aria-label="Two NOR gates connected in series">
        <rect x="6" y="6" width="528" height="153" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Inputs */}
        <text x="34" y="62" fontSize="14" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">A</text>
        <text x="34" y="110" fontSize="14" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">B</text>
        <line x1="52" y1="58" x2="122" y2="58" stroke="#334155" strokeWidth="2.2" />
        <line x1="52" y1="106" x2="122" y2="106" stroke="#334155" strokeWidth="2.2" />

        {/* Gate 1: NOR */}
        <path d="M 114 44 Q 134 82 114 120 Q 168 120 194 82 Q 168 44 114 44 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
        <circle cx="201" cy="82" r="6" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.2" />
        <text x="150" y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a" fontFamily="sans-serif">NOR</text>

        {/* Split Wire to Tied Inputs of Gate 2 */}
        <line x1="207" y1="82" x2="265" y2="82" stroke="#334155" strokeWidth="2.2" />
        <circle cx="265" cy="82" r="3.5" fill="#334155" />
        <path d="M 265 82 L 265 58 L 314 58 M 265 82 L 265 106 L 314 106" fill="none" stroke="#334155" strokeWidth="2.2" />
        <text x="236" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569" fontFamily="monospace">(1)</text>

        {/* Gate 2: NOR */}
        <path d="M 306 44 Q 326 82 306 120 Q 360 120 386 82 Q 360 44 306 44 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
        <circle cx="393" cy="82" r="6" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.2" />
        <text x="342" y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a" fontFamily="sans-serif">NOR</text>

        {/* Output */}
        <line x1="399" y1="82" x2="466" y2="82" stroke="#334155" strokeWidth="2.2" />
        <text x="478" y="87" fontSize="15" fontWeight="900" fill="#059669" fontFamily="monospace">F</text>
      </svg>
    );
  }

  // Preset 2: 3-Gate Combinational Circuit (ISC 2024 Pattern: NOR + AND -> OR)
  if (preset === 'three-gate-isc24') {
    return (
      <svg viewBox="0 0 560 220" className="w-full max-w-lg mx-auto h-auto select-none" role="img" aria-label="3-Gate Combinational Logic Circuit">
        <rect x="6" y="6" width="548" height="208" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Inputs */}
        <text x="26" y="54" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">X</text>
        <text x="26" y="92" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">Y&apos;</text>
        <text x="26" y="144" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">X</text>
        <text x="26" y="182" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">Z&apos;</text>

        <line x1="48" y1="50" x2="122" y2="50" stroke="#334155" strokeWidth="2" />
        <line x1="48" y1="88" x2="122" y2="88" stroke="#334155" strokeWidth="2" />
        <line x1="48" y1="140" x2="122" y2="140" stroke="#334155" strokeWidth="2" />
        <line x1="48" y1="178" x2="122" y2="178" stroke="#334155" strokeWidth="2" />

        {/* Gate 1: NOR */}
        <path d="M 114 36 Q 132 69 114 102 Q 164 102 188 69 Q 164 36 114 36 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        <circle cx="195" cy="69" r="5.5" fill="#ffffff" stroke="#d97706" strokeWidth="2.2" />
        <text x="148" y="73" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400e">NOR</text>

        {/* Gate 2: AND */}
        <path d="M 122 128 L 160 128 A 31 31 0 0 1 160 190 L 122 190 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
        <text x="152" y="163" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e3a8a">AND</text>

        {/* Intermediate Wires */}
        <path d="M 201 69 L 280 69 L 280 96 L 342 96" fill="none" stroke="#334155" strokeWidth="2" />
        <path d="M 191 159 L 280 159 L 280 132 L 342 132" fill="none" stroke="#334155" strokeWidth="2" />
        <text x="240" y="60" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b45309" fontFamily="monospace">(1)</text>
        <text x="240" y="150" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">(2)</text>

        {/* Gate 3: OR */}
        <path d="M 334 80 Q 352 114 334 148 Q 386 148 412 114 Q 386 80 334 80 Z" fill="#d1fae5" stroke="#059669" strokeWidth="2.2" />
        <text x="370" y="118" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">OR</text>

        {/* Final Output */}
        <line x1="412" y1="114" x2="482" y2="114" stroke="#334155" strokeWidth="2.2" />
        <text x="492" y="119" fontSize="14.5" fontWeight="900" fill="#065f46" fontFamily="monospace">F</text>
      </svg>
    );
  }

  // Preset 3: NAND-NAND Two-Level Circuit (F = AB + CD)
  return (
    <svg viewBox="0 0 560 220" className="w-full max-w-lg mx-auto h-auto select-none" role="img" aria-label="Two-level NAND-NAND logic circuit">
      <rect x="6" y="6" width="548" height="208" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      <text x="28" y="54" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">A</text>
      <text x="28" y="90" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">B</text>
      <text x="28" y="146" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">C</text>
      <text x="28" y="182" fontSize="13.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">D</text>

      <line x1="48" y1="50" x2="120" y2="50" stroke="#334155" strokeWidth="2" />
      <line x1="48" y1="86" x2="120" y2="86" stroke="#334155" strokeWidth="2" />
      <line x1="48" y1="142" x2="120" y2="142" stroke="#334155" strokeWidth="2" />
      <line x1="48" y1="178" x2="120" y2="178" stroke="#334155" strokeWidth="2" />

      {/* Gate 1: NAND */}
      <path d="M 120 38 L 158 38 A 30 30 0 0 1 158 98 L 120 98 Z" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.2" />
      <circle cx="194" cy="68" r="5.5" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.2" />
      <text x="150" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4c1d95">NAND</text>

      {/* Gate 2: NAND */}
      <path d="M 120 130 L 158 130 A 30 30 0 0 1 158 190 L 120 190 Z" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.2" />
      <circle cx="194" cy="160" r="5.5" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.2" />
      <text x="150" y="164" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4c1d95">NAND</text>

      <path d="M 200 68 L 280 68 L 280 96 L 336 96" fill="none" stroke="#334155" strokeWidth="2" />
      <path d="M 200 160 L 280 160 L 280 132 L 336 132" fill="none" stroke="#334155" strokeWidth="2" />
      <text x="242" y="59" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6d28d9" fontFamily="monospace">(1)</text>
      <text x="242" y="151" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6d28d9" fontFamily="monospace">(2)</text>

      {/* Gate 3: NAND */}
      <path d="M 336 84 L 374 84 A 30 30 0 0 1 374 144 L 336 144 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
      <circle cx="410" cy="114" r="5.5" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.2" />
      <text x="366" y="118" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e3a8a">NAND</text>

      <line x1="416" y1="114" x2="482" y2="114" stroke="#334155" strokeWidth="2.2" />
      <text x="492" y="119" fontSize="14.5" fontWeight="900" fill="#1e3a8a" fontFamily="monospace">F</text>
    </svg>
  );
};

/* ============================================================================
   MAIN WRAPPER
   ============================================================================ */
const McqTreeDiagram = ({ visual }) => {
  if (!visual) return null;

  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4 space-y-2.5">
      <div className="overflow-x-auto">
        {visual.type === 'linked-list' && <LinkedListSvg visual={visual} />}
        {visual.type === 'kmap' && <KMapSvg visual={visual} />}
        {visual.type === 'circuit' && <LogicCircuitSvg visual={visual} />}
        {(!visual.type || visual.type === 'tree') && <BinaryTreeSvg visual={visual} />}
      </div>

      {(!visual.type || visual.type === 'tree') && (
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-bold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-blue-900 inline-block" /> Root
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-blue-100 border border-blue-700 inline-block" /> Internal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-emerald-100 border border-emerald-600 inline-block" /> Leaf (External)
          </span>
        </div>
      )}

      {visual.caption && (
        <figcaption className="text-center text-xs font-semibold text-slate-500">
          {visual.caption}
        </figcaption>
      )}
    </figure>
  );
};

export default McqTreeDiagram;