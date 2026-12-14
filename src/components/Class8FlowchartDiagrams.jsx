import React from 'react';

/* 1. Standard ANSI Flowchart Symbols Reference Sheet (6 Shapes) */
export const FlowchartSymbolsSvg = () => (
  <svg
    viewBox="0 0 820 470"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Standard ANSI Flowchart Symbols Reference Chart"
  >
    <defs>
      <marker id="fc-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    {/* Background */}
    <rect x="0" y="0" width="820" height="470" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="34" textAnchor="middle" fontFamily="sans-serif" fontSize="17" fontWeight="800" fill="#1e3a8a">
      Standard ANSI Flowchart Symbols &amp; Their Roles
    </text>

    {/* Card 1: Terminal (Oval) */}
    <g transform="translate(24, 54)">
      <rect width="244" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <rect x="44" y="24" width="156" height="50" rx="25" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
      <text x="122" y="54" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="700" fill="#1e3a8a">
        START / STOP
      </text>
      <text x="122" y="104" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#0f172a">
        1. Terminal (Oval)
      </text>
      <text x="122" y="126" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Marks the beginning (START)
      </text>
      <text x="122" y="143" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        or end (STOP) of a flowchart.
      </text>
      <text x="122" y="166" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
        1 exit (Start) • 1 entry (Stop)
      </text>
    </g>

    {/* Card 2: Input / Output (Parallelogram) */}
    <g transform="translate(288, 54)">
      <rect width="244" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <polygon points="56,24 208,24 188,74 36,74" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="122" y="54" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="700" fill="#0c4a6e">
        INPUT / PRINT
      </text>
      <text x="122" y="104" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#0f172a">
        2. Input / Output
      </text>
      <text x="122" y="126" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Parallelogram used for reading
      </text>
      <text x="122" y="143" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        user input or displaying output.
      </text>
      <text x="122" y="166" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#0284c7">
        Input A, B  /  Print Sum
      </text>
    </g>

    {/* Card 3: Process (Rectangle) */}
    <g transform="translate(552, 54)">
      <rect width="244" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <rect x="40" y="24" width="164" height="50" rx="4" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
      <text x="122" y="54" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="700" fill="#4c1d95">
        Sum = A + B
      </text>
      <text x="122" y="104" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#0f172a">
        3. Process (Rectangle)
      </text>
      <text x="122" y="126" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Performs arithmetic calculations,
      </text>
      <text x="122" y="143" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        variable initialization, or updates.
      </text>
      <text x="122" y="166" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#6d28d9">
        1 flow in • 1 flow out
      </text>
    </g>

    {/* Card 4: Decision (Diamond) */}
    <g transform="translate(24, 260)">
      <rect width="244" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <polygon points="122,14 196,49 122,84 48,49" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
      <text x="122" y="53" textAnchor="middle" fontFamily="sans-serif" fontSize="12.5" fontWeight="700" fill="#92400e">
        Is A &gt; B?
      </text>
      <text x="122" y="108" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#0f172a">
        4. Decision (Diamond)
      </text>
      <text x="122" y="130" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Evaluates a condition and splits
      </text>
      <text x="122" y="147" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        into Yes (True) and No (False).
      </text>
      <text x="122" y="168" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#b45309">
        1 flow in • 2 branches out
      </text>
    </g>

    {/* Card 5: Flow Lines (Arrows) */}
    <g transform="translate(288, 260)">
      <rect width="244" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <line x1="48" y1="38" x2="188" y2="38" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#fc-arrow-blue)" />
      <line x1="122" y1="52" x2="122" y2="82" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#fc-arrow-blue)" />
      <text x="122" y="108" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#0f172a">
        5. Flow Lines (Arrows)
      </text>
      <text x="122" y="130" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Connects symbols and shows the
      </text>
      <text x="122" y="147" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        exact direction of logic flow.
      </text>
      <text x="122" y="168" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
        Top → Bottom • Left → Right
      </text>
    </g>

    {/* Card 6: Connectors (On-Page & Off-Page) */}
    <g transform="translate(552, 260)">
      <rect width="244" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      {/* On-page Circle */}
      <circle cx="80" cy="48" r="22" fill="#dcfce7" stroke="#15803d" strokeWidth="2.5" />
      <text x="80" y="53" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#14532d">
        A
      </text>
      <text x="80" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="700" fill="#15803d">
        On-Page
      </text>
      {/* Off-page Pentagon */}
      <polygon points="142,26 186,26 186,54 164,72 142,54" fill="#fce7f3" stroke="#be185d" strokeWidth="2.5" />
      <text x="164" y="51" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#831843">
        1
      </text>
      <text x="164" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="700" fill="#be185d">
        Off-Page
      </text>
      <text x="122" y="108" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#0f172a">
        6. Connectors
      </text>
      <text x="122" y="130" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Circle joins flow on the same page;
      </text>
      <text x="122" y="147" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Pentagon continues onto next page.
      </text>
      <text x="122" y="168" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#15803d">
        Avoids crossing flow lines
      </text>
    </g>
  </svg>
);

/* 2. Sequential Flowchart: Sum & Average of Three Numbers + IPO Mapping */
export const SequentialFlowchartSvg = () => (
  <svg
    viewBox="0 0 720 430"
    className="w-full h-auto max-w-3xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Sequential Flowchart for Sum and Average of Three Numbers"
  >
    <defs>
      <marker id="seq-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
      </marker>
    </defs>

    <rect x="0" y="0" width="720" height="430" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="360" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Sequential Flowchart: Sum &amp; Average of 3 Numbers
    </text>

    {/* START */}
    <rect x="170" y="48" width="140" height="40" rx="20" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
    <text x="240" y="73" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#1e3a8a">
      START
    </text>
    <line x1="240" y1="88" x2="240" y2="116" stroke="#334155" strokeWidth="2.2" markerEnd="url(#seq-arrow)" />

    {/* INPUT */}
    <polygon points="145,120 355,120 335,168 125,168" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
    <text x="240" y="149" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="700" fill="#0c4a6e">
      Input A, B, C
    </text>
    <line x1="240" y1="168" x2="240" y2="196" stroke="#334155" strokeWidth="2.2" markerEnd="url(#seq-arrow)" />

    {/* PROCESS */}
    <rect x="125" y="200" width="230" height="58" rx="6" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
    <text x="240" y="224" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="700" fill="#4c1d95">
      Sum = A + B + C
    </text>
    <text x="240" y="246" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="700" fill="#4c1d95">
      Avg = Sum / 3
    </text>
    <line x1="240" y1="258" x2="240" y2="286" stroke="#334155" strokeWidth="2.2" markerEnd="url(#seq-arrow)" />

    {/* OUTPUT */}
    <polygon points="145,290 355,290 335,338 125,338" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
    <text x="240" y="319" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="700" fill="#0c4a6e">
      Print Sum, Avg
    </text>
    <line x1="240" y1="338" x2="240" y2="366" stroke="#334155" strokeWidth="2.2" markerEnd="url(#seq-arrow)" />

    {/* STOP */}
    <rect x="170" y="370" width="140" height="40" rx="20" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
    <text x="240" y="395" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#1e3a8a">
      STOP
    </text>

    {/* Right-Side IPO Annotations */}
    <g fontFamily="sans-serif" fontSize="12">
      <line x1="365" y1="144" x2="430" y2="144" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="435" y="124" width="255" height="40" rx="8" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />
      <text x="450" y="141" fontWeight="800" fill="#0369a1">INPUT (Parallelogram)</text>
      <text x="450" y="157" fontSize="11" fill="#475569">Reads 3 numbers from user</text>

      <line x1="365" y1="229" x2="430" y2="229" stroke="#6d28d9" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="435" y="209" width="255" height="40" rx="8" fill="#ffffff" stroke="#ddd6fe" strokeWidth="1.5" />
      <text x="450" y="226" fontWeight="800" fill="#5b21b6">PROCESS (Rectangle)</text>
      <text x="450" y="242" fontSize="11" fill="#475569">Computes Sum and Average</text>

      <line x1="365" y1="314" x2="430" y2="314" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="435" y="294" width="255" height="40" rx="8" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />
      <text x="450" y="311" fontWeight="800" fill="#0369a1">OUTPUT (Parallelogram)</text>
      <text x="450" y="327" fontSize="11" fill="#475569">Displays calculated results</text>
    </g>
  </svg>
);

/* 3. Decision / Branching Flowchart: Check Even or Odd Number */
export const DecisionFlowchartSvg = () => (
  <svg
    viewBox="0 0 720 460"
    className="w-full h-auto max-w-3xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Decision Flowchart to Check Whether a Number is Even or Odd"
  >
    <defs>
      <marker id="dec-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
      </marker>
      <marker id="dec-arrow-yes" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
      </marker>
      <marker id="dec-arrow-no" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c" />
      </marker>
    </defs>

    <rect x="0" y="0" width="720" height="460" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="360" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Decision (Branching) Flowchart: Check Even or Odd
    </text>

    {/* START */}
    <rect x="290" y="46" width="140" height="38" rx="19" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
    <text x="360" y="70" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#1e3a8a">
      START
    </text>
    <line x1="360" y1="84" x2="360" y2="108" stroke="#334155" strokeWidth="2.2" markerEnd="url(#dec-arrow)" />

    {/* INPUT N */}
    <polygon points="280,112 460,112 440,156 260,156" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
    <text x="360" y="139" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="700" fill="#0c4a6e">
      Input N
    </text>
    <line x1="360" y1="156" x2="360" y2="180" stroke="#334155" strokeWidth="2.2" markerEnd="url(#dec-arrow)" />

    {/* DECISION DIAMOND */}
    <polygon points="360,184 475,232 360,280 245,232" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
    <text x="360" y="236" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="800" fill="#92400e">
      Is N % 2 == 0?
    </text>

    {/* YES Branch (Left) */}
    <polyline points="245,232 145,232 145,296" fill="none" stroke="#15803d" strokeWidth="2.4" markerEnd="url(#dec-arrow-yes)" />
    <rect x="172" y="210" width="44" height="20" rx="6" fill="#dcfce7" stroke="#86efac" />
    <text x="194" y="224" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#15803d">
      YES
    </text>

    <polygon points="70,300 240,300 220,346 50,346" fill="#dcfce7" stroke="#15803d" strokeWidth="2.5" />
    <text x="145" y="328" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="700" fill="#14532d">
      Print &quot;Even&quot;
    </text>

    {/* NO Branch (Right) */}
    <polyline points="475,232 575,232 575,296" fill="none" stroke="#be123c" strokeWidth="2.4" markerEnd="url(#dec-arrow-no)" />
    <rect x="504" y="210" width="40" height="20" rx="6" fill="#ffe4e6" stroke="#fda4af" />
    <text x="524" y="224" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#be123c">
      NO
    </text>

    <polygon points="500,300 670,300 650,346 480,346" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.5" />
    <text x="575" y="328" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="700" fill="#881337">
      Print &quot;Odd&quot;
    </text>

    {/* Merge Lines to Connector / STOP */}
    <polyline points="145,346 145,380 344,380" fill="none" stroke="#334155" strokeWidth="2.2" />
    <polyline points="575,346 575,380 376,380" fill="none" stroke="#334155" strokeWidth="2.2" />
    <circle cx="360" cy="380" r="10" fill="#ffffff" stroke="#334155" strokeWidth="2.2" />
    <line x1="360" y1="390" x2="360" y2="404" stroke="#334155" strokeWidth="2.2" markerEnd="url(#dec-arrow)" />

    {/* STOP */}
    <rect x="290" y="408" width="140" height="38" rx="19" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
    <text x="360" y="432" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#1e3a8a">
      STOP
    </text>
  </svg>
);

/* 4. Loop / Iteration Flowchart: Sum of First N Natural Numbers (1 + 2 + ... + N) */
export const LoopFlowchartSvg = () => (
  <svg
    viewBox="0 0 740 520"
    className="w-full h-auto max-w-3xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Loop Flowchart to Compute the Sum of First N Natural Numbers"
  >
    <defs>
      <marker id="loop-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
      </marker>
      <marker id="loop-arrow-yes" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
      </marker>
      <marker id="loop-arrow-no" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c" />
      </marker>
    </defs>

    <rect x="0" y="0" width="740" height="520" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="370" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Loop Flowchart: Sum of First N Natural Numbers (1 + 2 + ... + N)
    </text>

    {/* START */}
    <rect x="230" y="44" width="140" height="36" rx="18" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
    <text x="300" y="67" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1e3a8a">
      START
    </text>
    <line x1="300" y1="80" x2="300" y2="100" stroke="#334155" strokeWidth="2.2" markerEnd="url(#loop-arrow)" />

    {/* INPUT N */}
    <polygon points="225,104 395,104 375,146 205,146" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
    <text x="300" y="130" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="700" fill="#0c4a6e">
      Input N
    </text>
    <line x1="300" y1="146" x2="300" y2="168" stroke="#334155" strokeWidth="2.2" markerEnd="url(#loop-arrow)" />

    {/* INITIALIZE */}
    <rect x="205" y="172" width="190" height="44" rx="6" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
    <text x="300" y="199" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="700" fill="#4c1d95">
      i = 1, Sum = 0
    </text>
    <line x1="300" y1="216" x2="300" y2="242" stroke="#334155" strokeWidth="2.2" markerEnd="url(#loop-arrow)" />

    {/* DECISION: i <= N ? */}
    <polygon points="300,246 400,290 300,334 200,290" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
    <text x="300" y="295" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="800" fill="#92400e">
      Is i &lt;= N?
    </text>

    {/* YES -> Loop Body */}
    <line x1="300" y1="334" x2="300" y2="376" stroke="#15803d" strokeWidth="2.4" markerEnd="url(#loop-arrow-yes)" />
    <rect x="310" y="344" width="42" height="20" rx="6" fill="#dcfce7" stroke="#86efac" />
    <text x="331" y="358" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#15803d">
      YES
    </text>

    <rect x="195" y="380" width="210" height="58" rx="6" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
    <text x="300" y="404" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="700" fill="#4c1d95">
      Sum = Sum + i
    </text>
    <text x="300" y="425" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="700" fill="#4c1d95">
      i = i + 1
    </text>

    {/* Loop Feedback Arrow back to above Decision */}
    <polyline
      points="195,409 102,409 102,232 294,232"
      fill="none"
      stroke="#15803d"
      strokeWidth="2.4"
      markerEnd="url(#loop-arrow-yes)"
    />
    <text x="92" y="325" textAnchor="end" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#15803d">
      Repeat
    </text>
    <text x="92" y="340" textAnchor="end" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#15803d">
      Loop
    </text>

    {/* NO -> Print Sum -> STOP */}
    <polyline points="400,290 570,290 570,350" fill="none" stroke="#be123c" strokeWidth="2.4" markerEnd="url(#loop-arrow-no)" />
    <rect x="462" y="268" width="40" height="20" rx="6" fill="#ffe4e6" stroke="#fda4af" />
    <text x="482" y="282" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#be123c">
      NO
    </text>

    <polygon points="500,354 660,354 640,400 480,400" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
    <text x="570" y="382" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="700" fill="#0c4a6e">
      Print Sum
    </text>
    <line x1="570" y1="400" x2="570" y2="438" stroke="#334155" strokeWidth="2.2" markerEnd="url(#loop-arrow)" />

    <rect x="500" y="442" width="140" height="38" rx="19" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
    <text x="570" y="466" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#1e3a8a">
      STOP
    </text>
  </svg>
);