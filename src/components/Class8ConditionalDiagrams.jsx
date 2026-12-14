import React from 'react';

/* 1. Visual Control Flow: if-else vs if-else-if Ladder */
export const ConditionalFlowDiagramsSvg = () => (
  <svg
    viewBox="0 0 820 390"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Control flow comparison of Java if-else and if-else-if ladder"
  >
    <defs>
      <marker id="cf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
      </marker>
      <marker id="cf-yes" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
      </marker>
      <marker id="cf-no" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="390" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Java Decision Control: if-else vs. if-else-if Ladder
    </text>

    {/* LEFT PANEL: Simple if-else */}
    <g transform="translate(22, 48)">
      <rect width="340" height="320" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="170" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1d4ed8">
        Two-Way Branching (if-else)
      </text>

      <line x1="170" y1="38" x2="170" y2="62" stroke="#334155" strokeWidth="2" markerEnd="url(#cf-arr)" />

      {/* Condition Diamond */}
      <polygon points="170,66 250,104 170,142 90,104" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
      <text x="170" y="108" textAnchor="middle" fontFamily="monospace" fontSize="12.5" fontWeight="800" fill="#92400e">
        condition?
      </text>

      {/* True Path */}
      <polyline points="90,104 68,104 68,176" fill="none" stroke="#15803d" strokeWidth="2.2" markerEnd="url(#cf-yes)" />
      <text x="78" y="96" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="800" fill="#15803d">
        TRUE
      </text>
      <rect x="18" y="180" width="110" height="48" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
      <text x="73" y="202" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#14532d">
        if Block
      </text>
      <text x="73" y="218" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#166534">
        runs if true
      </text>

      {/* False Path */}
      <polyline points="250,104 272,104 272,176" fill="none" stroke="#be123c" strokeWidth="2.2" markerEnd="url(#cf-no)" />
      <text x="266" y="96" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="800" fill="#be123c">
        FALSE
      </text>
      <rect x="212" y="180" width="110" height="48" rx="8" fill="#ffe4e6" stroke="#be123c" strokeWidth="2" />
      <text x="267" y="202" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#881337">
        else Block
      </text>
      <text x="267" y="218" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#9f1239">
        runs if false
      </text>

      {/* Merge */}
      <polyline points="73,228 73,262 170,262" fill="none" stroke="#334155" strokeWidth="2" />
      <polyline points="267,228 267,262 170,262" fill="none" stroke="#334155" strokeWidth="2" />
      <line x1="170" y1="262" x2="170" y2="282" stroke="#334155" strokeWidth="2" markerEnd="url(#cf-arr)" />
      <rect x="92" y="286" width="156" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd" />
      <text x="170" y="302" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#1e3a8a">
        Next Statement After if
      </text>
    </g>

    {/* RIGHT PANEL: if-else-if Ladder */}
    <g transform="translate(382, 48)">
      <rect width="416" height="320" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="208" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1d4ed8">
        Multi-Way Ladder (if — else if — else)
      </text>

      {/* Cond 1 */}
      <polygon points="100,46 168,72 100,98 32,72" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="100" y="76" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="800" fill="#92400e">
        Cond 1?
      </text>
      <line x1="168" y1="72" x2="226" y2="72" stroke="#15803d" strokeWidth="2" markerEnd="url(#cf-yes)" />
      <text x="195" y="65" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#15803d">
        TRUE
      </text>
      <rect x="232" y="54" width="128" height="36" rx="7" fill="#dcfce7" stroke="#15803d" strokeWidth="1.8" />
      <text x="296" y="76" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#14532d">
        Block 1 → Exit
      </text>

      {/* FALSE to Cond 2 */}
      <line x1="100" y1="98" x2="100" y2="122" stroke="#be123c" strokeWidth="2" markerEnd="url(#cf-no)" />
      <text x="122" y="114" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#be123c">
        FALSE
      </text>

      {/* Cond 2 */}
      <polygon points="100,126 168,152 100,178 32,152" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="100" y="156" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="800" fill="#92400e">
        Cond 2?
      </text>
      <line x1="168" y1="152" x2="226" y2="152" stroke="#15803d" strokeWidth="2" markerEnd="url(#cf-yes)" />
      <text x="195" y="145" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#15803d">
        TRUE
      </text>
      <rect x="232" y="134" width="128" height="36" rx="7" fill="#dcfce7" stroke="#15803d" strokeWidth="1.8" />
      <text x="296" y="156" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#14532d">
        Block 2 → Exit
      </text>

      {/* FALSE to Default else */}
      <line x1="100" y1="178" x2="100" y2="210" stroke="#be123c" strokeWidth="2" markerEnd="url(#cf-no)" />
      <text x="122" y="198" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#be123c">
        FALSE
      </text>

      <rect x="34" y="214" width="132" height="40" rx="7" fill="#ffe4e6" stroke="#be123c" strokeWidth="1.8" />
      <text x="100" y="232" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#881337">
        Final else Block
      </text>
      <text x="100" y="246" textAnchor="middle" fontFamily="sans-serif" fontSize="9.5" fill="#9f1239">
        if all above fail
      </text>

      {/* Exit Bus on Right */}
      <polyline points="360,72 388,72 388,298 290,298" fill="none" stroke="#334155" strokeWidth="1.8" markerEnd="url(#cf-arr)" />
      <line x1="360" y1="152" x2="388" y2="152" stroke="#334155" strokeWidth="1.8" />
      <polyline points="100,254 100,298 134,298" fill="none" stroke="#334155" strokeWidth="1.8" markerEnd="url(#cf-arr)" />

      <rect x="138" y="284" width="148" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd" />
      <text x="212" y="301" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#1e3a8a">
        Only ONE Block Runs!
      </text>
    </g>
  </svg>
);

/* 2. switch-case Execution: With break vs Fall-Through (Missing break) */
export const SwitchFallThroughSvg = () => (
  <svg
    viewBox="0 0 820 330"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Comparison of Java switch-case with break versus fall-through without break"
  >
    <defs>
      <marker id="sw-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
      </marker>
      <marker id="sw-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="330" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      switch-case Behavior (When choice = 2): Normal break vs. Fall-Through
    </text>

    {/* LEFT: WITH BREAK */}
    <g transform="translate(24, 48)">
      <rect width="374" height="260" rx="12" fill="#ffffff" stroke="#86efac" strokeWidth="2" />
      <text x="187" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#15803d">
        With break (Normal Execution)
      </text>

      <rect x="24" y="42" width="180" height="36" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="36" y="64" fontFamily="monospace" fontSize="12" fill="#64748b">
        case 1: print(&quot;A&quot;); break;
      </text>

      <rect x="24" y="90" width="180" height="44" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="2.2" />
      <text x="36" y="110" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#14532d">
        case 2: print(&quot;B&quot;);
      </text>
      <text x="36" y="126" fontFamily="monospace" fontSize="11.5" fontWeight="800" fill="#15803d">
        break;  ← exits switch!
      </text>

      <rect x="24" y="146" width="180" height="36" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="36" y="168" fontFamily="monospace" fontSize="12" fill="#64748b">
        case 3: print(&quot;C&quot;); break;
      </text>

      <rect x="24" y="194" width="180" height="36" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="36" y="216" fontFamily="monospace" fontSize="12" fill="#64748b">
        default: print(&quot;X&quot;);
      </text>

      {/* Exit arrow */}
      <polyline points="204,112 246,112 246,244 280,244" fill="none" stroke="#15803d" strokeWidth="2.4" markerEnd="url(#sw-green)" />
      <rect x="234" y="46" width="124" height="50" rx="8" fill="#dcfce7" stroke="#86efac" />
      <text x="296" y="67" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#14532d">
        Output Printed:
      </text>
      <text x="296" y="86" textAnchor="middle" fontFamily="monospace" fontSize="15" fontWeight="800" fill="#15803d">
        B
      </text>
      <text x="322" y="248" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#15803d">
        Exits
      </text>
    </g>

    {/* RIGHT: WITHOUT BREAK (FALL-THROUGH) */}
    <g transform="translate(422, 48)">
      <rect width="374" height="260" rx="12" fill="#ffffff" stroke="#fda4af" strokeWidth="2" />
      <text x="187" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#be123c">
        Without break (Fall-Through!)
      </text>

      <rect x="24" y="42" width="180" height="36" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="36" y="64" fontFamily="monospace" fontSize="12" fill="#64748b">
        case 1: print(&quot;A&quot;);
      </text>

      <rect x="24" y="90" width="180" height="38" rx="6" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.2" />
      <text x="36" y="114" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#881337">
        case 2: print(&quot;B&quot;);
      </text>

      <line x1="114" y1="128" x2="114" y2="142" stroke="#be123c" strokeWidth="2.4" markerEnd="url(#sw-red)" />

      <rect x="24" y="146" width="180" height="38" rx="6" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.2" />
      <text x="36" y="170" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#881337">
        case 3: print(&quot;C&quot;);
      </text>

      <line x1="114" y1="184" x2="114" y2="196" stroke="#be123c" strokeWidth="2.4" markerEnd="url(#sw-red)" />

      <rect x="24" y="200" width="180" height="38" rx="6" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.2" />
      <text x="36" y="224" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#881337">
        default: print(&quot;X&quot;);
      </text>

      <rect x="228" y="46" width="130" height="66" rx="8" fill="#ffe4e6" stroke="#fda4af" />
      <text x="293" y="67" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#881337">
        Output Printed:
      </text>
      <text x="293" y="88" textAnchor="middle" fontFamily="monospace" fontSize="15" fontWeight="800" fill="#be123c">
        BCX
      </text>
      <text x="293" y="104" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="#9f1239">
        Runs all cases below!
      </text>
    </g>
  </svg>
);