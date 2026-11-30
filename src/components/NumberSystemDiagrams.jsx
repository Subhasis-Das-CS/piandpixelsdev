import React from 'react';

/* ============================================================================
   1. POSITIONAL WEIGHTS & ANATOMY OF (1011.101)₂
   ============================================================================ */
export const PositionalWeightsSvg = () => {
  const intDigits = [
    { bit: '1', exp: '2³', val: '8', contrib: '8', x: 92 },
    { bit: '0', exp: '2²', val: '4', contrib: '0', x: 172 },
    { bit: '1', exp: '2¹', val: '2', contrib: '2', x: 252 },
    { bit: '1', exp: '2⁰', val: '1', contrib: '1', x: 332 },
  ];
  const fracDigits = [
    { bit: '1', exp: '2⁻¹', val: '0.5', contrib: '0.5', x: 442 },
    { bit: '0', exp: '2⁻²', val: '0.25', contrib: '0', x: 522 },
    { bit: '1', exp: '2⁻³', val: '0.125', contrib: '0.125', x: 602 },
  ];

  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full max-w-3xl mx-auto h-auto select-none"
      role="img"
      aria-label="Positional Weights Anatomy of Binary Number 1011.101"
    >
      {/* Top Group Brackets */}
      <path d="M 92 34 L 92 24 L 398 24 L 398 34" fill="none" stroke="#1d4ed8" strokeWidth="1.8" />
      <text x="245" y="18" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
        Integer Part (Weights ≥ r⁰)
      </text>

      <path d="M 442 34 L 442 24 L 668 24 L 668 34" fill="none" stroke="#047857" strokeWidth="1.8" />
      <text x="555" y="18" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
        Fractional Part (Weights &lt; r⁰)
      </text>

      {/* MSB & LSB Badges */}
      <rect x="97" y="42" width="56" height="19" rx="9.5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
      <text x="125" y="55" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e40af">MSB</text>

      <rect x="607" y="42" width="56" height="19" rx="9.5" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
      <text x="635" y="55" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065f46">LSB</text>

      {/* Integer Digit Boxes */}
      {intDigits.map((d, idx) => (
        <g key={`int-${idx}`}>
          <rect
            x={d.x}
            y="70"
            width="66"
            height="52"
            rx="10"
            fill={d.bit === '1' ? '#eff6ff' : '#f8fafc'}
            stroke={d.bit === '1' ? '#1d4ed8' : '#cbd5e1'}
            strokeWidth="2"
          />
          <text
            x={d.x + 33}
            y="104"
            textAnchor="middle"
            fontSize="24"
            fontWeight="800"
            fill={d.bit === '1' ? '#1e3a8a' : '#94a3b8'}
            fontFamily="monospace"
          >
            {d.bit}
          </text>
          <text x={d.x + 33} y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">
            {d.exp} = {d.val}
          </text>
          <rect x={d.x + 8} y="155" width="50" height="22" rx="6" fill="#dbeafe" />
          <text x={d.x + 33} y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
            +{d.contrib}
          </text>
        </g>
      ))}

      {/* Radix Point */}
      <circle cx="420" cy="112" r="5.5" fill="#dc2626" />
      <text x="420" y="143" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b91c1c">
        Radix
      </text>
      <text x="420" y="155" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b91c1c">
        Point
      </text>

      {/* Fractional Digit Boxes */}
      {fracDigits.map((d, idx) => (
        <g key={`frac-${idx}`}>
          <rect
            x={d.x}
            y="70"
            width="66"
            height="52"
            rx="10"
            fill={d.bit === '1' ? '#ecfdf5' : '#f8fafc'}
            stroke={d.bit === '1' ? '#059669' : '#cbd5e1'}
            strokeWidth="2"
          />
          <text
            x={d.x + 33}
            y="104"
            textAnchor="middle"
            fontSize="24"
            fontWeight="800"
            fill={d.bit === '1' ? '#065f46' : '#94a3b8'}
            fontFamily="monospace"
          >
            {d.bit}
          </text>
          <text x={d.x + 33} y="143" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">
            {d.exp} = {d.val}
          </text>
          <rect x={d.x + 6} y="155" width="54" height="22" rx="6" fill="#d1fae5" />
          <text x={d.x + 33} y="170" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46" fontFamily="monospace">
            +{d.contrib}
          </text>
        </g>
      ))}

      {/* Bottom Total Bar */}
      <rect x="92" y="200" width="576" height="44" rx="10" fill="#0f172a" />
      <text x="380" y="227" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff" fontFamily="monospace">
        (1011.101)₂ = 8 + 0 + 2 + 1 + 0.5 + 0 + 0.125 = (11.625)₁₀
      </text>
    </svg>
  );
};

/* ============================================================================
   2. MASTER 12-DIRECTION BASE CONVERSION ROADMAP
   ============================================================================ */
export const BaseConversionRoadmapSvg = () => (
  <svg
    viewBox="0 0 800 340"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Master Base Conversion Roadmap Between Decimal, Binary, Octal, and Hexadecimal"
  >
    <defs>
      <marker id="num-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
      <marker id="num-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857" />
      </marker>
      <marker id="num-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309" />
      </marker>
      <marker id="num-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#6d28d9" />
      </marker>
    </defs>

    {/* Curved Outer Paths: Decimal <-> Octal & Decimal <-> Hex */}
    <path
      d="M 290 48 Q 100 50 100 248"
      fill="none"
      stroke="#1d4ed8"
      strokeWidth="2"
      markerStart="url(#num-arr-blue)"
      markerEnd="url(#num-arr-blue)"
    />
    <rect x="28" y="108" width="166" height="42" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
    <text x="111" y="125" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
      To Octal: ÷8 / ×8
    </text>
    <text x="111" y="141" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      To Dec: Σ dᵢ · 8ⁱ
    </text>

    <path
      d="M 510 48 Q 700 50 700 248"
      fill="none"
      stroke="#1d4ed8"
      strokeWidth="2"
      markerStart="url(#num-arr-blue)"
      markerEnd="url(#num-arr-blue)"
    />
    <rect x="606" y="108" width="166" height="42" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
    <text x="689" y="125" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
      To Hex: ÷16 / ×16
    </text>
    <text x="689" y="141" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      To Dec: Σ dᵢ · 16ⁱ
    </text>

    {/* Vertical Arrows: Decimal <-> Binary */}
    <line x1="368" y1="80" x2="368" y2="132" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#num-arr-blue)" />
    <text x="358" y="110" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
      ÷2 / ×2
    </text>
    <line x1="432" y1="132" x2="432" y2="80" stroke="#047857" strokeWidth="2.2" markerEnd="url(#num-arr-green)" />
    <text x="442" y="110" textAnchor="start" fontSize="10.5" fontWeight="800" fill="#047857">
      Σ dᵢ · 2ⁱ
    </text>

    {/* Binary <-> Octal */}
    <line
      x1="316"
      y1="192"
      x2="206"
      y2="250"
      stroke="#047857"
      strokeWidth="2.4"
      markerStart="url(#num-arr-green)"
      markerEnd="url(#num-arr-green)"
    />
    <rect x="190" y="204" width="132" height="24" rx="12" fill="#ecfdf5" stroke="#34d399" strokeWidth="1.3" />
    <text x="256" y="220" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      3-Bit Groups (2³)
    </text>

    {/* Binary <-> Hex */}
    <line
      x1="484"
      y1="192"
      x2="594"
      y2="250"
      stroke="#6d28d9"
      strokeWidth="2.4"
      markerStart="url(#num-arr-purple)"
      markerEnd="url(#num-arr-purple)"
    />
    <rect x="478" y="204" width="132" height="24" rx="12" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="1.3" />
    <text x="544" y="220" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#5b21b6">
      4-Bit Groups (2⁴)
    </text>

    {/* Bottom Shortcut: Octal <-> Hex via Binary */}
    <line
      x1="238"
      y1="286"
      x2="562"
      y2="286"
      stroke="#b45309"
      strokeWidth="2.2"
      strokeDasharray="6 4"
      markerStart="url(#num-arr-amber)"
      markerEnd="url(#num-arr-amber)"
    />
    <rect x="278" y="272" width="244" height="28" rx="14" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.4" />
    <text x="400" y="290" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
      Bridge via Binary (3-bit ↔ 4-bit)
    </text>

    {/* Node 1: Decimal */}
    <rect x="292" y="18" width="216" height="60" rx="12" fill="#1e3a8a" />
    <text x="400" y="45" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">
      Decimal (Base 10)
    </text>
    <text x="400" y="64" textAnchor="middle" fontSize="11" fontWeight="600" fill="#bfdbfe">
      Digits: 0 – 9
    </text>

    {/* Node 2: Binary (Central Hub) */}
    <rect x="292" y="134" width="216" height="58" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
    <text x="400" y="160" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">
      Binary (Base 2)
    </text>
    <text x="400" y="179" textAnchor="middle" fontSize="11" fontWeight="600" fill="#7dd3fc">
      Central Hub • Bits: 0, 1
    </text>

    {/* Node 3: Octal */}
    <rect x="34" y="254" width="200" height="62" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="134" y="282" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#065f46">
      Octal (Base 8)
    </text>
    <text x="134" y="301" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857">
      Digits: 0 – 7 (3 bits/digit)
    </text>

    {/* Node 4: Hexadecimal */}
    <rect x="566" y="254" width="200" height="62" rx="12" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2" />
    <text x="666" y="282" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#4c1d95">
      Hexadecimal (Base 16)
    </text>
    <text x="666" y="301" textAnchor="middle" fontSize="11" fontWeight="600" fill="#6d28d9">
      0–9, A–F (4 bits/digit)
    </text>
  </svg>
);

/* ============================================================================
   3. BIT-GROUPING & PADDING VISUALIZER (3-BIT OCTAL VS 4-BIT HEX)
   ============================================================================ */
export const BitGroupingSvg = () => (
  <svg
    viewBox="0 0 800 245"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="3-Bit Octal Grouping vs 4-Bit Hexadecimal Grouping With Zero Padding"
  >
    {/* Left Panel: Binary -> Octal */}
    <rect x="8" y="8" width="384" height="229" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="8" y="8" width="384" height="34" rx="14" fill="#065f46" />
    <rect x="8" y="26" width="384" height="16" fill="#065f46" />
    <text x="200" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
      Binary → Octal (Groups of 3): (1101.101)₂
    </text>

    {/* Left padding label */}
    <rect x="28" y="54" width="96" height="20" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="76" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">
      Pad 0s on LEFT
    </text>

    {/* Group 1: (00)1 */}
    <rect x="28" y="84" width="96" height="44" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <rect x="34" y="90" width="46" height="32" rx="5" fill="#fef3c7" />
    <text x="57" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#b45309" fontFamily="monospace">00</text>
    <text x="102" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#065f46" fontFamily="monospace">1</text>

    {/* Group 2: 101 */}
    <rect x="136" y="84" width="96" height="44" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="184" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#065f46" fontFamily="monospace">1 0 1</text>

    {/* Radix Point */}
    <circle cx="249" cy="116" r="4.5" fill="#dc2626" />

    {/* Group 3: 101 */}
    <rect x="266" y="84" width="96" height="44" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="314" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#065f46" fontFamily="monospace">1 0 1</text>

    {/* Down arrows + Digits */}
    <line x1="76" y1="128" x2="76" y2="156" stroke="#059669" strokeWidth="2" />
    <line x1="184" y1="128" x2="184" y2="156" stroke="#059669" strokeWidth="2" />
    <line x1="314" y1="128" x2="314" y2="156" stroke="#059669" strokeWidth="2" />

    <text x="76" y="178" textAnchor="middle" fontSize="20" fontWeight="800" fill="#065f46" fontFamily="monospace">1</text>
    <text x="184" y="178" textAnchor="middle" fontSize="20" fontWeight="800" fill="#065f46" fontFamily="monospace">5</text>
    <text x="249" y="178" textAnchor="middle" fontSize="20" fontWeight="800" fill="#dc2626" fontFamily="monospace">.</text>
    <text x="314" y="178" textAnchor="middle" fontSize="20" fontWeight="800" fill="#065f46" fontFamily="monospace">5</text>

    <rect x="108" y="194" width="184" height="30" rx="8" fill="#065f46" />
    <text x="200" y="214" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      Result = (15.5)₈
    </text>

    {/* Right Panel: Binary -> Hex */}
    <rect x="408" y="8" width="384" height="229" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="408" y="8" width="384" height="34" rx="14" fill="#4c1d95" />
    <rect x="408" y="26" width="384" height="16" fill="#4c1d95" />
    <text x="600" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
      Binary → Hex (Groups of 4): (1101.101)₂
    </text>

    {/* Right padding warning label */}
    <rect x="628" y="54" width="132" height="20" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="694" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">
      Pad 0 on RIGHT!
    </text>

    {/* Group 1: 1101 */}
    <rect x="444" y="84" width="132" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.8" />
    <text x="510" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#4c1d95" fontFamily="monospace">1 1 0 1</text>

    {/* Radix Point */}
    <circle cx="600" cy="116" r="4.5" fill="#dc2626" />

    {/* Group 2: 101(0) */}
    <rect x="624" y="84" width="136" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.8" />
    <text x="676" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#4c1d95" fontFamily="monospace">1 0 1</text>
    <rect x="722" y="90" width="30" height="32" rx="5" fill="#fef3c7" />
    <text x="737" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#b45309" fontFamily="monospace">0</text>

    {/* Down arrows + Hex Digits */}
    <line x1="510" y1="128" x2="510" y2="156" stroke="#7c3aed" strokeWidth="2" />
    <line x1="692" y1="128" x2="692" y2="156" stroke="#7c3aed" strokeWidth="2" />

    <text x="510" y="178" textAnchor="middle" fontSize="18" fontWeight="800" fill="#4c1d95" fontFamily="monospace">D (13)</text>
    <text x="600" y="178" textAnchor="middle" fontSize="20" fontWeight="800" fill="#dc2626" fontFamily="monospace">.</text>
    <text x="692" y="178" textAnchor="middle" fontSize="18" fontWeight="800" fill="#4c1d95" fontFamily="monospace">A (10)</text>

    <rect x="508" y="194" width="184" height="30" rx="8" fill="#4c1d95" />
    <text x="600" y="214" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      Result = (D.A)₁₆
    </text>
  </svg>
);

/* ============================================================================
   4. FAST 2'S COMPLEMENT RIGHT-TO-LEFT SHORTCUT (11010000 -> 00110000)
   ============================================================================ */
export const TwosCompShortcutSvg = () => {
  const inputBits = ['1', '1', '0', '1', '0', '0', '0', '0'];
  const outputBits = ['0', '0', '1', '1', '0', '0', '0', '0'];
  const startX = 117;
  const boxW = 60;
  const gap = 12;

  return (
    <svg
      viewBox="0 0 800 245"
      className="w-full max-w-3xl mx-auto h-auto select-none"
      role="img"
      aria-label="Fast 2's Complement Right-to-Left Shortcut Diagram"
    >
      <defs>
        <marker id="tc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
        </marker>
      </defs>

      {/* Brackets Above Input Bits */}
      <path d="M 117 44 L 117 34 L 321 34 L 321 44" fill="none" stroke="#d97706" strokeWidth="2" />
      <text x="219" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b45309">
        FLIP every bit to the LEFT (0 ↔ 1)
      </text>

      <path d="M 333 44 L 333 34 L 681 34 L 681 44" fill="none" stroke="#059669" strokeWidth="2" />
      <text x="507" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
        KEEP unchanged (trailing 0s + FIRST 1 from right)
      </text>

      {/* Row Labels */}
      <text x="100" y="84" textAnchor="end" fontSize="12.5" fontWeight="800" fill="#334155">Input</text>
      <text x="100" y="182" textAnchor="end" fontSize="12.5" fontWeight="800" fill="#1e3a8a">2&apos;s Comp</text>

      {/* Bits & Transition Arrows */}
      {inputBits.map((bit, i) => {
        const x = startX + i * (boxW + gap);
        const isFlip = i < 3;
        const isPivot = i === 3;
        return (
          <g key={`tc-${i}`}>
            {/* Input Bit Box */}
            <rect
              x={x}
              y="54"
              width={boxW}
              height="48"
              rx="9"
              fill={isFlip ? '#fffbeb' : isPivot ? '#dbeafe' : '#ecfdf5'}
              stroke={isFlip ? '#f59e0b' : isPivot ? '#1d4ed8' : '#10b981'}
              strokeWidth={isPivot ? '2.6' : '1.8'}
            />
            <text
              x={x + boxW / 2}
              y="86"
              textAnchor="middle"
              fontSize="22"
              fontWeight="800"
              fill={isFlip ? '#b45309' : isPivot ? '#1e3a8a' : '#065f46'}
              fontFamily="monospace"
            >
              {bit}
            </text>

            {/* Arrow Down */}
            <line
              x1={x + boxW / 2}
              y1="106"
              x2={x + boxW / 2}
              y2="146"
              stroke={isFlip ? '#d97706' : '#059669'}
              strokeWidth="1.8"
              markerEnd="url(#tc-arr)"
            />
            <text
              x={x + boxW / 2}
              y="131"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill={isFlip ? '#b45309' : isPivot ? '#1d4ed8' : '#047857'}
            >
              {isFlip ? 'FLIP' : isPivot ? '1st 1' : 'SAME'}
            </text>

            {/* Output Bit Box */}
            <rect
              x={x}
              y="152"
              width={boxW}
              height="48"
              rx="9"
              fill={isFlip ? '#eff6ff' : '#ecfdf5'}
              stroke={isFlip ? '#1d4ed8' : '#059669'}
              strokeWidth="2"
            />
            <text
              x={x + boxW / 2}
              y="184"
              textAnchor="middle"
              fontSize="22"
              fontWeight="800"
              fill={isFlip ? '#1e3a8a' : '#065f46'}
              fontFamily="monospace"
            >
              {outputBits[i]}
            </text>
          </g>
        );
      })}

      {/* Scan Direction Footer */}
      <text x="400" y="228" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
        ← Scan from Right (LSB) to Left (MSB): 2c(11010000)₂ = (00110000)₂
      </text>
    </svg>
  );
};

/* ============================================================================
   5. 1'S & 2'S COMPLEMENT SUBTRACTION DECISION FLOWCHART
   ============================================================================ */
export const ComplementSubFlowchartSvg = () => (
  <svg
    viewBox="0 0 800 280"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Decision Flowchart for 1's Complement and 2's Complement Binary Subtraction"
  >
    {/* Top Common Step */}
    <rect x="170" y="10" width="460" height="44" rx="10" fill="#0f172a" />
    <text x="400" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
      Step 1: Pad both A and B with leading 0s to equal bit-width n
    </text>

    {/* Connectors to Left & Right Branches */}
    <path d="M 280 54 L 280 76 L 200 76 L 200 94" fill="none" stroke="#64748b" strokeWidth="2" />
    <path d="M 520 54 L 520 76 L 600 76 L 600 94" fill="none" stroke="#64748b" strokeWidth="2" />

    {/* Left Branch: 1's Complement */}
    <rect x="16" y="94" width="368" height="176" rx="14" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.8" />
    <rect x="16" y="94" width="368" height="36" rx="14" fill="#1d4ed8" />
    <rect x="16" y="114" width="368" height="16" fill="#1d4ed8" />
    <text x="200" y="117" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
      1&apos;s Complement: Compute S = A + 1c(B)
    </text>

    {/* 1c Positive Case */}
    <rect x="30" y="144" width="164" height="112" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
    <text x="112" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
      End Carry = 1
    </text>
    <text x="112" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">
      (Result is POSITIVE)
    </text>
    <text x="112" y="206" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1f2937">
      Add end-around carry
    </text>
    <text x="112" y="222" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      +1 to LSB of n-bit sum!
    </text>
    <text x="112" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="monospace">
      Ans = +(S + 1)
    </text>

    {/* 1c Negative Case */}
    <rect x="206" y="144" width="164" height="112" rx="10" fill="#fff1f2" stroke="#f43f5e" strokeWidth="1.5" />
    <text x="288" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9f1239">
      End Carry = 0
    </text>
    <text x="288" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be123c">
      (Result is NEGATIVE)
    </text>
    <text x="288" y="206" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1f2937">
      Take 1&apos;s complement of
    </text>
    <text x="288" y="222" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239">
      S &amp; attach minus (−)
    </text>
    <text x="288" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="monospace">
      Ans = −(1c(S))
    </text>

    {/* Right Branch: 2's Complement */}
    <rect x="416" y="94" width="368" height="176" rx="14" fill="#f8fafc" stroke="#c4b5fd" strokeWidth="1.8" />
    <rect x="416" y="94" width="368" height="36" rx="14" fill="#5b21b6" />
    <rect x="416" y="114" width="368" height="16" fill="#5b21b6" />
    <text x="600" y="117" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
      2&apos;s Complement: Compute S = A + 2c(B)
    </text>

    {/* 2c Positive Case */}
    <rect x="430" y="144" width="164" height="112" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
    <text x="512" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
      End Carry = 1
    </text>
    <text x="512" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">
      (Result is POSITIVE)
    </text>
    <text x="512" y="206" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      DISCARD the carry!
    </text>
    <text x="512" y="222" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1f2937">
      Remaining n bits = Ans
    </text>
    <text x="512" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="monospace">
      Ans = +(S)
    </text>

    {/* 2c Negative Case */}
    <rect x="606" y="144" width="164" height="112" rx="10" fill="#fff1f2" stroke="#f43f5e" strokeWidth="1.5" />
    <text x="688" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9f1239">
      End Carry = 0
    </text>
    <text x="688" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be123c">
      (Result is NEGATIVE)
    </text>
    <text x="688" y="206" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1f2937">
      Take 2&apos;s complement of
    </text>
    <text x="688" y="222" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239">
      S &amp; attach minus (−)
    </text>
    <text x="688" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="monospace">
      Ans = −(2c(S))
    </text>
  </svg>
);

/* ============================================================================
   6. IEEE 754 BIT-FIELD LAYOUT (HALF / SINGLE / DOUBLE + WORKED 32-BIT EXAMPLE)
   ============================================================================ */
export const Ieee754LayoutSvg = () => {
  const formats = [
    { name: 'Half (16-bit)', y: 36, sW: 54, eW: 162, mW: 394, eLabel: 'Exponent (5 bits, Bias 15)', mLabel: 'Mantissa / Fraction (10 bits)' },
    { name: 'Single (32-bit)', y: 92, sW: 54, eW: 196, mW: 360, eLabel: 'Exponent (8 bits, Bias 127)', mLabel: 'Mantissa / Fraction (23 bits) — Java float' },
    { name: 'Double (64-bit)', y: 148, sW: 54, eW: 218, mW: 338, eLabel: 'Exponent (11 bits, Bias 1023)', mLabel: 'Mantissa / Fraction (52 bits) — Java double' },
  ];

  return (
    <svg
      viewBox="0 0 800 326"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="IEEE 754 Half, Single, and Double Precision Bit Field Layouts with Worked 32-Bit Example"
    >
      {/* Legend */}
      <rect x="172" y="8" width="14" height="14" rx="3" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.5" />
      <text x="192" y="19" fontSize="11" fontWeight="700" fill="#9f1239">Sign Bit (S: 1 bit)</text>

      <rect x="332" y="8" width="14" height="14" rx="3" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="352" y="19" fontSize="11" fontWeight="700" fill="#1e3a8a">Biased Exponent (E = e + Bias)</text>

      <rect x="560" y="8" width="14" height="14" rx="3" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
      <text x="580" y="19" fontSize="11" fontWeight="700" fill="#065f46">Mantissa (M, hidden leading 1)</text>

      {/* 3 Standard Format Bars */}
      {formats.map((f) => {
        const x0 = 172;
        return (
          <g key={f.name}>
            <text x="160" y={f.y + 25} textAnchor="end" fontSize="12.5" fontWeight="800" fill="#0f172a">
              {f.name}
            </text>

            {/* Sign */}
            <rect x={x0} y={f.y} width={f.sW} height="38" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.8" />
            <text x={x0 + f.sW / 2} y={f.y + 24} textAnchor="middle" fontSize="12" fontWeight="800" fill="#9f1239">
              S (1)
            </text>

            {/* Exponent */}
            <rect x={x0 + f.sW + 4} y={f.y} width={f.eW} height="38" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
            <text x={x0 + f.sW + 4 + f.eW / 2} y={f.y + 23} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a">
              {f.eLabel}
            </text>

            {/* Mantissa */}
            <rect x={x0 + f.sW + f.eW + 8} y={f.y} width={f.mW} height="38" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
            <text x={x0 + f.sW + f.eW + 8 + f.mW / 2} y={f.y + 23} textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
              {f.mLabel}
            </text>
          </g>
        );
      })}

      {/* Worked 32-Bit Single Precision Mapping Example */}
      <rect x="24" y="206" width="756" height="110" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      <text x="402" y="229" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
        Worked 32-Bit Mapping: (1001.101)₂ = (+1) × 1.001101 × 2³  (S = 0, e = 3 → E = 3 + 127 = 130)
      </text>

      {/* Sign Box */}
      <rect x="44" y="244" width="66" height="36" rx="7" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
      <text x="77" y="268" textAnchor="middle" fontSize="18" fontWeight="800" fill="#9f1239" fontFamily="monospace">
        0
      </text>
      <text x="77" y="298" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9f1239">
        Positive (+)
      </text>

      {/* Exponent Box */}
      <rect x="118" y="244" width="176" height="36" rx="7" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
      <text x="206" y="268" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
        10000010
      </text>
      <text x="206" y="298" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">
        130₁₀ (8 bits)
      </text>

      {/* Mantissa Box */}
      <rect x="302" y="244" width="458" height="36" rx="7" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
      <text x="531" y="268" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#065f46" fontFamily="monospace">
        00110100000000000000000
      </text>
      <text x="531" y="298" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">
        23-bit Mantissa (leading &quot;1.&quot; hidden, padded right with 17 zeros)
      </text>
    </svg>
  );
};