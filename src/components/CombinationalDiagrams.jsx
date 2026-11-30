import React from 'react';
import {
  Dot,
  NotGate,
  AndGate,
  OrGate,
  NandGate,
  NorGate,
} from './LogicGateDiagrams';

const WIRE = '#334155';
const BUS = '#64748b';

/* ============================================================================
   1. 4-TO-2 BINARY ENCODER (BLOCK DIAGRAM + 2-OR GATE CIRCUIT)
   ============================================================================ */
export const Encoder4to2Svg = () => (
  <svg
    viewBox="0 0 800 230"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="4-to-2 Binary Encoder Block Diagram and OR Gate Circuit"
  >
    {/* Left: Block Symbol */}
    <rect x="10" y="10" width="320" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="170" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      4 × 2 Encoder Block Symbol
    </text>

    <rect x="108" y="56" width="124" height="140" rx="10" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.2" />
    <text x="170" y="118" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e3a8a">4 × 2</text>
    <text x="170" y="138" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d4ed8">Encoder</text>

    {/* 4 Inputs */}
    {['D₀', 'D₁', 'D₂', 'D₃'].map((lbl, idx) => {
      const y = 78 + idx * 32;
      return (
        <g key={lbl}>
          <text x="36" y={y + 4} fontSize="12" fontWeight="800" fill="#0f172a">{lbl}</text>
          <line x1="58" y1={y} x2="108" y2={y} stroke={WIRE} strokeWidth="2" />
        </g>
      );
    })}

    {/* 2 Outputs */}
    {[
      { lbl: 'X (MSB)', y: 100 },
      { lbl: 'Y (LSB)', y: 152 },
    ].map((o) => (
      <g key={o.lbl}>
        <line x1="232" y1={o.y} x2="268" y2={o.y} stroke={WIRE} strokeWidth="2" />
        <text x="274" y={o.y + 4} fontSize="11.5" fontWeight="800" fill="#047857">{o.lbl}</text>
      </g>
    ))}

    {/* Right: Gate Circuit */}
    <rect x="348" y="10" width="442" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="569" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Internal Logic Circuit (2 OR Gates)
    </text>

    {/* Input rails */}
    {[
      { lbl: 'D₀ (unconnected)', y: 62, xEnd: 486, muted: true },
      { lbl: 'D₁', y: 102, xEnd: 560 },
      { lbl: 'D₂', y: 142, xEnd: 560 },
      { lbl: 'D₃', y: 182, xEnd: 560 },
    ].map((inp) => (
      <g key={inp.lbl}>
        <text
          x="366"
          y={inp.y + 4}
          fontSize={inp.muted ? '10.5' : '12'}
          fontWeight="800"
          fill={inp.muted ? '#94a3b8' : '#0f172a'}
        >
          {inp.lbl}
        </text>
        {!inp.muted && (
          <line x1="396" y1={inp.y} x2="548" y2={inp.y} stroke={BUS} strokeWidth="1.8" />
        )}
      </g>
    ))}

    {/* OR Gate 1: X = D2 + D3 */}
    <Dot x={460} y={142} color="#1d4ed8" />
    <path d="M 460 142 L 460 80 L 608 80" stroke="#1d4ed8" strokeWidth="2" fill="none" />
    <Dot x={492} y={182} color="#1d4ed8" />
    <path d="M 492 182 L 492 96 L 608 96" stroke="#1d4ed8" strokeWidth="2" fill="none" />
    <OrGate x={602} y={70} />
    <line x1="648" y1="88" x2="684" y2="88" stroke={WIRE} strokeWidth="2" />
    <text x="690" y="92" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      X = D₂ + D₃
    </text>

    {/* OR Gate 2: Y = D1 + D3 */}
    <Dot x={524} y={102} color="#047857" />
    <path d="M 524 102 L 524 156 L 608 156" stroke="#047857" strokeWidth="2" fill="none" />
    <Dot x={548} y={182} color="#047857" />
    <path d="M 548 182 L 548 172 L 608 172" stroke="#047857" strokeWidth="2" fill="none" />
    <OrGate x={602} y={146} fill="#ecfdf5" stroke="#047857" />
    <line x1="648" y1="164" x2="684" y2="164" stroke={WIRE} strokeWidth="2" />
    <text x="690" y="168" fontSize="12" fontWeight="800" fill="#047857" fontFamily="monospace">
      Y = D₁ + D₃
    </text>
  </svg>
);

/* ============================================================================
   2. 8-TO-3 OCTAL-TO-BINARY ENCODER (ISC 2020 Q5(a) CLASSIC!)
   ============================================================================ */
export const Encoder8to3Svg = () => {
  const inputs = ['D₀', 'D₁', 'D₂', 'D₃', 'D₄', 'D₅', 'D₆', 'D₇'];
  const yPos = (i) => 56 + i * 32;

  const gates = [
    {
      name: 'X (MSB)',
      eq: 'D₄+D₅+D₆+D₇',
      y: 72,
      taps: [4, 5, 6, 7],
      tapX: [165, 195, 225, 255],
      color: '#1d4ed8',
      fill: '#eff6ff',
    },
    {
      name: 'Y (Mid)',
      eq: 'D₂+D₃+D₆+D₇',
      y: 162,
      taps: [2, 3, 6, 7],
      tapX: [295, 325, 355, 385],
      color: '#6d28d9',
      fill: '#faf5ff',
    },
    {
      name: 'Z (LSB)',
      eq: 'D₁+D₃+D₅+D₇',
      y: 252,
      taps: [1, 3, 5, 7],
      tapX: [425, 455, 485, 515],
      color: '#047857',
      fill: '#ecfdf5',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 330"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="8-to-3 Octal to Binary Encoder Logic Circuit Diagram"
    >
      <rect x="6" y="6" width="808" height="318" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="410" y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
        8 × 3 Octal-to-Binary Encoder Circuit (3 Four-Input OR Gates)
      </text>

      {/* Horizontal Input Bus Lines D0..D7 */}
      {inputs.map((lbl, idx) => {
        const y = yPos(idx);
        const isD0 = idx === 0;
        return (
          <g key={lbl}>
            <text
              x="28"
              y={y + 4}
              fontSize="12"
              fontWeight="800"
              fill={isD0 ? '#94a3b8' : '#0f172a'}
            >
              {lbl}
            </text>
            {isD0 ? (
              <>
                <line x1="54" y1={y} x2="118" y2={y} stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="4 3" />
                <text x="124" y={y + 4} fontSize="10" fontWeight="700" fill="#94a3b8">
                  Not connected (produces 000)
                </text>
              </>
            ) : (
              <line x1="54" y1={y} x2="532" y2={y} stroke="#cbd5e1" strokeWidth="1.8" />
            )}
          </g>
        );
      })}

      {/* 3 OR Gates + Vertical Tap Wires */}
      {gates.map((g) => (
        <g key={g.name}>
          {g.taps.map((inpIdx, tIdx) => {
            const sy = yPos(inpIdx);
            const tx = g.tapX[tIdx];
            const pinY = g.y + 6 + tIdx * 8;
            return (
              <g key={`${g.name}-${inpIdx}`}>
                <Dot x={tx} y={sy} color={g.color} />
                <path
                  d={`M ${tx} ${sy} L ${tx} ${pinY} L 598 ${pinY}`}
                  stroke={g.color}
                  strokeWidth="1.7"
                  fill="none"
                />
              </g>
            );
          })}

          <OrGate x={592} y={g.y} fill={g.fill} stroke={g.color} />
          <line x1="638" y1={g.y + 18} x2="672" y2={g.y + 18} stroke={g.color} strokeWidth="2.2" />
          <text x="678" y={g.y + 14} fontSize="12" fontWeight="800" fill={g.color} fontFamily="monospace">
            {g.name}
          </text>
          <text x="678" y={g.y + 30} fontSize="10.5" fontWeight="700" fill="#475569" fontFamily="monospace">
            = {g.eq}
          </text>
        </g>
      ))}
    </svg>
  );
};

/* ============================================================================
   3. 2-TO-4 ACTIVE-HIGH BINARY DECODER (2 NOTs + 4 AND GATES)
   ============================================================================ */
export const Decoder2to4Svg = () => {
  const rails = [
    { label: 'A', x: 118, color: '#1d4ed8' },
    { label: "A'", x: 168, color: '#60a5fa' },
    { label: 'B', x: 226, color: '#047857' },
    { label: "B'", x: 276, color: '#34d399' },
  ];

  const outputs = [
    { name: 'D₀', eq: "A'·B'", y: 120, rA: 1, rB: 3 },
    { name: 'D₁', eq: "A'·B", y: 174, rA: 1, rB: 2 },
    { name: 'D₂', eq: "A·B'", y: 228, rA: 0, rB: 3 },
    { name: 'D₃', eq: 'A·B', y: 282, rA: 0, rB: 2 },
  ];

  return (
    <svg
      viewBox="0 0 640 342"
      className="w-full max-w-2xl mx-auto h-auto select-none"
      role="img"
      aria-label="2-to-4 Active-High Binary Decoder Circuit Diagram"
    >
      <rect x="6" y="6" width="628" height="330" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="320" y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
        2 × 4 Active-High Binary Decoder (2 NOT Gates + 4 AND Gates)
      </text>

      {/* Top Input Labels & Vertical Inverters */}
      <text x="118" y="52" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">A</text>
      <line x1="118" y1="58" x2="118" y2="322" stroke="#1d4ed8" strokeWidth="2" />
      <Dot x={118} y={76} color="#1d4ed8" />
      <line x1="118" y1="76" x2="132" y2="76" stroke="#1d4ed8" strokeWidth="2" />
      {/* Mini inline NOT for A' */}
      <polygon points="132,68 152,76 132,84" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.8" />
      <circle cx="156" cy="76" r="3.2" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.8" />
      <path d="M 159 76 L 168 76 L 168 322" stroke="#60a5fa" strokeWidth="2" fill="none" />
      <text x="168" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2563eb">A&apos;</text>

      <text x="226" y="52" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">B</text>
      <line x1="226" y1="58" x2="226" y2="322" stroke="#047857" strokeWidth="2" />
      <Dot x={226} y={76} color="#047857" />
      <line x1="226" y1="76" x2="240" y2="76" stroke="#047857" strokeWidth="2" />
      <polygon points="240,68 260,76 240,84" fill="#ecfdf5" stroke="#047857" strokeWidth="1.8" />
      <circle cx="264" cy="76" r="3.2" fill="#ffffff" stroke="#047857" strokeWidth="1.8" />
      <path d="M 267 76 L 276 76 L 276 322" stroke="#34d399" strokeWidth="2" fill="none" />
      <text x="276" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">B&apos;</text>

      {/* 4 AND Gates */}
      {outputs.map((out) => {
        const xA = rails[out.rA].x;
        const xB = rails[out.rB].x;
        const cA = rails[out.rA].color;
        const cB = rails[out.rB].color;
        return (
          <g key={out.name}>
            <Dot x={xA} y={out.y + 10} color={cA} />
            <line x1={xA} y1={out.y + 10} x2="380" y2={out.y + 10} stroke={cA} strokeWidth="1.8" />

            <Dot x={xB} y={out.y + 26} color={cB} />
            <line x1={xB} y1={out.y + 26} x2="380" y2={out.y + 26} stroke={cB} strokeWidth="1.8" />

            <AndGate x={380} y={out.y} />
            <line x1="422" y1={out.y + 18} x2="466" y2={out.y + 18} stroke={WIRE} strokeWidth="2" />
            <text x="474" y={out.y + 22} fontSize="12.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">
              {out.name} = {out.eq}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/* ============================================================================
   4. 3-TO-8 BINARY-TO-OCTAL DECODER (ISC 2019 Q5(a) CLASSIC!)
   ============================================================================ */
export const Decoder3to8Svg = () => {
  const rails = [
    { lbl: 'A', x: 76, color: '#1d4ed8' },
    { lbl: "A'", x: 126, color: '#60a5fa' },
    { lbl: 'B', x: 184, color: '#6d28d9' },
    { lbl: "B'", x: 234, color: '#a78bfa' },
    { lbl: 'C', x: 292, color: '#047857' },
    { lbl: "C'", x: 342, color: '#34d399' },
  ];

  const rows = [
    { name: 'D₀', min: 'm₀', eq: "A'B'C'", bits: [1, 3, 5] },
    { name: 'D₁', min: 'm₁', eq: "A'B'C", bits: [1, 3, 4] },
    { name: 'D₂', min: 'm₂', eq: "A'BC'", bits: [1, 2, 5] },
    { name: 'D₃', min: 'm₃', eq: "A'BC", bits: [1, 2, 4] },
    { name: 'D₄', min: 'm₄', eq: "AB'C'", bits: [0, 3, 5] },
    { name: 'D₅', min: 'm₅', eq: "AB'C", bits: [0, 3, 4] },
    { name: 'D₆', min: 'm₆', eq: "ABC'", bits: [0, 2, 5] },
    { name: 'D₇', min: 'm₇', eq: 'ABC', bits: [0, 2, 4] },
  ];

  return (
    <svg
      viewBox="0 0 740 500"
      className="w-full max-w-3xl mx-auto h-auto select-none"
      role="img"
      aria-label="3-to-8 Binary to Octal Decoder Logic Circuit Diagram"
    >
      <rect x="6" y="6" width="728" height="488" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="370" y="28" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#1e3a8a">
        3 × 8 Binary-to-Octal Decoder (3 NOT Gates + 8 Three-Input AND Gates)
      </text>

      {/* 3 Input Pairs (True + Inverted Vertical Bus Rails) */}
      {[
        { lbl: 'A', inv: "A'", x1: 76, x2: 126, c1: '#1d4ed8', c2: '#60a5fa', fill: '#eff6ff' },
        { lbl: 'B', inv: "B'", x1: 184, x2: 234, c1: '#6d28d9', c2: '#a78bfa', fill: '#faf5ff' },
        { lbl: 'C', inv: "C'", x1: 292, x2: 342, c1: '#047857', c2: '#34d399', fill: '#ecfdf5' },
      ].map((p) => (
        <g key={p.lbl}>
          <text x={p.x1} y="52" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.c1}>{p.lbl}</text>
          <line x1={p.x1} y1="58" x2={p.x1} y2="480" stroke={p.c1} strokeWidth="2" />
          <Dot x={p.x1} y={76} color={p.c1} />
          <line x1={p.x1} y1="76" x2={p.x1 + 12} y2="76" stroke={p.c1} strokeWidth="2" />
          <polygon
            points={`${p.x1 + 12},68 ${p.x1 + 32},76 ${p.x1 + 12},84`}
            fill={p.fill}
            stroke={p.c1}
            strokeWidth="1.8"
          />
          <circle cx={p.x1 + 36} cy="76" r="3.2" fill="#ffffff" stroke={p.c1} strokeWidth="1.8" />
          <path d={`M ${p.x1 + 39} 76 L ${p.x2} 76 L ${p.x2} 480`} stroke={p.c2} strokeWidth="2" fill="none" />
          <text x={p.x2} y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill={p.c1}>{p.inv}</text>
        </g>
      ))}

      {/* 8 Three-Input AND Gates */}
      {rows.map((r, idx) => {
        const gy = 104 + idx * 46;
        const pinYs = [gy + 8, gy + 18, gy + 28];

        return (
          <g key={r.name}>
            {r.bits.map((railIdx, pIdx) => {
              const rail = rails[railIdx];
              const py = pinYs[pIdx];
              return (
                <g key={`${r.name}-${pIdx}`}>
                  <Dot x={rail.x} y={py} color={rail.color} />
                  <line x1={rail.x} y1={py} x2="438" y2={py} stroke={rail.color} strokeWidth="1.6" />
                </g>
              );
            })}
            <AndGate x={438} y={gy} />
            <line x1="480" y1={gy + 18} x2="528" y2={gy + 18} stroke={WIRE} strokeWidth="2" />
            <text x="536" y={gy + 22} fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="monospace">
              {r.name} = {r.eq}
            </text>
            <text x="646" y={gy + 22} fontSize="11" fontWeight="700" fill="#64748b" fontFamily="monospace">
              ({r.min})
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/* ============================================================================
   5. 4:1 MULTIPLEXER (BLOCK SYMBOL + FULL GATE-LEVEL CIRCUIT)
   ============================================================================ */
export const Mux4to1Svg = () => {
  const selectRails = [
    { x: 356, color: '#1d4ed8' }, // S1
    { x: 400, color: '#60a5fa' }, // S1'
    { x: 446, color: '#047857' }, // S0
    { x: 490, color: '#34d399' }, // S0'
  ];

  const gates = [
    { lbl: 'I₀', y: 112, s1: 1, s0: 3, term: "S₁'S₀'I₀" },
    { lbl: 'I₁', y: 170, s1: 1, s0: 2, term: "S₁'S₀I₁" },
    { lbl: 'I₂', y: 228, s1: 0, s0: 3, term: "S₁S₀'I₂" },
    { lbl: 'I₃', y: 286, s1: 0, s0: 2, term: 'S₁S₀I₃' },
  ];

  return (
    <svg
      viewBox="0 0 820 355"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="4-to-1 Multiplexer Block Diagram and Gate-Level Circuit"
    >
      {/* Left: Trapezoid Block Symbol */}
      <rect x="8" y="8" width="268" height="339" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="142" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        4 : 1 MUX Symbol
      </text>

      {/* Trapezoid */}
      <polygon
        points="88,74 188,104 188,242 88,272"
        fill="#eff6ff"
        stroke="#1d4ed8"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text x="136" y="168" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e3a8a">4 : 1</text>
      <text x="136" y="188" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">MUX</text>

      {/* 4 Data Inputs */}
      {['I₀', 'I₁', 'I₂', 'I₃'].map((d, idx) => {
        const y = 104 + idx * 46;
        return (
          <g key={d}>
            <text x="32" y={y + 4} fontSize="12" fontWeight="800" fill="#0f172a">{d}</text>
            <line x1="52" y1={y} x2="88" y2={y} stroke={WIRE} strokeWidth="2" />
            <text x="98" y={y + 4} fontSize="10" fontWeight="700" fill="#64748b">{idx}</text>
          </g>
        );
      })}

      {/* 1 Output */}
      <line x1="188" y1="173" x2="236" y2="173" stroke="#047857" strokeWidth="2.4" />
      <text x="244" y="177" fontSize="13" fontWeight="800" fill="#047857">Y</text>

      {/* 2 Select Lines */}
      <line x1="120" y1="262" x2="120" y2="306" stroke="#1d4ed8" strokeWidth="2" />
      <line x1="156" y1="251" x2="156" y2="306" stroke="#047857" strokeWidth="2" />
      <text x="120" y="324" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">S₁</text>
      <text x="156" y="324" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">S₀</text>

      {/* Right: Gate-Level Circuit */}
      <rect x="290" y="8" width="522" height="339" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="551" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        4 : 1 Multiplexer Internal Circuit (2 NOTs + 4 ANDs + 1 OR)
      </text>

      {/* S1 & S1' rails */}
      <text x="356" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">S₁</text>
      <line x1="356" y1="60" x2="356" y2="332" stroke="#1d4ed8" strokeWidth="2" />
      <Dot x={356} y={76} color="#1d4ed8" />
      <line x1="356" y1="76" x2="366" y2="76" stroke="#1d4ed8" strokeWidth="1.8" />
      <polygon points="366,69 384,76 366,83" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.7" />
      <circle cx="388" cy="76" r="3" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.7" />
      <path d="M 391 76 L 400 76 L 400 332" stroke="#60a5fa" strokeWidth="2" fill="none" />
      <text x="400" y="68" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#2563eb">S₁&apos;</text>

      {/* S0 & S0' rails */}
      <text x="446" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">S₀</text>
      <line x1="446" y1="60" x2="446" y2="332" stroke="#047857" strokeWidth="2" />
      <Dot x={446} y={76} color="#047857" />
      <line x1="446" y1="76" x2="456" y2="76" stroke="#047857" strokeWidth="1.8" />
      <polygon points="456,69 474,76 456,83" fill="#ecfdf5" stroke="#047857" strokeWidth="1.7" />
      <circle cx="478" cy="76" r="3" fill="#ffffff" stroke="#047857" strokeWidth="1.7" />
      <path d="M 481 76 L 490 76 L 490 332" stroke="#34d399" strokeWidth="2" fill="none" />
      <text x="490" y="68" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#059669">S₀&apos;</text>

      {/* 4 Three-Input AND Gates converging to Final OR Gate */}
      {gates.map((g, idx) => {
        const r1 = selectRails[g.s1];
        const r0 = selectRails[g.s0];
        const orPinY = 204 + idx * 8;
        const bendX = 640 + (idx === 1 || idx === 2 ? 22 : 0);

        return (
          <g key={g.lbl}>
            {/* Data input directly into top pin */}
            <text x="314" y={g.y + 11} fontSize="11.5" fontWeight="800" fill="#b45309">{g.lbl}</text>
            <line x1="334" y1={g.y + 7} x2="554" y2={g.y + 7} stroke="#d97706" strokeWidth="1.7" />

            {/* S1 / S1' tap into middle pin */}
            <Dot x={r1.x} y={g.y + 18} color={r1.color} />
            <line x1={r1.x} y1={g.y + 18} x2="554" y2={g.y + 18} stroke={r1.color} strokeWidth="1.7" />

            {/* S0 / S0' tap into bottom pin */}
            <Dot x={r0.x} y={g.y + 29} color={r0.color} />
            <line x1={r0.x} y1={g.y + 29} x2="554" y2={g.y + 29} stroke={r0.color} strokeWidth="1.7" />

            <AndGate x={554} y={g.y} />

            {/* Route to Final OR Gate */}
            <path
              d={`M 596 ${g.y + 18} L ${bendX} ${g.y + 18} L ${bendX} ${orPinY} L 696 ${orPinY}`}
              stroke={WIRE}
              strokeWidth="1.8"
              fill="none"
            />
          </g>
        );
      })}

      {/* Final 4-Input OR Gate */}
      <OrGate x={690} y={198} fill="#ecfdf5" stroke="#047857" />
      <line x1="736" y1="216" x2="774" y2="216" stroke="#047857" strokeWidth="2.4" />
      <text x="782" y="220" fontSize="14" fontWeight="800" fill="#047857">Y</text>
    </svg>
  );
};

/* ============================================================================
   6. 8:1 MULTIPLEXER (ISC 2017 Q6(a) CLASSIC — BLOCK SYMBOL + 8-AND ARCHITECTURE)
   ============================================================================ */
export const Mux8to1Svg = () => {
  const selectRails = [
    { x: 320, color: '#1d4ed8' }, // S2
    { x: 354, color: '#60a5fa' }, // S2'
    { x: 392, color: '#6d28d9' }, // S1
    { x: 426, color: '#a78bfa' }, // S1'
    { x: 464, color: '#047857' }, // S0
    { x: 498, color: '#34d399' }, // S0'
  ];

  const rows = [
    { lbl: 'I₀', rails: [1, 3, 5] },
    { lbl: 'I₁', rails: [1, 3, 4] },
    { lbl: 'I₂', rails: [1, 2, 5] },
    { lbl: 'I₃', rails: [1, 2, 4] },
    { lbl: 'I₄', rails: [0, 3, 5] },
    { lbl: 'I₅', rails: [0, 3, 4] },
    { lbl: 'I₆', rails: [0, 2, 5] },
    { lbl: 'I₇', rails: [0, 2, 4] },
  ];

  return (
    <svg
      viewBox="0 0 820 495"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="8-to-1 Multiplexer Block Diagram and Complete Logic Circuit"
    >
      {/* Left: 8:1 MUX Block Symbol */}
      <rect x="8" y="8" width="234" height="479" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="125" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        8 : 1 MUX Symbol
      </text>

      <polygon
        points="76,66 176,106 176,368 76,408"
        fill="#eff6ff"
        stroke="#1d4ed8"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text x="124" y="232" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1e3a8a">8 : 1</text>
      <text x="124" y="252" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">MUX</text>

      {rows.map((r, i) => {
        const y = 96 + i * 40;
        return (
          <g key={`sym-${r.lbl}`}>
            <text x="26" y={y + 4} fontSize="11.5" fontWeight="800" fill="#0f172a">{r.lbl}</text>
            <line x1="46" y1={y} x2="76" y2={y} stroke={WIRE} strokeWidth="1.9" />
            <text x="86" y={y + 4} fontSize="9.5" fontWeight="700" fill="#64748b">{i}</text>
          </g>
        );
      })}

      {/* Output Y */}
      <line x1="176" y1="237" x2="212" y2="237" stroke="#047857" strokeWidth="2.4" />
      <text x="218" y="241" fontSize="13.5" fontWeight="800" fill="#047857">Y</text>

      {/* 3 Select Lines */}
      {[
        { lbl: 'S₂', x: 96, yTop: 400, c: '#1d4ed8' },
        { lbl: 'S₁', x: 126, yTop: 388, c: '#6d28d9' },
        { lbl: 'S₀', x: 156, yTop: 376, c: '#047857' },
      ].map((s) => (
        <g key={s.lbl}>
          <line x1={s.x} y1={s.yTop} x2={s.x} y2="448" stroke={s.c} strokeWidth="2" />
          <text x={s.x} y="466" textAnchor="middle" fontSize="12" fontWeight="800" fill={s.c}>{s.lbl}</text>
        </g>
      ))}

      {/* Right: Gate-Level 8:1 MUX Circuit */}
      <rect x="254" y="8" width="558" height="479" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="533" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        8 : 1 Multiplexer Circuit (3 NOTs + 8 Four-Input ANDs + 1 Eight-Input OR)
      </text>

      {/* 3 Select Rail Pairs */}
      {[
        { lbl: 'S₂', inv: "S₂'", x1: 320, x2: 354, c1: '#1d4ed8', c2: '#60a5fa', fill: '#eff6ff' },
        { lbl: 'S₁', inv: "S₁'", x1: 392, x2: 426, c1: '#6d28d9', c2: '#a78bfa', fill: '#faf5ff' },
        { lbl: 'S₀', inv: "S₀'", x1: 464, x2: 498, c1: '#047857', c2: '#34d399', fill: '#ecfdf5' },
      ].map((p) => (
        <g key={p.lbl}>
          <text x={p.x1} y="52" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={p.c1}>{p.lbl}</text>
          <line x1={p.x1} y1="57" x2={p.x1} y2="474" stroke={p.c1} strokeWidth="1.8" />
          <Dot x={p.x1} y={72} color={p.c1} />
          <line x1={p.x1} y1="72" x2={p.x1 + 8} y2="72" stroke={p.c1} strokeWidth="1.6" />
          <polygon points={`${p.x1 + 8},66 ${p.x1 + 22},72 ${p.x1 + 8},78`} fill={p.fill} stroke={p.c1} strokeWidth="1.5" />
          <circle cx={p.x1 + 25} cy="72" r="2.6" fill="#ffffff" stroke={p.c1} strokeWidth="1.5" />
          <path d={`M ${p.x1 + 28} 72 L ${p.x2} 72 L ${p.x2} 474`} stroke={p.c2} strokeWidth="1.8" fill="none" />
          <text x={p.x2} y="65" textAnchor="middle" fontSize="10" fontWeight="800" fill={p.c1}>{p.inv}</text>
        </g>
      ))}

      {/* 8 Four-Input AND Gates */}
      {rows.map((r, idx) => {
        const gy = 94 + idx * 47;
        const pinY = [gy + 5, gy + 13, gy + 21, gy + 29];
        const orPinY = 262 + idx * 4.5;
        const bendX = 636 + Math.min(idx, 7 - idx) * 11;

        return (
          <g key={`gate-${r.lbl}`}>
            <text x="272" y={pinY[0] + 4} fontSize="11" fontWeight="800" fill="#b45309">{r.lbl}</text>
            <line x1="292" y1={pinY[0]} x2="544" y2={pinY[0]} stroke="#d97706" strokeWidth="1.5" />

            {r.rails.map((rIdx, sIdx) => {
              const rail = selectRails[rIdx];
              const y = pinY[sIdx + 1];
              return (
                <g key={`${r.lbl}-s-${sIdx}`}>
                  <Dot x={rail.x} y={y} color={rail.color} />
                  <line x1={rail.x} y1={y} x2="544" y2={y} stroke={rail.color} strokeWidth="1.5" />
                </g>
              );
            })}

            <AndGate x={544} y={gy} />

            {/* Route to Final 8-Input OR Gate */}
            <path
              d={`M 586 ${gy + 18} L ${bendX} ${gy + 18} L ${bendX} ${orPinY} L 716 ${orPinY}`}
              stroke={WIRE}
              strokeWidth="1.5"
              fill="none"
            />
          </g>
        );
      })}

      {/* Final 8-Input OR Gate */}
      <OrGate x={710} y={260} fill="#ecfdf5" stroke="#047857" />
      <line x1="756" y1="278" x2="782" y2="278" stroke="#047857" strokeWidth="2.4" />
      <text x="790" y="282" fontSize="14" fontWeight="800" fill="#047857">Y</text>
    </svg>
  );
};

/* ============================================================================
   7. XOR & XNOR USING UNIVERSAL GATES (4-NAND XOR & 5-NOR XOR — ISC 2020 Q5(b)!)
   ============================================================================ */
export const XorXnorUniversalSvg = () => (
  <svg
    viewBox="0 0 820 270"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="2-Input XOR Gate Using 4 NAND Gates and Using 5 NOR Gates"
  >
    {/* Left Panel: 2-Input XOR Using 4 NAND Gates */}
    <rect x="8" y="8" width="388" height="254" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="8" y="8" width="388" height="34" rx="14" fill="#1e3a8a" />
    <rect x="8" y="26" width="388" height="16" fill="#1e3a8a" />
    <text x="202" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
      XOR Using ONLY 4 NAND Gates (XNOR = +1 Inverter)
    </text>

    <text x="24" y="86" fontSize="12" fontWeight="800" fill="#0f172a">A</text>
    <text x="24" y="206" fontSize="12" fontWeight="800" fill="#0f172a">B</text>

    {/* Input A -> G1 top & G2 top */}
    <line x1="40" y1="82" x2="176" y2="82" stroke={WIRE} strokeWidth="2" />
    <Dot x={66} y={82} />
    <path d="M 66 82 L 66 134 L 94 134" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* Input B -> G1 bottom & G3 bottom */}
    <line x1="40" y1="202" x2="176" y2="202" stroke={WIRE} strokeWidth="2" />
    <Dot x={66} y={202} />
    <path d="M 66 202 L 66 150 L 94 150" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* G1 */}
    <NandGate x={94} y={124} />
    <text x="115" y="146" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e3a8a">G1</text>

    {/* G1 fanout -> G2 & G3 */}
    <line x1="144" y1="142" x2="158" y2="142" stroke={WIRE} strokeWidth="2" />
    <Dot x={158} y={142} />
    <path d="M 158 142 L 158 98 L 176 98" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 158 142 L 158 186 L 176 186" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* G2 & G3 */}
    <NandGate x={176} y={72} />
    <text x="197" y="94" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e3a8a">G2</text>
    <NandGate x={176} y={176} />
    <text x="197" y="198" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e3a8a">G3</text>

    {/* G2 & G3 -> G4 */}
    <path d="M 226 90 L 248 90 L 248 134 L 266 134" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 226 194 L 248 194 L 248 150 L 266 150" stroke={WIRE} strokeWidth="2" fill="none" />

    <NandGate x={266} y={124} />
    <text x="287" y="146" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e3a8a">G4</text>
    <line x1="316" y1="142" x2="340" y2="142" stroke="#1d4ed8" strokeWidth="2.2" />
    <text x="344" y="138" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">A⊕B</text>
    <text x="344" y="153" fontSize="9.5" fontWeight="700" fill="#64748b">(XOR)</text>

    {/* Right Panel: 2-Input XOR Using 5 NOR Gates (ISC 2020 Q5(b)!) */}
    <rect x="408" y="8" width="404" height="254" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="408" y="8" width="404" height="34" rx="14" fill="#92400e" />
    <rect x="408" y="26" width="404" height="16" fill="#92400e" />
    <text x="610" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
      XOR Using ONLY 5 NOR Gates (ISC 2020 Q5b • G4 = XNOR)
    </text>

    <text x="420" y="86" fontSize="12" fontWeight="800" fill="#0f172a">A</text>
    <text x="420" y="206" fontSize="12" fontWeight="800" fill="#0f172a">B</text>

    {/* Input A -> G1 top & G2 top */}
    <line x1="435" y1="82" x2="556" y2="82" stroke={WIRE} strokeWidth="2" />
    <Dot x={456} y={82} />
    <path d="M 456 82 L 456 134 L 480 134" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* Input B -> G1 bottom & G3 bottom */}
    <line x1="435" y1="202" x2="556" y2="202" stroke={WIRE} strokeWidth="2" />
    <Dot x={456} y={202} />
    <path d="M 456 202 L 456 150 L 480 150" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* G1 (NOR) */}
    <NorGate x={474} y={124} fill="#fffbeb" stroke="#b45309" />
    <text x="498" y="146" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G1</text>

    {/* G1 fanout -> G2 & G3 */}
    <line x1="528" y1="142" x2="540" y2="142" stroke={WIRE} strokeWidth="2" />
    <Dot x={540} y={142} />
    <path d="M 540 142 L 540 98 L 556 98" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 540 142 L 540 186 L 556 186" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* G2 & G3 (NOR) */}
    <NorGate x={550} y={72} fill="#fffbeb" stroke="#b45309" />
    <text x="574" y="94" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G2</text>
    <NorGate x={550} y={176} fill="#fffbeb" stroke="#b45309" />
    <text x="574" y="198" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G3</text>

    {/* G2 & G3 -> G4 (XNOR) */}
    <path d="M 604 90 L 620 90 L 620 134 L 636 134" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 604 194 L 620 194 L 620 150 L 636 150" stroke={WIRE} strokeWidth="2" fill="none" />

    <NorGate x={630} y={124} fill="#fffbeb" stroke="#b45309" />
    <text x="654" y="146" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G4</text>

    {/* G4 output = XNOR -> tied to G5 (NOT-NOR) -> XOR */}
    <line x1="684" y1="142" x2="700" y2="142" stroke={WIRE} strokeWidth="2" />
    <text x="692" y="128" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#6b21a8">A⊙B</text>
    <Dot x={700} y={142} />
    <path d="M 700 134 L 700 150 M 700 134 L 716 134 M 700 150 L 716 150" stroke={WIRE} strokeWidth="1.8" fill="none" />

    <NorGate x={710} y={124} fill="#fffbeb" stroke="#b45309" />
    <text x="734" y="146" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G5</text>

    <line x1="764" y1="142" x2="778" y2="142" stroke="#92400e" strokeWidth="2.2" />
    <text x="782" y="138" fontSize="11" fontWeight="800" fill="#92400e" fontFamily="monospace">A⊕B</text>
    <text x="782" y="153" fontSize="9.5" fontWeight="700" fill="#64748b">(XOR)</text>
  </svg>
);