import React from 'react';

const WIRE = '#334155';
const GATE_STROKE = '#1e3a8a';
const GATE_FILL = '#eff6ff';
const BUBBLE_FILL = '#ffffff';

/* ============================================================================
   REUSABLE IEEE / ANSI LOGIC GATE PRIMITIVES
   Standard height = 36 (center Y = y + 18, 2-input pins at y + 10 & y + 26)
   ============================================================================ */
export const Dot = ({ x, y, color = WIRE }) => (
  <circle cx={x} cy={y} r="3.2" fill={color} />
);

export const NotGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <g>
    <polygon
      points={`${x},${y + 4} ${x + 32},${y + 18} ${x},${y + 32}`}
      fill={fill}
      stroke={stroke}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx={x + 36} cy={y + 18} r="4" fill={BUBBLE_FILL} stroke={stroke} strokeWidth="2" />
  </g>
);

export const AndGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <path
    d={`M ${x} ${y} L ${x + 24} ${y} A 18 18 0 0 1 ${x + 24} ${y + 36} L ${x} ${y + 36} Z`}
    fill={fill}
    stroke={stroke}
    strokeWidth="2"
    strokeLinejoin="round"
  />
);

export const NandGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <g>
    <AndGate x={x} y={y} fill={fill} stroke={stroke} />
    <circle cx={x + 46} cy={y + 18} r="4" fill={BUBBLE_FILL} stroke={stroke} strokeWidth="2" />
  </g>
);

export const OrGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <path
    d={`M ${x} ${y} C ${x + 20} ${y} ${x + 36} ${y + 4} ${x + 46} ${y + 18} C ${x + 36} ${y + 32} ${x + 20} ${y + 36} ${x} ${y + 36} Q ${x + 12} ${y + 18} ${x} ${y} Z`}
    fill={fill}
    stroke={stroke}
    strokeWidth="2"
    strokeLinejoin="round"
  />
);

export const NorGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <g>
    <OrGate x={x} y={y} fill={fill} stroke={stroke} />
    <circle cx={x + 50} cy={y + 18} r="4" fill={BUBBLE_FILL} stroke={stroke} strokeWidth="2" />
  </g>
);

export const XorGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <g>
    <path
      d={`M ${x - 6} ${y} Q ${x + 6} ${y + 18} ${x - 6} ${y + 36}`}
      fill="none"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <OrGate x={x} y={y} fill={fill} stroke={stroke} />
  </g>
);

export const XnorGate = ({ x, y, fill = GATE_FILL, stroke = GATE_STROKE }) => (
  <g>
    <XorGate x={x} y={y} fill={fill} stroke={stroke} />
    <circle cx={x + 50} cy={y + 18} r="4" fill={BUBBLE_FILL} stroke={stroke} strokeWidth="2" />
  </g>
);

/* ============================================================================
   1. ALL 7 DIGITAL LOGIC GATES (STANDARD IEEE SYMBOLS)
   ============================================================================ */
export const AllSevenGatesSvg = () => {
  const row1 = [
    { name: 'NOT', tag: 'Basic', eq: "Y = A'", type: 'NOT', x: 10 },
    { name: 'AND', tag: 'Basic', eq: 'Y = A · B', type: 'AND', x: 212 },
    { name: 'OR', tag: 'Basic', eq: 'Y = A + B', type: 'OR', x: 414 },
    { name: 'NAND', tag: 'Universal', eq: "Y = (A · B)'", type: 'NAND', x: 616 },
  ];
  const row2 = [
    { name: 'NOR', tag: 'Universal', eq: "Y = (A + B)'", type: 'NOR', x: 35 },
    { name: 'XOR', tag: 'Derived', eq: 'Y = A ⊕ B', type: 'XOR', x: 295 },
    { name: 'XNOR', tag: 'Derived', eq: 'Y = A ⊙ B', type: 'XNOR', x: 555 },
  ];

  const badgeColors = {
    Basic: { bg: '#dbeafe', fg: '#1e40af' },
    Universal: { bg: '#fef3c7', fg: '#92400e' },
    Derived: { bg: '#f3e8ff', fg: '#6b21a8' },
  };

  const renderCard = (card, y, w) => {
    const cx = card.x + w / 2;
    const gx = cx - 24;
    const gy = y + 54;
    const badge = badgeColors[card.tag];
    const isSingle = card.type === 'NOT';
    const isCurved = ['OR', 'NOR'].includes(card.type);
    const isXor = ['XOR', 'XNOR'].includes(card.type);
    const outX =
      card.type === 'NOT'
        ? gx + 40
        : card.type === 'AND'
        ? gx + 42
        : card.type === 'NAND'
        ? gx + 50
        : ['OR', 'XOR'].includes(card.type)
        ? gx + 46
        : gx + 54;
    const inEnd = isXor ? gx - 1 : isCurved ? gx + 6 : gx;

    return (
      <g key={card.name}>
        <rect
          x={card.x}
          y={y}
          width={w}
          height="144"
          rx="12"
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        <text x={card.x + 14} y={y + 24} fontSize="13.5" fontWeight="800" fill="#0f172a">
          {card.name}
        </text>
        <rect x={card.x + w - 74} y={y + 10} width="62" height="20" rx="10" fill={badge.bg} />
        <text
          x={card.x + w - 43}
          y={y + 23.5}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill={badge.fg}
        >
          {card.tag}
        </text>

        {isSingle ? (
          <>
            <line x1={gx - 28} y1={gy + 18} x2={gx} y2={gy + 18} stroke={WIRE} strokeWidth="2" />
            <text x={gx - 38} y={gy + 22} fontSize="12" fontWeight="700" fill="#334155">
              A
            </text>
          </>
        ) : (
          <>
            <line x1={gx - 28} y1={gy + 10} x2={inEnd} y2={gy + 10} stroke={WIRE} strokeWidth="2" />
            <line x1={gx - 28} y1={gy + 26} x2={inEnd} y2={gy + 26} stroke={WIRE} strokeWidth="2" />
            <text x={gx - 38} y={gy + 14} fontSize="12" fontWeight="700" fill="#334155">
              A
            </text>
            <text x={gx - 38} y={gy + 30} fontSize="12" fontWeight="700" fill="#334155">
              B
            </text>
          </>
        )}

        {card.type === 'NOT' && <NotGate x={gx} y={gy} />}
        {card.type === 'AND' && <AndGate x={gx} y={gy} />}
        {card.type === 'OR' && <OrGate x={gx} y={gy} />}
        {card.type === 'NAND' && <NandGate x={gx} y={gy} fill="#fffbeb" stroke="#b45309" />}
        {card.type === 'NOR' && <NorGate x={gx} y={gy} fill="#fffbeb" stroke="#b45309" />}
        {card.type === 'XOR' && <XorGate x={gx} y={gy} fill="#faf5ff" stroke="#6b21a8" />}
        {card.type === 'XNOR' && <XnorGate x={gx} y={gy} fill="#faf5ff" stroke="#6b21a8" />}

        <line x1={outX} y1={gy + 18} x2={outX + 26} y2={gy + 18} stroke={WIRE} strokeWidth="2" />
        <text x={outX + 32} y={gy + 22} fontSize="12" fontWeight="700" fill="#0f172a">
          Y
        </text>

        <rect x={card.x + 16} y={y + 108} width={w - 32} height="24" rx="6" fill="#f8fafc" />
        <text
          x={cx}
          y={y + 124}
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#1e3a8a"
          fontFamily="monospace"
        >
          {card.eq}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 820 330"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Standard IEEE Symbols for All Seven Digital Logic Gates"
    >
      {row1.map((c) => renderCard(c, 12, 192))}
      {row2.map((c) => renderCard(c, 172, 232))}
    </svg>
  );
};

/* ============================================================================
   2. UNIVERSAL GATES — NOT, AND, OR VIA NAND-ONLY & NOR-ONLY
   ============================================================================ */
export const UniversalBasicGatesSvg = () => (
  <svg
    viewBox="0 0 820 430"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Implementing NOT, AND, and OR Gates Using Only NAND or Only NOR Gates"
  >
    {/* Left Panel: NAND-Only */}
    <rect x="8" y="8" width="394" height="414" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="8" y="8" width="394" height="36" rx="14" fill="#1e3a8a" />
    <rect x="8" y="28" width="394" height="16" fill="#1e3a8a" />
    <text x="205" y="31" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
      Basic Gates Using ONLY NAND Gates
    </text>

    {/* NAND -> NOT */}
    <text x="24" y="68" fontSize="11.5" fontWeight="700" fill="#1e40af">
      1. NOT Gate (1 NAND)
    </text>
    <text x="58" y="101" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <line x1="74" y1="97" x2="112" y2="97" stroke={WIRE} strokeWidth="2" />
    <Dot x={112} y={97} />
    <path d="M 112 89 L 112 105 M 112 89 L 142 89 M 112 105 L 142 105" stroke={WIRE} strokeWidth="2" fill="none" />
    <NandGate x={142} y={79} />
    <line x1="192" y1="97" x2="255" y2="97" stroke={WIRE} strokeWidth="2" />
    <text x="262" y="101" fontSize="12" fontWeight="700" fill="#0f172a" fontFamily="monospace">
      (A·A)&apos; = A&apos;
    </text>

    <line x1="24" y1="132" x2="386" y2="132" stroke="#e2e8f0" strokeWidth="1.2" />

    {/* NAND -> AND */}
    <text x="24" y="156" fontSize="11.5" fontWeight="700" fill="#1e40af">
      2. AND Gate (2 NANDs)
    </text>
    <text x="34" y="184" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <text x="34" y="200" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
    <line x1="50" y1="180" x2="82" y2="180" stroke={WIRE} strokeWidth="2" />
    <line x1="50" y1="196" x2="82" y2="196" stroke={WIRE} strokeWidth="2" />
    <NandGate x={82} y={170} />
    <line x1="132" y1="188" x2="184" y2="188" stroke={WIRE} strokeWidth="2" />
    <text x="158" y="179" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">(AB)&apos;</text>
    <Dot x={184} y={188} />
    <path d="M 184 180 L 184 196 M 184 180 L 210 180 M 184 196 L 210 196" stroke={WIRE} strokeWidth="2" fill="none" />
    <NandGate x={210} y={170} />
    <line x1="260" y1="188" x2="310" y2="188" stroke={WIRE} strokeWidth="2" />
    <text x="316" y="192" fontSize="12" fontWeight="700" fill="#0f172a" fontFamily="monospace">
      A · B
    </text>

    <line x1="24" y1="226" x2="386" y2="226" stroke="#e2e8f0" strokeWidth="1.2" />

    {/* NAND -> OR */}
    <text x="24" y="250" fontSize="11.5" fontWeight="700" fill="#1e40af">
      3. OR Gate (3 NANDs)
    </text>
    <text x="24" y="294" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <line x1="38" y1="290" x2="62" y2="290" stroke={WIRE} strokeWidth="2" />
    <Dot x={62} y={290} />
    <path d="M 62 282 L 62 298 M 62 282 L 82 282 M 62 298 L 82 298" stroke={WIRE} strokeWidth="2" fill="none" />
    <NandGate x={82} y={272} />

    <text x="24" y="366" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
    <line x1="38" y1="362" x2="62" y2="362" stroke={WIRE} strokeWidth="2" />
    <Dot x={62} y={362} />
    <path d="M 62 354 L 62 370 M 62 354 L 82 354 M 62 370 L 82 370" stroke={WIRE} strokeWidth="2" fill="none" />
    <NandGate x={82} y={344} />

    <path d="M 132 290 L 172 290 L 172 318 L 204 318" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="150" y="282" fontSize="10.5" fontWeight="700" fill="#64748b">A&apos;</text>
    <path d="M 132 362 L 172 362 L 172 334 L 204 334" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="150" y="378" fontSize="10.5" fontWeight="700" fill="#64748b">B&apos;</text>

    <NandGate x={204} y={308} />
    <line x1="254" y1="326" x2="292" y2="326" stroke={WIRE} strokeWidth="2" />
    <text x="298" y="322" fontSize="11" fontWeight="700" fill="#64748b" fontFamily="monospace">(A&apos;·B&apos;)&apos;</text>
    <text x="298" y="338" fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="monospace">= A + B</text>

    {/* Right Panel: NOR-Only */}
    <rect x="418" y="8" width="394" height="414" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="418" y="8" width="394" height="36" rx="14" fill="#92400e" />
    <rect x="418" y="28" width="394" height="16" fill="#92400e" />
    <text x="615" y="31" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
      Basic Gates Using ONLY NOR Gates
    </text>

    {/* NOR -> NOT */}
    <text x="434" y="68" fontSize="11.5" fontWeight="700" fill="#92400e">
      1. NOT Gate (1 NOR)
    </text>
    <text x="468" y="101" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <line x1="484" y1="97" x2="520" y2="97" stroke={WIRE} strokeWidth="2" />
    <Dot x={520} y={97} />
    <path d="M 520 89 L 520 105 M 520 89 L 556 89 M 520 105 L 556 105" stroke={WIRE} strokeWidth="2" fill="none" />
    <NorGate x={550} y={79} fill="#fffbeb" stroke="#b45309" />
    <line x1="604" y1="97" x2="665" y2="97" stroke={WIRE} strokeWidth="2" />
    <text x="672" y="101" fontSize="12" fontWeight="700" fill="#0f172a" fontFamily="monospace">
      (A+A)&apos; = A&apos;
    </text>

    <line x1="434" y1="132" x2="796" y2="132" stroke="#e2e8f0" strokeWidth="1.2" />

    {/* NOR -> OR */}
    <text x="434" y="156" fontSize="11.5" fontWeight="700" fill="#92400e">
      2. OR Gate (2 NORs)
    </text>
    <text x="444" y="184" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <text x="444" y="200" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
    <line x1="460" y1="180" x2="496" y2="180" stroke={WIRE} strokeWidth="2" />
    <line x1="460" y1="196" x2="496" y2="196" stroke={WIRE} strokeWidth="2" />
    <NorGate x={490} y={170} fill="#fffbeb" stroke="#b45309" />
    <line x1="544" y1="188" x2="596" y2="188" stroke={WIRE} strokeWidth="2" />
    <text x="570" y="179" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">(A+B)&apos;</text>
    <Dot x={596} y={188} />
    <path d="M 596 180 L 596 196 M 596 180 L 626 180 M 596 196 L 626 196" stroke={WIRE} strokeWidth="2" fill="none" />
    <NorGate x={620} y={170} fill="#fffbeb" stroke="#b45309" />
    <line x1="674" y1="188" x2="720" y2="188" stroke={WIRE} strokeWidth="2" />
    <text x="726" y="192" fontSize="12" fontWeight="700" fill="#0f172a" fontFamily="monospace">
      A + B
    </text>

    <line x1="434" y1="226" x2="796" y2="226" stroke="#e2e8f0" strokeWidth="1.2" />

    {/* NOR -> AND */}
    <text x="434" y="250" fontSize="11.5" fontWeight="700" fill="#92400e">
      3. AND Gate (3 NORs)
    </text>
    <text x="434" y="294" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <line x1="448" y1="290" x2="472" y2="290" stroke={WIRE} strokeWidth="2" />
    <Dot x={472} y={290} />
    <path d="M 472 282 L 472 298 M 472 282 L 498 282 M 472 298 L 498 298" stroke={WIRE} strokeWidth="2" fill="none" />
    <NorGate x={492} y={272} fill="#fffbeb" stroke="#b45309" />

    <text x="434" y="366" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
    <line x1="448" y1="362" x2="472" y2="362" stroke={WIRE} strokeWidth="2" />
    <Dot x={472} y={362} />
    <path d="M 472 354 L 472 370 M 472 354 L 498 354 M 472 370 L 498 370" stroke={WIRE} strokeWidth="2" fill="none" />
    <NorGate x={492} y={344} fill="#fffbeb" stroke="#b45309" />

    <path d="M 546 290 L 584 290 L 584 318 L 620 318" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="562" y="282" fontSize="10.5" fontWeight="700" fill="#64748b">A&apos;</text>
    <path d="M 546 362 L 584 362 L 584 334 L 620 334" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="562" y="378" fontSize="10.5" fontWeight="700" fill="#64748b">B&apos;</text>

    <NorGate x={614} y={308} fill="#fffbeb" stroke="#b45309" />
    <line x1="668" y1="326" x2="704" y2="326" stroke={WIRE} strokeWidth="2" />
    <text x="710" y="322" fontSize="11" fontWeight="700" fill="#64748b" fontFamily="monospace">(A&apos;+B&apos;)&apos;</text>
    <text x="710" y="338" fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="monospace">= A · B</text>
  </svg>
);

/* ============================================================================
   3. WORKED 2-LEVEL NAND-NAND (SOP) & NOR-NOR (POS) CIRCUITS
   ============================================================================ */
export const WorkedUniversalCircuitsSvg = () => (
  <svg
    viewBox="0 0 820 225"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Worked 2-Level NAND-Only SOP Circuit and NOR-Only POS Circuit"
  >
    {/* Left: Y = AB + AC using 3 NAND gates */}
    <rect x="8" y="8" width="394" height="209" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="205" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      SOP → NAND-Only: Y = AB + AC (3 NANDs)
    </text>

    <text x="26" y="76" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <text x="26" y="96" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
    <text x="26" y="166" fontSize="12" fontWeight="700" fill="#0f172a">C</text>

    <line x1="42" y1="72" x2="106" y2="72" stroke={WIRE} strokeWidth="2" />
    <Dot x={66} y={72} />
    <path d="M 66 72 L 66 146 L 106 146" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 42 92 L 61 92 A 5 5 0 0 1 71 92 L 106 92" stroke={WIRE} strokeWidth="2" fill="none" />
    <line x1="42" y1="162" x2="106" y2="162" stroke={WIRE} strokeWidth="2" />

    <NandGate x={106} y={62} />
    <NandGate x={106} y={136} />

    <path d="M 156 80 L 200 80 L 200 109 L 234 109" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="178" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">(AB)&apos;</text>
    <path d="M 156 154 L 200 154 L 200 125 L 234 125" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="178" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">(AC)&apos;</text>

    <NandGate x={234} y={99} />
    <line x1="284" y1="117" x2="318" y2="117" stroke={WIRE} strokeWidth="2" />
    <text x="324" y="114" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">Y =</text>
    <text x="324" y="130" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">AB + AC</text>

    {/* Right: Z = (A+B)(A+C) using 3 NOR gates */}
    <rect x="418" y="8" width="394" height="209" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="615" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400e">
      POS → NOR-Only: Z = (A+B)(A+C) (3 NORs)
    </text>

    <text x="436" y="76" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <text x="436" y="96" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
    <text x="436" y="166" fontSize="12" fontWeight="700" fill="#0f172a">C</text>

    <line x1="452" y1="72" x2="520" y2="72" stroke={WIRE} strokeWidth="2" />
    <Dot x={476} y={72} />
    <path d="M 476 72 L 476 146 L 520 146" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 452 92 L 471 92 A 5 5 0 0 1 481 92 L 520 92" stroke={WIRE} strokeWidth="2" fill="none" />
    <line x1="452" y1="162" x2="520" y2="162" stroke={WIRE} strokeWidth="2" />

    <NorGate x={514} y={62} fill="#fffbeb" stroke="#b45309" />
    <NorGate x={514} y={136} fill="#fffbeb" stroke="#b45309" />

    <path d="M 568 80 L 606 80 L 606 109 L 642 109" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="588" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">(A+B)&apos;</text>
    <path d="M 568 154 L 606 154 L 606 125 L 642 125" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="588" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">(A+C)&apos;</text>

    <NorGate x={636} y={99} fill="#fffbeb" stroke="#b45309" />
    <line x1="690" y1="117" x2="720" y2="117" stroke={WIRE} strokeWidth="2" />
    <text x="726" y="113" fontSize="11" fontWeight="800" fill="#92400e" fontFamily="monospace">Z =</text>
    <text x="726" y="129" fontSize="10.5" fontWeight="800" fill="#92400e" fontFamily="monospace">(A+B)(A+C)</text>
  </svg>
);

/* ============================================================================
   4. WORKED TEST CIRCUITS: F = A + C (3 NANDs) & GATE TRACE (XNOR -> NAND)
   ============================================================================ */
export const WorkedTraceAndOrNandSvg = () => (
  <svg
    viewBox="0 0 820 225"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="NAND-Only Circuit for F = A + C and Gate Trace for XNOR into NAND"
  >
    {/* Left: F = A + C using 3 NANDs (Test Q6) */}
    <rect x="8" y="8" width="394" height="209" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="205" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Test Q6 (Simplified): F = A + C (3 NANDs)
    </text>

    <text x="26" y="84" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <line x1="42" y1="80" x2="66" y2="80" stroke={WIRE} strokeWidth="2" />
    <Dot x={66} y={80} />
    <path d="M 66 72 L 66 88 M 66 72 L 92 72 M 66 88 L 92 88" stroke={WIRE} strokeWidth="2" fill="none" />
    <NandGate x={92} y={62} />

    <text x="26" y="158" fontSize="12" fontWeight="700" fill="#0f172a">C</text>
    <line x1="42" y1="154" x2="66" y2="154" stroke={WIRE} strokeWidth="2" />
    <Dot x={66} y={154} />
    <path d="M 66 146 L 66 162 M 66 146 L 92 146 M 66 162 L 92 162" stroke={WIRE} strokeWidth="2" fill="none" />
    <NandGate x={92} y={136} />

    <path d="M 142 80 L 196 80 L 196 109 L 230 109" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="168" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">A&apos;</text>
    <path d="M 142 154 L 196 154 L 196 125 L 230 125" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="168" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">C&apos;</text>

    <NandGate x={230} y={99} />
    <line x1="280" y1="117" x2="314" y2="117" stroke={WIRE} strokeWidth="2" />
    <text x="320" y="113" fontSize="10.5" fontWeight="700" fill="#64748b" fontFamily="monospace">(A&apos;·C&apos;)&apos;</text>
    <text x="320" y="129" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">= A + C</text>

    {/* Right: Test Q43 Gate Trace: XNOR -> NAND */}
    <rect x="418" y="8" width="394" height="209" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="615" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#6b21a8">
      Test Q43 Trace: F = ((X ⊙ Y) · Z)&apos;
    </text>

    <text x="434" y="82" fontSize="11.5" fontWeight="700" fill="#0f172a">X = 1</text>
    <text x="434" y="98" fontSize="11.5" fontWeight="700" fill="#0f172a">Y = 0</text>
    <text x="434" y="160" fontSize="11.5" fontWeight="700" fill="#0f172a">Z = 1</text>

    <line x1="472" y1="78" x2="505" y2="78" stroke={WIRE} strokeWidth="2" />
    <line x1="472" y1="94" x2="505" y2="94" stroke={WIRE} strokeWidth="2" />
    <XnorGate x={506} y={68} fill="#faf5ff" stroke="#6b21a8" />

    <path d="M 560 86 L 604 86 L 604 112 L 632 112" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="586" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6b21a8">
      X⊙Y = 0
    </text>

    <path d="M 472 156 L 604 156 L 604 128 L 632 128" stroke={WIRE} strokeWidth="2" fill="none" />

    <NandGate x={632} y={102} fill="#fffbeb" stroke="#b45309" />
    <line x1="682" y1="120" x2="716" y2="120" stroke={WIRE} strokeWidth="2" />
    <text x="722" y="115" fontSize="12.5" fontWeight="800" fill="#047857" fontFamily="monospace">
      F = 1
    </text>
    <text x="722" y="132" fontSize="10.5" fontWeight="700" fill="#475569" fontFamily="monospace">
      (0 · 1)&apos;
    </text>
  </svg>
);

/* ============================================================================
   5. HALF ADDER (BASIC GATES VS 5-NAND-GATE REALIZATION)
   ============================================================================ */
export const HalfAdderSvg = () => (
  <svg
    viewBox="0 0 820 260"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Half Adder Circuit Using Basic Gates and Using Five NAND Gates"
  >
    {/* Left Panel: Basic Gates */}
    <rect x="8" y="8" width="322" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="169" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Half Adder — Basic Gates (XOR + AND)
    </text>

    <text x="28" y="86" fontSize="12.5" fontWeight="700" fill="#0f172a">A</text>
    <text x="28" y="108" fontSize="12.5" fontWeight="700" fill="#0f172a">B</text>

    <line x1="46" y1="82" x2="132" y2="82" stroke={WIRE} strokeWidth="2" />
    <Dot x={76} y={82} />
    <path d="M 76 82 L 76 168 L 132 168" stroke={WIRE} strokeWidth="2" fill="none" />

    <path d="M 46 104 L 71 104 A 5 5 0 0 1 81 104 L 132 104" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={100} y={104} />
    <path d="M 100 104 L 100 184 L 132 184" stroke={WIRE} strokeWidth="2" fill="none" />

    <XorGate x={133} y={74} fill="#faf5ff" stroke="#6b21a8" />
    <AndGate x={132} y={158} />

    <line x1="179" y1="92" x2="232" y2="92" stroke={WIRE} strokeWidth="2" />
    <text x="238" y="96" fontSize="12" fontWeight="800" fill="#6b21a8" fontFamily="monospace">
      S = A ⊕ B
    </text>

    <line x1="174" y1="176" x2="232" y2="176" stroke={WIRE} strokeWidth="2" />
    <text x="238" y="180" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      C = A · B
    </text>

    {/* Right Panel: 5-NAND Half Adder */}
    <rect x="344" y="8" width="468" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="578" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400e">
      Half Adder — Using ONLY 5 NAND Gates (ISC Classic)
    </text>

    <text x="360" y="76" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
    <text x="360" y="172" fontSize="12" fontWeight="700" fill="#0f172a">B</text>

    <line x1="376" y1="72" x2="546" y2="72" stroke={WIRE} strokeWidth="2" />
    <Dot x={408} y={72} />
    <path d="M 408 72 L 408 112 L 440 112" stroke={WIRE} strokeWidth="2" fill="none" />

    <line x1="376" y1="168" x2="546" y2="168" stroke={WIRE} strokeWidth="2" />
    <Dot x={408} y={168} />
    <path d="M 408 168 L 408 128 L 440 128" stroke={WIRE} strokeWidth="2" fill="none" />

    <NandGate x={440} y={102} fill="#fffbeb" stroke="#b45309" />
    <text x="462" y="124" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G1</text>

    <line x1="490" y1="120" x2="518" y2="120" stroke={WIRE} strokeWidth="2" />
    <Dot x={518} y={120} />
    <path d="M 518 120 L 518 88 L 546 88" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 518 120 L 518 152 L 546 152" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={518} y={152} />
    <path d="M 518 152 L 518 163 A 5 5 0 0 1 518 173 L 518 214 L 634 214" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={634} y={214} />
    <path d="M 634 206 L 634 222 M 634 206 L 656 206 M 634 222 L 656 222" stroke={WIRE} strokeWidth="2" fill="none" />

    <NandGate x={546} y={62} fill="#fffbeb" stroke="#b45309" />
    <text x="568" y="84" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G2</text>
    <NandGate x={546} y={142} fill="#fffbeb" stroke="#b45309" />
    <text x="568" y="164" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G3</text>

    <path d="M 596 80 L 626 80 L 626 112 L 656 112" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 596 160 L 626 160 L 626 128 L 656 128" stroke={WIRE} strokeWidth="2" fill="none" />

    <NandGate x={656} y={102} fill="#fffbeb" stroke="#b45309" />
    <text x="678" y="124" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G4</text>
    <line x1="706" y1="120" x2="736" y2="120" stroke={WIRE} strokeWidth="2" />
    <text x="742" y="124" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      S = A⊕B
    </text>

    <NandGate x={656} y={196} fill="#fffbeb" stroke="#b45309" />
    <text x="678" y="218" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">G5</text>
    <line x1="706" y1="214" x2="736" y2="214" stroke={WIRE} strokeWidth="2" />
    <text x="742" y="218" fontSize="11.5" fontWeight="800" fill="#047857" fontFamily="monospace">
      C = A·B
    </text>
  </svg>
);

/* ============================================================================
   6. FULL ADDER (2 HALF ADDERS + 1 OR GATE)
   ============================================================================ */
export const FullAdderSvg = () => (
  <svg
    viewBox="0 0 820 265"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Full Adder Built From Two Half Adders and One OR Gate"
  >
    <rect
      x="110"
      y="28"
      width="206"
      height="174"
      rx="12"
      fill="#eff6ff"
      fillOpacity="0.55"
      stroke="#60a5fa"
      strokeWidth="1.6"
      strokeDasharray="6 4"
    />
    <text x="213" y="47" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
      Half Adder 1 (HA₁)
    </text>

    <rect
      x="360"
      y="28"
      width="206"
      height="174"
      rx="12"
      fill="#faf5ff"
      fillOpacity="0.6"
      stroke="#a855f7"
      strokeWidth="1.6"
      strokeDasharray="6 4"
    />
    <text x="463" y="47" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6b21a8">
      Half Adder 2 (HA₂)
    </text>

    <text x="22" y="76" fontSize="13" fontWeight="800" fill="#0f172a">A</text>
    <text x="22" y="96" fontSize="13" fontWeight="800" fill="#0f172a">B</text>
    <text x="16" y="220" fontSize="12.5" fontWeight="800" fill="#0f172a">Cin</text>

    <line x1="42" y1="72" x2="191" y2="72" stroke={WIRE} strokeWidth="2" />
    <Dot x={138} y={72} />
    <path d="M 138 72 L 138 156 L 190 156" stroke={WIRE} strokeWidth="2" fill="none" />

    <path d="M 42 92 L 133 92 A 5 5 0 0 1 143 92 L 191 92" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={160} y={92} />
    <path d="M 160 92 L 160 172 L 190 172" stroke={WIRE} strokeWidth="2" fill="none" />

    <XorGate x={192} y={64} fill="#ffffff" stroke="#1d4ed8" />
    <AndGate x={190} y={146} fill="#ffffff" stroke="#1d4ed8" />

    <line x1="238" y1="82" x2="443" y2="82" stroke={WIRE} strokeWidth="2" />
    <text x="338" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      S₁ = A⊕B
    </text>
    <Dot x={392} y={82} />
    <path d="M 392 82 L 392 144 L 442 144" stroke={WIRE} strokeWidth="2" fill="none" />

    <path d="M 44 216 L 414 216 L 414 160 L 442 160" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={414} y={160} />
    <path d="M 414 160 L 414 149 A 5 5 0 0 1 414 139 L 414 98 L 443 98" stroke={WIRE} strokeWidth="2" fill="none" />

    <XorGate x={444} y={72} fill="#ffffff" stroke="#6b21a8" />
    <AndGate x={442} y={134} fill="#ffffff" stroke="#6b21a8" />

    <line x1="490" y1="90" x2="682" y2="90" stroke={WIRE} strokeWidth="2" />
    <text x="690" y="94" fontSize="12.5" fontWeight="800" fill="#6b21a8" fontFamily="monospace">
      S = A⊕B⊕Cin
    </text>

    <path d="M 484 152 L 594 152 L 594 164 L 626 164" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="546" y="144" fontSize="10.5" fontWeight="700" fill="#6b21a8">C₂</text>

    <path
      d="M 232 164 L 278 164 L 278 211 A 5 5 0 0 1 278 221 L 278 242 L 594 242 L 594 180 L 626 180"
      stroke={WIRE}
      strokeWidth="2"
      fill="none"
    />
    <text x="440" y="236" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      C₁ = A · B
    </text>

    <OrGate x={620} y={154} fill="#ecfdf5" stroke="#047857" />
    <line x1="666" y1="172" x2="692" y2="172" stroke={WIRE} strokeWidth="2" />
    <text x="698" y="168" fontSize="12" fontWeight="800" fill="#047857" fontFamily="monospace">
      Cout = C₁ + C₂
    </text>
    <text x="698" y="184" fontSize="10.5" fontWeight="700" fill="#475569" fontFamily="monospace">
      = AB + Cin(A⊕B)
    </text>
  </svg>
);

/* ============================================================================
   7. HALF SUBTRACTOR (XOR + NOT + AND)
   ============================================================================ */
export const HalfSubtractorSvg = () => (
  <svg
    viewBox="0 0 580 190"
    className="w-full max-w-xl mx-auto h-auto select-none"
    role="img"
    aria-label="Half Subtractor Circuit Diagram"
  >
    <rect x="8" y="8" width="564" height="174" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="290" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Half Subtractor Circuit (Difference D &amp; Borrow Bout)
    </text>

    <text x="38" y="68" fontSize="13" fontWeight="800" fill="#0f172a">A</text>
    <text x="38" y="92" fontSize="13" fontWeight="800" fill="#0f172a">B</text>

    <line x1="58" y1="64" x2="294" y2="64" stroke={WIRE} strokeWidth="2" />
    <Dot x={94} y={64} />
    <path d="M 94 64 L 94 128 L 154 128" stroke={WIRE} strokeWidth="2" fill="none" />

    <path d="M 58 88 L 89 88 A 5 5 0 0 1 99 88 L 294 88" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={122} y={88} />
    <path d="M 122 88 L 122 146 L 294 146" stroke={WIRE} strokeWidth="2" fill="none" />

    <NotGate x={154} y={110} />
    <line x1="194" y1="128" x2="294" y2="128" stroke={WIRE} strokeWidth="2" />
    <text x="242" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">A&apos;</text>

    <XorGate x={295} y={56} fill="#faf5ff" stroke="#6b21a8" />
    <AndGate x={294} y={120} />

    <line x1="341" y1="74" x2="404" y2="74" stroke={WIRE} strokeWidth="2" />
    <text x="412" y="78" fontSize="12.5" fontWeight="800" fill="#6b21a8" fontFamily="monospace">
      D = A ⊕ B
    </text>

    <line x1="336" y1="138" x2="404" y2="138" stroke={WIRE} strokeWidth="2" />
    <text x="412" y="142" fontSize="12.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      Bout = A&apos; · B
    </text>
  </svg>
);

/* ============================================================================
   8. FULL SUBTRACTOR (2 HALF SUBTRACTORS + 1 OR GATE)
   ============================================================================ */
export const FullSubtractorSvg = () => (
  <svg
    viewBox="0 0 820 265"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Full Subtractor Built From Two Half Subtractors and One OR Gate"
  >
    <rect
      x="100"
      y="28"
      width="220"
      height="174"
      rx="12"
      fill="#eff6ff"
      fillOpacity="0.55"
      stroke="#60a5fa"
      strokeWidth="1.6"
      strokeDasharray="6 4"
    />
    <text x="210" y="47" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
      Half Subtractor 1 (HS₁)
    </text>

    <rect
      x="356"
      y="28"
      width="216"
      height="174"
      rx="12"
      fill="#faf5ff"
      fillOpacity="0.6"
      stroke="#a855f7"
      strokeWidth="1.6"
      strokeDasharray="6 4"
    />
    <text x="464" y="47" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6b21a8">
      Half Subtractor 2 (HS₂)
    </text>

    <text x="22" y="78" fontSize="13" fontWeight="800" fill="#0f172a">A</text>
    <text x="22" y="94" fontSize="13" fontWeight="800" fill="#0f172a">B</text>
    <text x="16" y="220" fontSize="12.5" fontWeight="800" fill="#0f172a">Bin</text>

    {/* A into HS1 XOR top (74) and NOT gate (152) */}
    <line x1="42" y1="74" x2="213" y2="74" stroke={WIRE} strokeWidth="2" />
    <Dot x={118} y={74} />
    <path d="M 118 74 L 118 152 L 146 152" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* B into HS1 XOR bottom (90) and AND bottom (168) */}
    <path d="M 42 90 L 113 90 A 5 5 0 0 1 123 90 L 213 90" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={132} y={90} />
    <path d="M 132 90 L 132 147 A 5 5 0 0 1 132 157 L 132 168 L 212 168" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* HS1 Gates */}
    <NotGate x={146} y={134} fill="#ffffff" stroke="#1d4ed8" />
    <line x1="186" y1="152" x2="212" y2="152" stroke={WIRE} strokeWidth="2" />
    <XorGate x={214} y={64} fill="#ffffff" stroke="#1d4ed8" />
    <AndGate x={212} y={142} fill="#ffffff" stroke="#1d4ed8" />

    {/* D1 = A ⊕ B into HS2 XOR top (82) and NOT gate (144) */}
    <line x1="260" y1="82" x2="459" y2="82" stroke={WIRE} strokeWidth="2" />
    <text x="336" y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      D₁ = A⊕B
    </text>
    <Dot x={372} y={82} />
    <path d="M 372 82 L 372 144 L 392 144" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* Bin into HS2 AND bottom (160) & XOR bottom (98) */}
    <path d="M 44 216 L 444 216 L 444 160 L 458 160" stroke={WIRE} strokeWidth="2" fill="none" />
    <Dot x={444} y={160} />
    <path d="M 444 160 L 444 149 A 5 5 0 0 1 444 139 L 444 98 L 459 98" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* HS2 Gates */}
    <NotGate x={392} y={126} fill="#ffffff" stroke="#6b21a8" />
    <line x1="432" y1="144" x2="458" y2="144" stroke={WIRE} strokeWidth="2" />
    <XorGate x={460} y={72} fill="#ffffff" stroke="#6b21a8" />
    <AndGate x={458} y={134} fill="#ffffff" stroke="#6b21a8" />

    {/* Final Difference Output */}
    <line x1="506" y1="90" x2="682" y2="90" stroke={WIRE} strokeWidth="2" />
    <text x="688" y="94" fontSize="12.5" fontWeight="800" fill="#6b21a8" fontFamily="monospace">
      D = A⊕B⊕Bin
    </text>

    {/* B2 -> OR top */}
    <path d="M 500 152 L 594 152 L 594 164 L 626 164" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="546" y="144" fontSize="10.5" fontWeight="700" fill="#6b21a8">B₂</text>

    {/* B1 -> OR bottom */}
    <path
      d="M 254 160 L 292 160 L 292 211 A 5 5 0 0 1 292 221 L 292 242 L 594 242 L 594 180 L 626 180"
      stroke={WIRE}
      strokeWidth="2"
      fill="none"
    />
    <text x="446" y="236" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      B₁ = A&apos; · B
    </text>

    <OrGate x={620} y={154} fill="#ecfdf5" stroke="#047857" />
    <line x1="666" y1="172" x2="690" y2="172" stroke={WIRE} strokeWidth="2" />
    <text x="696" y="168" fontSize="12" fontWeight="800" fill="#047857" fontFamily="monospace">
      Bout = B₁ + B₂
    </text>
    <text x="696" y="184" fontSize="10" fontWeight="700" fill="#475569" fontFamily="monospace">
      = A&apos;B+(A⊕B)&apos;Bin
    </text>
  </svg>
);

/* ============================================================================
   9. QUANTUM CNOT GATE (CLASSICAL XOR CIRCUIT + QUANTUM CIRCUIT SYMBOL)
   ============================================================================ */
export const CnotGateSvg = () => (
  <svg
    viewBox="0 0 700 180"
    className="w-full max-w-2xl mx-auto h-auto select-none"
    role="img"
    aria-label="CNOT Gate Classical XOR Circuit and Quantum Circuit Symbol"
  >
    {/* Left: Classical Circuit */}
    <rect x="8" y="8" width="370" height="164" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="193" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
      Classical Logic Realization (Wire + XOR)
    </text>

    <text x="26" y="74" fontSize="12" fontWeight="800" fill="#0f172a">A (Ctrl)</text>
    <text x="26" y="136" fontSize="12" fontWeight="800" fill="#0f172a">B (Tgt)</text>

    {/* Straight Control Line P = A */}
    <line x1="84" y1="70" x2="294" y2="70" stroke={WIRE} strokeWidth="2" />
    <Dot x={136} y={70} />
    <path d="M 136 70 L 136 116 L 185 116" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="302" y="74" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      P = A
    </text>

    {/* Target Line into XOR */}
    <line x1="84" y1="132" x2="185" y2="132" stroke={WIRE} strokeWidth="2" />
    <XorGate x={186} y={106} fill="#faf5ff" stroke="#6b21a8" />
    <line x1="232" y1="124" x2="294" y2="124" stroke={WIRE} strokeWidth="2" />
    <text x="302" y="128" fontSize="12" fontWeight="800" fill="#6b21a8" fontFamily="monospace">
      Q = A⊕B
    </text>

    {/* Right: Standard Quantum Symbol */}
    <rect x="394" y="8" width="298" height="164" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="543" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6b21a8">
      Quantum CNOT Gate Symbol
    </text>

    <text x="416" y="78" fontSize="12.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">|A⟩</text>
    <text x="416" y="134" fontSize="12.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">|B⟩</text>

    <line x1="448" y1="74" x2="626" y2="74" stroke={WIRE} strokeWidth="2" />
    <line x1="448" y1="130" x2="626" y2="130" stroke={WIRE} strokeWidth="2" />
    <line x1="538" y1="74" x2="538" y2="144" stroke="#6b21a8" strokeWidth="2.2" />

    {/* Control Dot */}
    <circle cx="538" cy="74" r="6" fill="#6b21a8" />
    {/* Target XOR Circle */}
    <circle cx="538" cy="130" r="14" fill="#ffffff" stroke="#6b21a8" strokeWidth="2.2" />
    <line x1="524" y1="130" x2="552" y2="130" stroke="#6b21a8" strokeWidth="2.2" />
    <line x1="538" y1="116" x2="538" y2="144" stroke="#6b21a8" strokeWidth="2.2" />

    <text x="634" y="78" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">|A⟩</text>
    <text x="634" y="134" fontSize="12" fontWeight="800" fill="#6b21a8" fontFamily="monospace">|A⊕B⟩</text>
  </svg>
);

/* ============================================================================
   10. 2-BIT MAGNITUDE COMPARATOR (A = A1A0 vs B = B1B0)
   ============================================================================ */
export const TwoBitComparatorSvg = () => (
  <svg
    viewBox="0 0 820 320"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="2-Bit Magnitude Comparator Logic Gate Circuit"
  >
    {/* Top Stage: Equality Y (A = B) */}
    <rect x="8" y="8" width="804" height="104" rx="12" fill="#eff6ff" fillOpacity="0.55" stroke="#bfdbfe" strokeWidth="1.4" />
    <text x="22" y="28" fontSize="11.5" fontWeight="800" fill="#1e40af">
      1. Equality Stage: E₁ = A₁ ⊙ B₁, E₀ = A₀ ⊙ B₀ → Y (A = B)
    </text>

    {/* XNOR 1 */}
    <text x="48" y="54" fontSize="11.5" fontWeight="700" fill="#0f172a">A₁</text>
    <text x="48" y="70" fontSize="11.5" fontWeight="700" fill="#0f172a">B₁</text>
    <line x1="70" y1="50" x2="105" y2="50" stroke={WIRE} strokeWidth="2" />
    <line x1="70" y1="66" x2="105" y2="66" stroke={WIRE} strokeWidth="2" />
    <XnorGate x={106} y={40} fill="#ffffff" stroke="#6b21a8" />
    <line x1="160" y1="58" x2="250" y2="58" stroke={WIRE} strokeWidth="2" />
    <text x="200" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6b21a8">E₁</text>

    {/* XNOR 0 */}
    <text x="310" y="54" fontSize="11.5" fontWeight="700" fill="#0f172a">A₀</text>
    <text x="310" y="70" fontSize="11.5" fontWeight="700" fill="#0f172a">B₀</text>
    <line x1="332" y1="50" x2="367" y2="50" stroke={WIRE} strokeWidth="2" />
    <line x1="332" y1="66" x2="367" y2="66" stroke={WIRE} strokeWidth="2" />
    <XnorGate x={368} y={40} fill="#ffffff" stroke="#6b21a8" />
    <line x1="422" y1="58" x2="490" y2="58" stroke={WIRE} strokeWidth="2" />
    <text x="456" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6b21a8">E₀</text>

    {/* Route E1 & E0 into Equality AND gate */}
    <path d="M 250 58 L 250 92 L 510 92 L 510 74 L 548 74" stroke={WIRE} strokeWidth="2" fill="none" />
    <line x1="490" y1="58" x2="548" y2="58" stroke={WIRE} strokeWidth="2" />
    <AndGate x={548} y={48} fill="#ffffff" stroke="#1e3a8a" />
    <line x1="590" y1="66" x2="646" y2="66" stroke={WIRE} strokeWidth="2" />
    <text x="654" y="70" fontSize="12" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      Y (A=B) = E₁·E₀
    </text>

    {/* Bottom Left: Greater Than X (A > B) */}
    <rect x="8" y="124" width="396" height="188" rx="12" fill="#ecfdf5" fillOpacity="0.6" stroke="#a7f3d0" strokeWidth="1.4" />
    <text x="206" y="146" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#047857">
      2. Greater-Than Stage: X (A &gt; B)
    </text>

    <text x="24" y="176" fontSize="11" fontWeight="700" fill="#0f172a">A₁</text>
    <text x="24" y="192" fontSize="11" fontWeight="700" fill="#0f172a">B₁&apos;</text>
    <line x1="46" y1="172" x2="90" y2="172" stroke={WIRE} strokeWidth="2" />
    <line x1="46" y1="188" x2="90" y2="188" stroke={WIRE} strokeWidth="2" />
    <AndGate x={90} y={162} fill="#ffffff" stroke="#047857" />

    <text x="24" y="246" fontSize="11" fontWeight="700" fill="#6b21a8">E₁</text>
    <text x="24" y="259" fontSize="11" fontWeight="700" fill="#0f172a">A₀</text>
    <text x="24" y="272" fontSize="11" fontWeight="700" fill="#0f172a">B₀&apos;</text>
    <line x1="46" y1="242" x2="90" y2="242" stroke={WIRE} strokeWidth="2" />
    <line x1="46" y1="255" x2="90" y2="255" stroke={WIRE} strokeWidth="2" />
    <line x1="46" y1="268" x2="90" y2="268" stroke={WIRE} strokeWidth="2" />
    <AndGate x={90} y={237} fill="#ffffff" stroke="#047857" />

    <path d="M 132 180 L 178 180 L 178 210 L 210 210" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 132 255 L 178 255 L 178 226 L 210 226" stroke={WIRE} strokeWidth="2" fill="none" />
    <OrGate x={204} y={200} fill="#ffffff" stroke="#047857" />
    <line x1="250" y1="218" x2="276" y2="218" stroke={WIRE} strokeWidth="2" />
    <text x="282" y="214" fontSize="11" fontWeight="800" fill="#047857" fontFamily="monospace">X (A &gt; B) =</text>
    <text x="282" y="230" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="monospace">A₁B₁&apos; + E₁A₀B₀&apos;</text>

    {/* Bottom Right: Less Than Z (A < B) */}
    <rect x="416" y="124" width="396" height="188" rx="12" fill="#fffbeb" fillOpacity="0.7" stroke="#fde68a" strokeWidth="1.4" />
    <text x="614" y="146" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b45309">
      3. Less-Than Stage: Z (A &lt; B)
    </text>

    <text x="432" y="176" fontSize="11" fontWeight="700" fill="#0f172a">A₁&apos;</text>
    <text x="432" y="192" fontSize="11" fontWeight="700" fill="#0f172a">B₁</text>
    <line x1="454" y1="172" x2="498" y2="172" stroke={WIRE} strokeWidth="2" />
    <line x1="454" y1="188" x2="498" y2="188" stroke={WIRE} strokeWidth="2" />
    <AndGate x={498} y={162} fill="#ffffff" stroke="#b45309" />

    <text x="432" y="246" fontSize="11" fontWeight="700" fill="#6b21a8">E₁</text>
    <text x="432" y="259" fontSize="11" fontWeight="700" fill="#0f172a">A₀&apos;</text>
    <text x="432" y="272" fontSize="11" fontWeight="700" fill="#0f172a">B₀</text>
    <line x1="454" y1="242" x2="498" y2="242" stroke={WIRE} strokeWidth="2" />
    <line x1="454" y1="255" x2="498" y2="255" stroke={WIRE} strokeWidth="2" />
    <line x1="454" y1="268" x2="498" y2="268" stroke={WIRE} strokeWidth="2" />
    <AndGate x={498} y={237} fill="#ffffff" stroke="#b45309" />

    <path d="M 540 180 L 586 180 L 586 210 L 618 210" stroke={WIRE} strokeWidth="2" fill="none" />
    <path d="M 540 255 L 586 255 L 586 226 L 618 226" stroke={WIRE} strokeWidth="2" fill="none" />
    <OrGate x={612} y={200} fill="#ffffff" stroke="#b45309" />
    <line x1="658" y1="218" x2="684" y2="218" stroke={WIRE} strokeWidth="2" />
    <text x="690" y="214" fontSize="11" fontWeight="800" fill="#b45309" fontFamily="monospace">Z (A &lt; B) =</text>
    <text x="690" y="230" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="monospace">A₁&apos;B₁ + E₁A₀&apos;B₀</text>
  </svg>
);

/* ============================================================================
   11. FACTORY ALARM SYSTEM: A = T · P' + E (TEST Q38)
   ============================================================================ */
export const FactoryAlarmSvg = () => (
  <svg
    viewBox="0 0 600 180"
    className="w-full max-w-xl mx-auto h-auto select-none"
    role="img"
    aria-label="Factory Alarm Logic Circuit A = T dot P-bar plus E"
  >
    <rect x="8" y="8" width="584" height="164" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="300" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Factory Alarm System Circuit: Alarm = T · P&apos; + E
    </text>

    <text x="30" y="68" fontSize="12" fontWeight="800" fill="#0f172a">T (Temp)</text>
    <text x="30" y="100" fontSize="12" fontWeight="800" fill="#0f172a">P (Press)</text>
    <text x="30" y="144" fontSize="12" fontWeight="800" fill="#0f172a">E (Emerg)</text>

    {/* T to AND top */}
    <line x1="100" y1="64" x2="240" y2="64" stroke={WIRE} strokeWidth="2" />

    {/* P -> NOT -> AND bottom */}
    <line x1="100" y1="96" x2="144" y2="96" stroke={WIRE} strokeWidth="2" />
    <NotGate x={144} y={78} />
    <line x1="184" y1="96" x2="240" y2="96" stroke={WIRE} strokeWidth="2" />
    <text x="212" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">P&apos;</text>

    {/* AND Gate */}
    <AndGate x={240} y={54} />
    <path d="M 282 72 L 330 72 L 330 100 L 364 100" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="310" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e40af">T·P&apos;</text>

    {/* E -> OR bottom */}
    <path d="M 100 140 L 330 140 L 330 116 L 364 116" stroke={WIRE} strokeWidth="2" fill="none" />

    {/* OR Gate */}
    <OrGate x={358} y={90} fill="#ecfdf5" stroke="#047857" />
    <line x1="404" y1="108" x2="450" y2="108" stroke={WIRE} strokeWidth="2" />
    <text x="458" y="112" fontSize="12.5" fontWeight="800" fill="#047857" fontFamily="monospace">
      A = T·P&apos; + E
    </text>
  </svg>
);

/* ============================================================================
   12. CLASS 12 BOARD CIRCUITS (NAND-ONLY SOP & NOR-ONLY POS)
   ============================================================================ */
export const Class12Board1NandSvg = () => (
  <svg
    viewBox="0 0 560 190"
    className="w-full max-w-xl mx-auto h-auto select-none"
    role="img"
    aria-label="NAND-Only Circuit for X = I·A + U·L-prime"
  >
    <rect x="8" y="8" width="544" height="174" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="280" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      3-Gate NAND-Only Circuit: X = I·A + U·L&apos;
    </text>

    <text x="44" y="68" fontSize="12" fontWeight="800" fill="#0f172a">I</text>
    <text x="44" y="84" fontSize="12" fontWeight="800" fill="#0f172a">A</text>
    <line x1="64" y1="64" x2="128" y2="64" stroke={WIRE} strokeWidth="2" />
    <line x1="64" y1="80" x2="128" y2="80" stroke={WIRE} strokeWidth="2" />
    <NandGate x={128} y={54} />

    <text x="44" y="136" fontSize="12" fontWeight="800" fill="#0f172a">U</text>
    <text x="44" y="152" fontSize="12" fontWeight="800" fill="#0f172a">L&apos;</text>
    <line x1="64" y1="132" x2="128" y2="132" stroke={WIRE} strokeWidth="2" />
    <line x1="64" y1="148" x2="128" y2="148" stroke={WIRE} strokeWidth="2" />
    <NandGate x={128} y={122} />

    <path d="M 178 72 L 242 72 L 242 98 L 284 98" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="212" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">(I·A)&apos;</text>

    <path d="M 178 140 L 242 140 L 242 114 L 284 114" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="212" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">(U·L&apos;)&apos;</text>

    <NandGate x={284} y={88} />
    <line x1="334" y1="106" x2="394" y2="106" stroke={WIRE} strokeWidth="2" />
    <text x="402" y="110" fontSize="12.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      X = I·A + U·L&apos;
    </text>
  </svg>
);

export const Class12Board2NorSvg = () => (
  <svg
    viewBox="0 0 560 175"
    className="w-full max-w-xl mx-auto h-auto select-none"
    role="img"
    aria-label="NOR-Only Circuit for F = B · (A + D-prime)"
  >
    <rect x="8" y="8" width="544" height="159" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="280" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400e">
      2-Gate NOR-Only Circuit: F = B · (A + D&apos;)
    </text>

    <text x="44" y="72" fontSize="12" fontWeight="800" fill="#0f172a">A</text>
    <text x="44" y="88" fontSize="12" fontWeight="800" fill="#0f172a">D&apos;</text>
    <line x1="66" y1="68" x2="134" y2="68" stroke={WIRE} strokeWidth="2" />
    <line x1="66" y1="84" x2="134" y2="84" stroke={WIRE} strokeWidth="2" />
    <NorGate x={128} y={58} fill="#fffbeb" stroke="#b45309" />

    <path d="M 182 76 L 244 76 L 244 96 L 284 96" stroke={WIRE} strokeWidth="2" fill="none" />
    <text x="218" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">(A+D&apos;)&apos;</text>

    <text x="44" y="136" fontSize="12" fontWeight="800" fill="#0f172a">B&apos;</text>
    <path d="M 66 132 L 244 132 L 244 112 L 284 112" stroke={WIRE} strokeWidth="2" fill="none" />

    <NorGate x={278} y={86} fill="#fffbeb" stroke="#b45309" />
    <line x1="332" y1="104" x2="390" y2="104" stroke={WIRE} strokeWidth="2" />
    <text x="398" y="108" fontSize="12.5" fontWeight="800" fill="#92400e" fontFamily="monospace">
      F = B·(A+D&apos;)
    </text>
  </svg>
);