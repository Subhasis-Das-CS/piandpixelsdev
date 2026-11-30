import React from 'react';

/* ============================================================================
   1. ROW-MAJOR ORDER (RMO) VS COLUMN-MAJOR ORDER (CMO) LINEAR RAM MAPPING
   ============================================================================ */
export const RmoVsCmoSvg = () => {
  const rowColors = [
    { fill: '#dbeafe', stroke: '#2563eb', text: '#1e3a8a' }, // Row 0 (Blue)
    { fill: '#d1fae5', stroke: '#059669', text: '#065f46' }, // Row 1 (Emerald)
    { fill: '#fef3c7', stroke: '#d97706', text: '#92400e' }, // Row 2 (Amber)
  ];

  // RMO sequence for 3x4 matrix (12 elements)
  const rmoCells = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      rmoCells.push({ i, j, idx: i * 4 + j });
    }
  }

  // CMO sequence for 3x4 matrix (12 elements)
  const cmoCells = [];
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 3; i++) {
      cmoCells.push({ i, j, idx: j * 3 + i });
    }
  }

  return (
    <svg
      viewBox="0 0 820 430"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Row-Major Order vs Column-Major Order Linear Memory Mapping for a 3x4 Matrix"
    >
      {/* Top Panel: Logical 3x4 Matrix */}
      <rect x="10" y="8" width="800" height="148" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="195" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        Logical 2D Matrix A[3][4] (W = 4 bytes, Base = 1000)
      </text>

      {/* Column headers */}
      {[0, 1, 2, 3].map((c) => (
        <text key={`ch-${c}`} x={100 + c * 66} y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">
          Col {c}
        </text>
      ))}

      {/* 3x4 Matrix Cells */}
      {[0, 1, 2].map((r) => (
        <g key={`row-${r}`}>
          <text x="56" y={73 + r * 29} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#475569">
            Row {r}
          </text>
          {[0, 1, 2, 3].map((c) => {
            const isTarget = r === 1 && c === 2;
            const st = rowColors[r];
            return (
              <g key={`m-${r}-${c}`}>
                <rect
                  x={68 + c * 66}
                  y={55 + r * 29}
                  width="62"
                  height="25"
                  rx="5"
                  fill={isTarget ? '#dc2626' : st.fill}
                  stroke={isTarget ? '#991b1b' : st.stroke}
                  strokeWidth={isTarget ? '2.2' : '1.3'}
                />
                <text
                  x={99 + c * 66}
                  y={71.5 + r * 29}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill={isTarget ? '#ffffff' : st.text}
                  fontFamily="monospace"
                >
                  A[{r}][{c}]
                </text>
              </g>
            );
          })}
        </g>
      ))}

      {/* Right Summary Callout beside Logical Matrix */}
      <rect x="372" y="28" width="420" height="114" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.4" />
      <text x="390" y="51" fontSize="12" fontWeight="800" fill="#0f172a">
        Target Cell: A[1][2]  (Highlighted in Red)
      </text>
      <text x="390" y="74" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
        • Row-Major (RMO): Stores Row 0 → Row 1 → Row 2 sequentially
      </text>
      <text x="402" y="92" fontSize="11" fontWeight="600" fill="#334155" fontFamily="monospace">
        6 elements before A[1][2] → 1000 + 4 × 6 = 1024
      </text>
      <text x="390" y="114" fontSize="11.5" fontWeight="700" fill="#6d28d9">
        • Column-Major (CMO): Stores Col 0 → Col 1 → Col 2 → Col 3
      </text>
      <text x="402" y="132" fontSize="11" fontWeight="600" fill="#334155" fontFamily="monospace">
        7 elements before A[1][2] → 1000 + 4 × 7 = 1028
      </text>

      {/* Middle Panel: Linear RAM — Row-Major Order */}
      <rect x="10" y="168" width="800" height="122" rx="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.6" />
      <text x="26" y="191" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        1. Row-Major Order (RMO) in Linear RAM — Skips (i × C + j) = (1 × 4 + 2) = 6 elements
      </text>

      {rmoCells.map((cell, k) => {
        const x = 26 + k * 64;
        const isTarget = cell.i === 1 && cell.j === 2;
        const st = rowColors[cell.i];
        return (
          <g key={`rmo-${k}`}>
            <rect
              x={x}
              y="206"
              width="60"
              height="38"
              rx="6"
              fill={isTarget ? '#dc2626' : st.fill}
              stroke={isTarget ? '#991b1b' : st.stroke}
              strokeWidth={isTarget ? '2.4' : '1.4'}
            />
            <text
              x={x + 30}
              y="229"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={isTarget ? '#ffffff' : st.text}
              fontFamily="monospace"
            >
              [{cell.i}][{cell.j}]
            </text>
            <text
              x={x + 30}
              y="258"
              textAnchor="middle"
              fontSize="9.8"
              fontWeight={isTarget ? '800' : '600'}
              fill={isTarget ? '#b91c1c' : '#64748b'}
              fontFamily="monospace"
            >
              {1000 + k * 4}
            </text>
          </g>
        );
      })}
      {/* Bracket under first 6 elements */}
      <path d="M 28 266 L 28 273 L 404 273 L 404 266" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
      <text x="216" y="285" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">
        1 full row (4) + 2 left elements = 6 elements skipped
      </text>

      {/* Bottom Panel: Linear RAM — Column-Major Order */}
      <rect x="10" y="302" width="800" height="122" rx="14" fill="#ffffff" stroke="#c4b5fd" strokeWidth="1.6" />
      <text x="26" y="325" fontSize="12.5" fontWeight="800" fill="#5b21b6">
        2. Column-Major Order (CMO) in Linear RAM — Skips (j × R + i) = (2 × 3 + 1) = 7 elements
      </text>

      {cmoCells.map((cell, k) => {
        const x = 26 + k * 64;
        const isTarget = cell.i === 1 && cell.j === 2;
        const st = rowColors[cell.i];
        return (
          <g key={`cmo-${k}`}>
            <rect
              x={x}
              y="340"
              width="60"
              height="38"
              rx="6"
              fill={isTarget ? '#dc2626' : st.fill}
              stroke={isTarget ? '#991b1b' : st.stroke}
              strokeWidth={isTarget ? '2.4' : '1.4'}
            />
            <text
              x={x + 30}
              y="363"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={isTarget ? '#ffffff' : st.text}
              fontFamily="monospace"
            >
              [{cell.i}][{cell.j}]
            </text>
            <text
              x={x + 30}
              y="392"
              textAnchor="middle"
              fontSize="9.8"
              fontWeight={isTarget ? '800' : '600'}
              fill={isTarget ? '#b91c1c' : '#64748b'}
              fontFamily="monospace"
            >
              {1000 + k * 4}
            </text>
          </g>
        );
      })}
      {/* Bracket under first 7 elements */}
      <path d="M 28 400 L 28 407 L 468 407 L 468 400" fill="none" stroke="#6d28d9" strokeWidth="1.6" />
      <text x="248" y="419" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6d28d9">
        2 full columns (2 × 3 = 6) + 1 upper element = 7 elements skipped
      </text>
    </svg>
  );
};

/* ============================================================================
   2. FIRST-PRINCIPLES GEOMETRIC DERIVATION OF RMO & CMO FORMULAS
   ============================================================================ */
export const AddressDerivationSvg = () => (
  <svg
    viewBox="0 0 820 290"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Geometric Proof of Row-Major and Column-Major Element Offset Formulas"
  >
    {/* Left Panel: RMO Geometric Proof */}
    <rect x="8" y="8" width="394" height="274" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="205" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Row-Major Geometric Proof: A[Lr…Ur][Lc…Uc]
    </text>

    {/* Column Span Bracket C */}
    <path d="M 96 54 L 96 46 L 356 46 L 356 54" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
    <text x="226" y="42" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1d4ed8">
      Total Columns C = Uc − Lc + 1
    </text>

    {/* Outer Matrix Frame */}
    <rect x="96" y="60" width="260" height="168" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="2" />

    {/* Shaded Complete Rows Above Row i */}
    <rect x="97" y="61" width="258" height="74" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
    <text x="226" y="94" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
      (i − Lr) Complete Rows Above
    </text>
    <text x="226" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8" fontFamily="monospace">
      = (i − Lr) × C elements
    </text>

    {/* Left Row Bracket (i - Lr) */}
    <path d="M 88 61 L 80 61 L 80 135 L 88 135" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
    <text x="44" y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
      i − Lr
    </text>

    {/* Current Row i: Shaded Left Cells + Target Cell */}
    <rect x="97" y="135" width="134" height="32" fill="#d1fae5" stroke="#059669" strokeWidth="1.4" />
    <text x="164" y="155" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      (j − Lc) cells left
    </text>

    {/* Target Cell (i, j) */}
    <rect x="231" y="135" width="46" height="32" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
    <text x="254" y="155" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      (i,j)
    </text>

    {/* Labels for Lr, i, Ur & Lc, j, Uc */}
    <text x="90" y="155" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#dc2626">i</text>
    <text x="90" y="226" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">Ur</text>
    <text x="102" y="242" fontSize="10" fontWeight="700" fill="#64748b">Lc</text>
    <text x="254" y="242" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">j</text>
    <text x="352" y="242" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">Uc</text>

    {/* Bottom Formula Pill */}
    <rect x="26" y="250" width="358" height="24" rx="6" fill="#1e3a8a" />
    <text x="205" y="266" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      RMO = Base + W × [ (i − Lr)·C + (j − Lc) ]
    </text>

    {/* Right Panel: CMO Geometric Proof */}
    <rect x="418" y="8" width="394" height="274" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="615" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#5b21b6">
      Column-Major Geometric Proof: A[Lr…Ur][Lc…Uc]
    </text>

    {/* Top Bracket (j - Lc) */}
    <path d="M 506 54 L 506 46 L 636 46 L 636 54" fill="none" stroke="#6d28d9" strokeWidth="1.6" />
    <text x="571" y="42" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6d28d9">
      (j − Lc) Complete Cols
    </text>

    {/* Left Total Rows Bracket R */}
    <path d="M 498 60 L 490 60 L 490 228 L 498 228" fill="none" stroke="#6d28d9" strokeWidth="1.6" />
    <text x="454" y="140" textAnchor="middle" fontSize="10" fontWeight="800" fill="#5b21b6">
      Rows R =
    </text>
    <text x="454" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill="#5b21b6">
      Ur−Lr+1
    </text>

    {/* Outer Matrix Frame */}
    <rect x="506" y="60" width="260" height="168" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="2" />

    {/* Shaded Complete Columns Left of Col j */}
    <rect x="507" y="61" width="129" height="166" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.4" />
    <text x="571" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4c1d95">
      (j − Lc) Cols Left
    </text>
    <text x="571" y="156" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#6d28d9" fontFamily="monospace">
      = (j − Lc) × R
    </text>

    {/* Current Col j: Shaded Upper Cells + Target Cell */}
    <rect x="636" y="61" width="46" height="74" fill="#d1fae5" stroke="#059669" strokeWidth="1.4" />
    <text x="659" y="96" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065f46">
      i − Lr
    </text>
    <text x="659" y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">
      above
    </text>

    {/* Target Cell (i, j) */}
    <rect x="636" y="135" width="46" height="32" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
    <text x="659" y="155" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      (i,j)
    </text>

    {/* Labels */}
    <text x="512" y="242" fontSize="10" fontWeight="700" fill="#64748b">Lc</text>
    <text x="659" y="242" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">j</text>
    <text x="762" y="242" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">Uc</text>

    {/* Bottom Formula Pill */}
    <rect x="436" y="250" width="358" height="24" rx="6" fill="#5b21b6" />
    <text x="615" y="266" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      CMO = Base + W × [ (i − Lr) + (j − Lc)·R ]
    </text>
  </svg>
);

/* ============================================================================
   3. JAVA 2D ARRAY & JAGGED ARRAY HEAP MEMORY ARCHITECTURE
   ============================================================================ */
export const Java2DHeapSvg = () => (
  <svg
    viewBox="0 0 780 235"
    className="w-full max-w-3xl mx-auto h-auto select-none"
    role="img"
    aria-label="How Java Stores 2D and Jagged Arrays as an Array of Row References on the Heap"
  >
    <defs>
      <marker id="heap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    <rect x="8" y="8" width="764" height="219" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="390" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Java Heap Memory: int[][] arr = &#123; &#123;1, 2, 3&#125;, &#123;4, 5&#125;, &#123;6, 7, 8, 9&#125; &#125;  (Array of Row References)
    </text>

    {/* Stack reference variable */}
    <rect x="28" y="96" width="84" height="44" rx="8" fill="#0f172a" />
    <text x="70" y="116" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff" fontFamily="monospace">arr</text>
    <text x="70" y="131" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#93c5fd">(Stack Ref)</text>
    <line x1="112" y1="118" x2="162" y2="118" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#heap-arr)" />

    {/* Outer Array of 3 Row References */}
    <text x="234" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e40af">
      arr.length = 3
    </text>
    {[0, 1, 2].map((r) => {
      const y = 62 + r * 48;
      return (
        <g key={`ref-${r}`}>
          <rect x="166" y={y} width="136" height="40" rx="7" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
          <text x="234" y={y + 24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
            arr[{r}] → ref
          </text>
          <line x1="302" y1={y + 20} x2="386" y2={y + 20} stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#heap-arr)" />
        </g>
      );
    })}

    {/* Individual 1D Row Objects on Heap (Jagged!) */}
    {[
      { y: 62, vals: [1, 2, 3], lenLabel: 'arr[0].length = 3', fill: '#ecfdf5', stroke: '#059669', txt: '#065f46' },
      { y: 110, vals: [4, 5], lenLabel: 'arr[1].length = 2', fill: '#fef3c7', stroke: '#d97706', txt: '#92400e' },
      { y: 158, vals: [6, 7, 8, 9], lenLabel: 'arr[2].length = 4', fill: '#f3e8ff', stroke: '#7c3aed', txt: '#5b21b6' },
    ].map((row, rIdx) => (
      <g key={`heap-row-${rIdx}`}>
        {row.vals.map((v, cIdx) => (
          <g key={`hc-${rIdx}-${cIdx}`}>
            <rect
              x={392 + cIdx * 52}
              y={row.y}
              width="48"
              height="40"
              rx="6"
              fill={row.fill}
              stroke={row.stroke}
              strokeWidth="1.8"
            />
            <text
              x={416 + cIdx * 52}
              y={row.y + 25}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill={row.txt}
              fontFamily="monospace"
            >
              {v}
            </text>
          </g>
        ))}
        <text
          x={404 + row.vals.length * 52}
          y={row.y + 24}
          fontSize="11"
          fontWeight="800"
          fill={row.txt}
          fontFamily="monospace"
        >
          {row.lenLabel}
        </text>
      </g>
    ))}
  </svg>
);

/* ============================================================================
   4. SQUARE MATRIX REGIONS & TRANSFORMATION VISUAL CHEAT SHEET (N x N)
   ============================================================================ */
export const MatrixRegionsSvg = () => {
  const N = 4;

  const renderGrid = (x0, y0, title, subtitle, cellStyleFn) => (
    <g>
      <rect x={x0} y={y0} width="188" height="206" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x={x0 + 94} y={y0 + 22} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
        {title}
      </text>
      <text x={x0 + 94} y={y0 + 37} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b" fontFamily="monospace">
        {subtitle}
      </text>

      {[0, 1, 2, 3].map((i) =>
        [0, 1, 2, 3].map((j) => {
          const st = cellStyleFn(i, j);
          return (
            <g key={`${title}-${i}-${j}`}>
              <rect
                x={x0 + 20 + j * 38}
                y={y0 + 48 + i * 36}
                width="34"
                height="32"
                rx="5"
                fill={st.fill}
                stroke={st.stroke}
                strokeWidth="1.4"
              />
              <text
                x={x0 + 37 + j * 38}
                y={y0 + 68 + i * 36}
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill={st.text}
                fontFamily="monospace"
              >
                {i},{j}
              </text>
            </g>
          );
        })
      )}
    </g>
  );

  return (
    <svg
      viewBox="0 0 800 226"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Square Matrix Index Conditions for Diagonals, Triangles, Boundary, and Corners"
    >
      {/* 1. Primary & Secondary Diagonals */}
      {renderGrid(8, 10, '1. Both Diagonals', 'i==j (Blue) | i+j==N-1 (Amb)', (i, j) => {
        if (i === j) return { fill: '#dbeafe', stroke: '#1d4ed8', text: '#1e3a8a' };
        if (i + j === N - 1) return { fill: '#fef3c7', stroke: '#d97706', text: '#92400e' };
        return { fill: '#f8fafc', stroke: '#cbd5e1', text: '#94a3b8' };
      })}

      {/* 2. Upper & Lower Primary Triangles */}
      {renderGrid(206, 10, '2. Upper vs Lower', 'Upper: i<j | Lower: i>j', (i, j) => {
        if (i < j) return { fill: '#d1fae5', stroke: '#059669', text: '#065f46' };
        if (i > j) return { fill: '#f3e8ff', stroke: '#7c3aed', text: '#5b21b6' };
        return { fill: '#e2e8f0', stroke: '#64748b', text: '#334155' };
      })}

      {/* 3. Boundary vs Interior */}
      {renderGrid(404, 10, '3. Boundary vs Inner', 'Outer Ring vs Inner Core', (i, j) => {
        const isBound = i === 0 || i === N - 1 || j === 0 || j === N - 1;
        if (isBound) return { fill: '#dbeafe', stroke: '#2563eb', text: '#1e3a8a' };
        return { fill: '#ffe4e6', stroke: '#e11d48', text: '#9f1239' };
      })}

      {/* 4. Corners & Rotation Indices */}
      {renderGrid(602, 10, '4. 4 Corner Elements', '(0,0),(0,N-1),(N-1,0),(N-1,N-1)', (i, j) => {
        const isCorner = (i === 0 || i === N - 1) && (j === 0 || j === N - 1);
        if (isCorner) return { fill: '#fef3c7', stroke: '#d97706', text: '#92400e' };
        return { fill: '#f8fafc', stroke: '#cbd5e1', text: '#94a3b8' };
      })}
    </svg>
  );
};