import React from 'react';

const COL_GRAY = ['00', '01', '11', '10'];
const COL_DEC = [0, 1, 3, 2];

const COLOR_PALETTE = {
  blue: {
    stroke: '#1d4ed8',
    fill: '#3b82f6',
    pill: 'bg-blue-50 text-blue-900 border-blue-300',
    dot: 'bg-blue-600',
  },
  emerald: {
    stroke: '#047857',
    fill: '#10b981',
    pill: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    dot: 'bg-emerald-600',
  },
  amber: {
    stroke: '#b45309',
    fill: '#f59e0b',
    pill: 'bg-amber-50 text-amber-900 border-amber-300',
    dot: 'bg-amber-500',
  },
  purple: {
    stroke: '#6d28d9',
    fill: '#8b5cf6',
    pill: 'bg-purple-50 text-purple-900 border-purple-300',
    dot: 'bg-purple-600',
  },
  rose: {
    stroke: '#be123c',
    fill: '#f43f5e',
    pill: 'bg-rose-50 text-rose-900 border-rose-300',
    dot: 'bg-rose-600',
  },
  cyan: {
    stroke: '#0e7490',
    fill: '#06b6d4',
    pill: 'bg-cyan-50 text-cyan-900 border-cyan-300',
    dot: 'bg-cyan-600',
  },
};

const formatLiteralLabel = (varNames, bits, mode) => {
  const parts = varNames.map((v, idx) => {
    const bit = bits[idx];
    if (mode === 'POS') {
      return bit === '0' ? v : `${v}'`;
    }
    return bit === '1' ? v : `${v}'`;
  });
  return mode === 'POS' ? parts.join('+') : parts.join('');
};

const buildOpenRectPaths = (x1, y1, x2, y2, rad, open = {}) => {
  const { openTop, openRight, openBottom, openLeft } = open;
  const rTL = !openTop && !openLeft ? rad : 0;
  const rTR = !openTop && !openRight ? rad : 0;
  const rBR = !openBottom && !openRight ? rad : 0;
  const rBL = !openBottom && !openLeft ? rad : 0;

  const fillD = [
    `M ${x1 + rTL} ${y1}`,
    `L ${x2 - rTR} ${y1}`,
    rTR ? `Q ${x2} ${y1} ${x2} ${y1 + rTR}` : '',
    `L ${x2} ${y2 - rBR}`,
    rBR ? `Q ${x2} ${y2} ${x2 - rBR} ${y2}` : '',
    `L ${x1 + rBL} ${y2}`,
    rBL ? `Q ${x1} ${y2} ${x1} ${y2 - rBL}` : '',
    `L ${x1} ${y1 + rTL}`,
    rTL ? `Q ${x1} ${y1} ${x1 + rTL} ${y1}` : '',
    'Z',
  ]
    .filter(Boolean)
    .join(' ');

  const strokeParts = [];
  if (!openTop) strokeParts.push(`M ${x1 + rTL} ${y1} L ${x2 - rTR} ${y1}`);
  if (rTR) strokeParts.push(`M ${x2 - rTR} ${y1} Q ${x2} ${y1} ${x2} ${y1 + rTR}`);
  if (!openRight) strokeParts.push(`M ${x2} ${y1 + rTR} L ${x2} ${y2 - rBR}`);
  if (rBR) strokeParts.push(`M ${x2} ${y2 - rBR} Q ${x2} ${y2} ${x2 - rBR} ${y2}`);
  if (!openBottom) strokeParts.push(`M ${x2 - rBR} ${y2} L ${x1 + rBL} ${y2}`);
  if (rBL) strokeParts.push(`M ${x1 + rBL} ${y2} Q ${x1} ${y2} ${x1} ${y2 - rBL}`);
  if (!openLeft) strokeParts.push(`M ${x1} ${y2 - rBL} L ${x1} ${y1 + rTL}`);
  if (rTL) strokeParts.push(`M ${x1} ${y1 + rTL} Q ${x1} ${y1} ${x1 + rTL} ${y1}`);

  return { fillD, strokeD: strokeParts.join(' ') };
};

const KMapBlock = ({ kmap }) => {
  if (!kmap) return null;

  const {
    title,
    subtitle,
    vars = ['A', 'B', 'C', 'D'],
    mode = 'SOP',
    showIndexOnly = false,
    ones = [],
    zeros = [],
    dontCares = [],
    groups = [],
    result,
  } = kmap;

  const isFourVar = vars.length === 4;
  const rowVars = isFourVar ? vars.slice(0, 2) : vars.slice(0, 1);
  const colVars = isFourVar ? vars.slice(2, 4) : vars.slice(1, 3);
  const rowGray = isFourVar ? ['00', '01', '11', '10'] : ['0', '1'];
  const rowDec = isFourVar ? [0, 1, 3, 2] : [0, 1];

  const rows = rowGray.length;
  const cols = 4;

  const cellW = 76;
  const cellH = 64;
  const padLeft = 112;
  const padTop = 78;
  const padRight = 24;
  const padBottom = 18;

  const gridW = cols * cellW;
  const gridH = rows * cellH;
  const svgW = padLeft + gridW + padRight;
  const svgH = padTop + gridH + padBottom;

  const oneSet = new Set(ones);
  const zeroSet = new Set(zeros);
  const dcSet = new Set(dontCares);

  const getCellDisplay = (index) => {
    if (showIndexOnly) {
      return {
        text: `${mode === 'POS' ? 'M' : 'm'}${index}`,
        highlight: false,
        isDc: false,
      };
    }
    if (dcSet.has(index)) return { text: 'X', highlight: false, isDc: true };
    if (mode === 'POS') {
      const isZero = zeroSet.has(index);
      return { text: isZero ? '0' : '1', highlight: isZero, isDc: false };
    }
    const isOne = oneSet.has(index);
    return { text: isOne ? '1' : '0', highlight: isOne, isDc: false };
  };

  return (
    <figure className="my-5 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {/* Header Bar */}
      {(title || subtitle) && (
        <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            {title && <h4 className="text-sm font-bold text-blue-950">{title}</h4>}
            {subtitle && <p className="text-xs text-gray-600 mt-0.5">{subtitle}</p>}
          </div>
          <span
            className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
              mode === 'POS'
                ? 'bg-purple-50 text-purple-800 border-purple-200'
                : 'bg-blue-100 text-blue-800 border-blue-200'
            }`}
          >
            {isFourVar ? '4-Var' : '3-Var'} {mode} K-Map
          </span>
        </div>
      )}

      {/* SVG Grid */}
      <div className="p-4 sm:p-5 overflow-x-auto flex justify-center bg-white">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full max-w-[460px] h-auto select-none"
          role="img"
          aria-label={title || 'Karnaugh Map Diagram'}
        >
          {/* Diagonal Corner Header Divider */}
          <line
            x1={padLeft - 72}
            y1={padTop - 52}
            x2={padLeft}
            y2={padTop}
            stroke="#94a3b8"
            strokeWidth="1.4"
          />
          <text
            x={padLeft - 24}
            y={padTop - 32}
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill="#1e3a8a"
          >
            {colVars.join('')}
          </text>
          <text
            x={padLeft - 52}
            y={padTop - 10}
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill="#1e3a8a"
          >
            {rowVars.join('')}
          </text>

          {/* Column Headers (Gray Code + Literal) */}
          {COL_GRAY.map((bits, c) => {
            const cx = padLeft + c * cellW + cellW / 2;
            const lit = formatLiteralLabel(colVars, bits, mode);
            return (
              <g key={`col-hdr-${c}`}>
                <text
                  x={cx}
                  y={padTop - 34}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {lit}
                </text>
                <text
                  x={cx}
                  y={padTop - 15}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#64748b"
                  fontFamily="monospace"
                >
                  {bits}
                </text>
              </g>
            );
          })}

          {/* Row Headers (Gray Code + Literal) */}
          {rowGray.map((bits, r) => {
            const cy = padTop + r * cellH + cellH / 2;
            const lit = formatLiteralLabel(rowVars, bits, mode);
            return (
              <g key={`row-hdr-${r}`}>
                <text
                  x={padLeft - 14}
                  y={cy - 3}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {lit}
                </text>
                <text
                  x={padLeft - 14}
                  y={cy + 13}
                  textAnchor="end"
                  fontSize="11"
                  fontWeight="600"
                  fill="#64748b"
                  fontFamily="monospace"
                >
                  {bits}
                </text>
              </g>
            );
          })}

          {/* Cell Grid Background + Values */}
          {rowDec.map((rVal, r) =>
            COL_DEC.map((cVal, c) => {
              const index = (rVal << 2) | cVal;
              const x = padLeft + c * cellW;
              const y = padTop + r * cellH;
              const cell = getCellDisplay(index);

              return (
                <g key={`cell-${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={cellW}
                    height={cellH}
                    fill={
                      showIndexOnly
                        ? '#f8fafc'
                        : cell.isDc
                        ? '#fffbeb'
                        : cell.highlight
                        ? '#f0f9ff'
                        : '#ffffff'
                    }
                    stroke="#cbd5e1"
                    strokeWidth="1.2"
                  />

                  {/* Corner Index Tag (when showing 0/1/X values) */}
                  {!showIndexOnly && (
                    <text
                      x={x + 6}
                      y={y + 13}
                      fontSize="9.5"
                      fontWeight="600"
                      fill="#94a3b8"
                      fontFamily="monospace"
                    >
                      {index}
                    </text>
                  )}

                  {/* Center Value */}
                  <text
                    x={x + cellW / 2}
                    y={y + cellH / 2 + 6}
                    textAnchor="middle"
                    fontSize={showIndexOnly ? '15' : '20'}
                    fontWeight={cell.highlight || showIndexOnly || cell.isDc ? '800' : '500'}
                    fill={
                      showIndexOnly
                        ? '#1e3a8a'
                        : cell.isDc
                        ? '#b45309'
                        : cell.highlight
                        ? '#0f172a'
                        : '#cbd5e1'
                    }
                  >
                    {cell.text}
                  </text>
                </g>
              );
            })
          )}

          {/* Crisp Outer Grid Border */}
          <rect
            x={padLeft}
            y={padTop}
            width={gridW}
            height={gridH}
            fill="none"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Grouping Overlays (Supports Closed & Wrap-Around Open Arcs) */}
          {groups.map((grp, gIdx) => {
            const palette = COLOR_PALETTE[grp.color] || COLOR_PALETTE.blue;
            const inset = 6 + (gIdx % 4) * 3.5;

            return (
              <g key={`grp-${gIdx}`}>
                {grp.rects.map((rc, rIdx) => {
                  const x1 = padLeft + rc.c1 * cellW + (rc.openLeft ? -2 : inset);
                  const x2 = padLeft + (rc.c2 + 1) * cellW - (rc.openRight ? -2 : inset);
                  const y1 = padTop + rc.r1 * cellH + (rc.openTop ? -2 : inset);
                  const y2 = padTop + (rc.r2 + 1) * cellH - (rc.openBottom ? -2 : inset);

                  const { fillD, strokeD } = buildOpenRectPaths(x1, y1, x2, y2, 11, rc);

                  return (
                    <g key={`grp-rect-${gIdx}-${rIdx}`}>
                      <path
                        d={fillD}
                        fill={palette.fill}
                        fillOpacity={grp.dashed ? '0.09' : '0.14'}
                      />
                      <path
                        d={strokeD}
                        fill="none"
                        stroke={palette.stroke}
                        strokeWidth={grp.dashed ? '2.2' : '2.6'}
                        strokeLinecap="round"
                        strokeDasharray={grp.dashed ? '6 4' : undefined}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Color-Coded Group Legend & Minimal Answer Bar */}
      {(groups.length > 0 || result) && (
        <div className="px-4 py-3.5 bg-gray-50 border-t border-gray-200 space-y-2.5">
          {groups.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {groups.map((grp, idx) => {
                const palette = COLOR_PALETTE[grp.color] || COLOR_PALETTE.blue;
                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg border ${palette.pill} ${
                      grp.dashed ? 'border-dashed' : ''
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${palette.dot}`} />
                    <span>{grp.label}</span>
                  </span>
                );
              })}
            </div>
          )}

          {result && (
            <div className="pt-1 text-xs sm:text-sm font-bold text-blue-950 flex flex-wrap items-center gap-2">
              <span className="text-gray-500 font-semibold uppercase tracking-wide text-[11px]">
                Minimized Result:
              </span>
              <code className="px-2.5 py-1 rounded-md bg-blue-900 text-white font-mono text-xs sm:text-sm">
                {result}
              </code>
            </div>
          )}
        </div>
      )}
    </figure>
  );
};

export default KMapBlock;