import React from 'react';

/* ============================================================================
   1. BIG-O GROWTH RATE HIERARCHY CHART (O(1) TO O(2^n))
   ============================================================================ */
export const BigOGrowthCurvesSvg = () => (
  <svg
    viewBox="0 0 820 340"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Asymptotic Time Complexity Growth Rate Curves from O(1) to O(2^n)"
  >
    <defs>
      <marker id="axis-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
      </marker>
    </defs>

    {/* Background Card */}
    <rect x="6" y="6" width="808" height="328" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />

    {/* Shaded Performance Zones */}
    <path d="M 74 282 L 74 36 L 235 36 L 235 282 Z" fill="#fff1f2" opacity="0.55" />
    <path d="M 235 282 L 235 36 L 455 36 L 455 282 Z" fill="#fffbeb" opacity="0.45" />
    <path d="M 455 282 L 455 36 L 690 36 L 690 282 Z" fill="#ecfdf5" opacity="0.45" />

    <text x="155" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
      Intractable / Slow
    </text>
    <text x="345" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b45309">
      Polynomial / Fair
    </text>
    <text x="572" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">
      Scalable / Optimal
    </text>

    {/* Subtle Grid Lines */}
    {[90, 140, 190, 240].map((y) => (
      <line key={y} x1="74" y1={y} x2="690" y2={y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
    ))}

    {/* Axes */}
    <line x1="74" y1="282" x2="704" y2="282" stroke="#334155" strokeWidth="2.2" markerEnd="url(#axis-arr)" />
    <line x1="74" y1="282" x2="74" y2="26" stroke="#334155" strokeWidth="2.2" markerEnd="url(#axis-arr)" />
    <text x="390" y="314" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
      Input Size (n) →
    </text>
    <text x="32" y="158" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" transform="rotate(-90 32 158)">
      Operations T(n) →
    </text>

    {/* Curves */}
    {/* O(n!) */}
    <path d="M 74 282 Q 112 276 132 38" fill="none" stroke="#9f1239" strokeWidth="2.6" />
    <text x="140" y="76" fontSize="11" fontWeight="800" fill="#9f1239" fontFamily="monospace">O(n!)</text>

    {/* O(2^n) */}
    <path d="M 74 282 Q 158 272 204 38" fill="none" stroke="#dc2626" strokeWidth="2.6" />
    <text x="210" y="92" fontSize="11" fontWeight="800" fill="#dc2626" fontFamily="monospace">O(2ⁿ)</text>

    {/* O(n^2) */}
    <path d="M 74 282 Q 212 252 325 38" fill="none" stroke="#ea580c" strokeWidth="2.6" />
    <text x="332" y="78" fontSize="11" fontWeight="800" fill="#ea580c" fontFamily="monospace">O(n²)</text>

    {/* O(n log n) */}
    <path d="M 74 282 Q 280 226 490 66" fill="none" stroke="#d97706" strokeWidth="2.6" />
    <text x="498" y="76" fontSize="11" fontWeight="800" fill="#b45309" fontFamily="monospace">O(n log n)</text>

    {/* O(n) */}
    <line x1="74" y1="282" x2="660" y2="128" stroke="#2563eb" strokeWidth="2.6" />
    <text x="668" y="132" fontSize="11.5" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">O(n)</text>

    {/* O(sqrt(n)) */}
    <path d="M 74 282 Q 240 218 660 198" fill="none" stroke="#7c3aed" strokeWidth="2.4" strokeDasharray="6 3" />
    <text x="668" y="202" fontSize="11.5" fontWeight="800" fill="#6d28d9" fontFamily="monospace">O(√n)</text>

    {/* O(log n) */}
    <path d="M 74 282 Q 160 242 660 242" fill="none" stroke="#059669" strokeWidth="2.6" />
    <text x="668" y="246" fontSize="11.5" fontWeight="800" fill="#047857" fontFamily="monospace">O(log n)</text>

    {/* O(1) */}
    <line x1="74" y1="268" x2="660" y2="268" stroke="#0f766e" strokeWidth="2.6" />
    <text x="668" y="272" fontSize="11.5" fontWeight="800" fill="#0f766e" fontFamily="monospace">O(1)</text>
  </svg>
);

/* ============================================================================
   2. ASYMPTOTIC NOTATIONS: BIG-O, BIG-OMEGA & BIG-THETA VISUALIZED
   ============================================================================ */
export const AsymptoticNotationsSvg = () => (
  <svg
    viewBox="0 0 820 225"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Visual Definitions of Big-O Upper Bound, Big-Omega Lower Bound, and Big-Theta Tight Bound"
  >
    {/* Panel 1: Big-O */}
    <rect x="8" y="8" width="258" height="209" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="137" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
      Big-O: Upper Bound (Worst)
    </text>
    <line x1="34" y1="176" x2="246" y2="176" stroke="#475569" strokeWidth="1.8" />
    <line x1="34" y1="176" x2="34" y2="48" stroke="#475569" strokeWidth="1.8" />
    {/* c*g(n) above T(n) after n0 */}
    <path d="M 34 156 Q 115 128 240 56" fill="none" stroke="#1d4ed8" strokeWidth="2.4" />
    <path d="M 34 134 Q 108 134 148 118 T 240 94" fill="none" stroke="#dc2626" strokeWidth="2.4" />
    {/* n0 vertical dashed */}
    <line x1="112" y1="176" x2="112" y2="128" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />
    <text x="112" y="191" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">n₀</text>
    <text x="206" y="64" fontSize="10" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">c·g(n)</text>
    <text x="210" y="114" fontSize="10" fontWeight="800" fill="#dc2626" fontFamily="monospace">T(n)</text>
    <text x="137" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e40af">
      T(n) ≤ c·g(n) for all n ≥ n₀
    </text>

    {/* Panel 2: Big-Omega */}
    <rect x="281" y="8" width="258" height="209" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
      Big-Ω: Lower Bound (Best)
    </text>
    <line x1="307" y1="176" x2="519" y2="176" stroke="#475569" strokeWidth="1.8" />
    <line x1="307" y1="176" x2="307" y2="48" stroke="#475569" strokeWidth="1.8" />
    {/* T(n) above c*g(n) after n0 */}
    <path d="M 307 162 Q 392 126 513 56" fill="none" stroke="#dc2626" strokeWidth="2.4" />
    <path d="M 307 136 Q 388 142 513 116" fill="none" stroke="#059669" strokeWidth="2.4" />
    <line x1="378" y1="176" x2="378" y2="132" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />
    <text x="378" y="191" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">n₀</text>
    <text x="480" y="66" fontSize="10" fontWeight="800" fill="#dc2626" fontFamily="monospace">T(n)</text>
    <text x="478" y="136" fontSize="10" fontWeight="800" fill="#047857" fontFamily="monospace">c·g(n)</text>
    <text x="410" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">
      T(n) ≥ c·g(n) for all n ≥ n₀
    </text>

    {/* Panel 3: Big-Theta */}
    <rect x="554" y="8" width="258" height="209" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="683" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5b21b6">
      Big-Θ: Tight Bound (Exact)
    </text>
    <line x1="580" y1="176" x2="792" y2="176" stroke="#475569" strokeWidth="1.8" />
    <line x1="580" y1="176" x2="580" y2="48" stroke="#475569" strokeWidth="1.8" />
    {/* c2*g(n) upper, T(n) sandwiched, c1*g(n) lower */}
    <path d="M 580 156 Q 665 112 786 52" fill="none" stroke="#6d28d9" strokeWidth="2.2" />
    <path d="M 580 144 Q 655 128 698 112 T 786 84" fill="none" stroke="#dc2626" strokeWidth="2.5" />
    <path d="M 580 166 Q 668 144 786 118" fill="none" stroke="#6d28d9" strokeWidth="2.2" />
    <line x1="650" y1="176" x2="650" y2="122" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />
    <text x="650" y="191" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">n₀</text>
    <text x="748" y="56" fontSize="9.8" fontWeight="800" fill="#6d28d9" fontFamily="monospace">c₂g(n)</text>
    <text x="756" y="98" fontSize="9.8" fontWeight="800" fill="#dc2626" fontFamily="monospace">T(n)</text>
    <text x="748" y="136" fontSize="9.8" fontWeight="800" fill="#6d28d9" fontFamily="monospace">c₁g(n)</text>
    <text x="683" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5b21b6">
      c₁g(n) ≤ T(n) ≤ c₂g(n) (n ≥ n₀)
    </text>
  </svg>
);

/* ============================================================================
   3. INTEGRAL BOUNDING OF SUMMATIONS (RIEMANN RECTANGLES VS CONTINUOUS CURVE)
   ============================================================================ */
export const IntegralBoundsSvg = () => {
  const incHeights = [18, 36, 58, 86, 118]; // f(x) increasing (e.g. x^p or log x)
  const decHeights = [122, 68, 46, 35, 28]; // f(x) decreasing (e.g. 1/x Harmonic)

  return (
    <svg
      viewBox="0 0 820 250"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Bounding Discrete Loop Summations Using Continuous Integrals for Increasing and Decreasing Functions"
    >
      {/* Left: Monotonically Increasing f(x) */}
      <rect x="8" y="8" width="394" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="205" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
        Increasing f(x) (e.g., √x, x², log x)
      </text>

      {/* Axes */}
      <line x1="48" y1="194" x2="374" y2="194" stroke="#334155" strokeWidth="1.8" />
      <line x1="48" y1="194" x2="48" y2="48" stroke="#334155" strokeWidth="1.8" />

      {/* Right-endpoint Riemann Rectangles representing Σ f(i) */}
      {incHeights.map((h, idx) => {
        const x = 66 + idx * 54;
        return (
          <g key={`inc-${idx}`}>
            <rect
              x={x}
              y={194 - h}
              width="54"
              height={h}
              fill="#3b82f6"
              fillOpacity="0.18"
              stroke="#1d4ed8"
              strokeWidth="1.5"
            />
            <text x={x + 27} y="209" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
              {idx + 1}
            </text>
          </g>
        );
      })}

      {/* Smooth curve y = f(x) passing through top-right corners */}
      <path
        d="M 66 190 Q 200 156 336 76"
        fill="none"
        stroke="#dc2626"
        strokeWidth="2.5"
      />
      <text x="342" y="74" fontSize="11" fontWeight="800" fill="#dc2626" fontFamily="monospace">f(x)</text>

      <rect x="26" y="216" width="358" height="20" rx="5" fill="#dbeafe" />
      <text x="205" y="230" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
        ∫₀ⁿ f(x)dx  ≤  Σᵢ₌₁ⁿ f(i)  ≤  ∫₁ⁿ⁺¹ f(x)dx
      </text>

      {/* Right: Monotonically Decreasing f(x) = 1/x (Harmonic Series!) */}
      <rect x="418" y="8" width="394" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="615" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
        Decreasing f(x) = 1/x (Harmonic Series Hₙ)
      </text>

      <line x1="458" y1="194" x2="784" y2="194" stroke="#334155" strokeWidth="1.8" />
      <line x1="458" y1="194" x2="458" y2="48" stroke="#334155" strokeWidth="1.8" />

      {/* Left-endpoint rectangles representing 1 + 1/2 + 1/3 + ... */}
      {decHeights.map((h, idx) => {
        const x = 476 + idx * 54;
        return (
          <g key={`dec-${idx}`}>
            <rect
              x={x}
              y={194 - h}
              width="54"
              height={h}
              fill="#10b981"
              fillOpacity="0.18"
              stroke="#059669"
              strokeWidth="1.5"
            />
            <text x={x + 27} y="209" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
              1/{idx + 1}
            </text>
          </g>
        );
      })}

      {/* Smooth 1/x hyperbola */}
      <path
        d="M 476 72 Q 528 136 584 150 T 746 168"
        fill="none"
        stroke="#dc2626"
        strokeWidth="2.5"
      />
      <text x="748" y="156" fontSize="11" fontWeight="800" fill="#dc2626" fontFamily="monospace">1/x</text>

      <rect x="436" y="216" width="358" height="20" rx="5" fill="#d1fae5" />
      <text x="615" y="230" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#065f46" fontFamily="monospace">
        ln(n+1)  ≤  Σᵢ₌₁ⁿ (1/i)  ≤  1 + ln(n)  ⇒  Θ(log n)
      </text>
    </svg>
  );
};

/* ============================================================================
   4. EXPRESSION TREE -> PREFIX / INFIX / POSTFIX & STACK EVALUATION PIPELINE
   ============================================================================ */
export const ExpressionTreeStackSvg = () => (
  <svg
    viewBox="0 0 820 260"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Expression Tree Mapping to Prefix, Infix, and Postfix Notations Alongside Stack Evaluation"
  >
    {/* Left Panel: Expression Tree */}
    <rect x="8" y="8" width="408" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="212" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Expression Tree for (A + B) * (C − D)
    </text>

    {/* Tree Edges */}
    <line x1="212" y1="68" x2="128" y2="118" stroke="#64748b" strokeWidth="2.2" />
    <line x1="212" y1="68" x2="296" y2="118" stroke="#64748b" strokeWidth="2.2" />
    <line x1="128" y1="118" x2="82" y2="174" stroke="#64748b" strokeWidth="2" />
    <line x1="128" y1="118" x2="174" y2="174" stroke="#64748b" strokeWidth="2" />
    <line x1="296" y1="118" x2="250" y2="174" stroke="#64748b" strokeWidth="2" />
    <line x1="296" y1="118" x2="342" y2="174" stroke="#64748b" strokeWidth="2" />

    {/* Operator Nodes */}
    <circle cx="212" cy="68" r="20" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
    <text x="212" y="75" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff">*</text>

    <circle cx="128" cy="118" r="19" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
    <text x="128" y="124" textAnchor="middle" fontSize="17" fontWeight="800" fill="#ffffff">+</text>

    <circle cx="296" cy="118" r="19" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
    <text x="296" y="124" textAnchor="middle" fontSize="17" fontWeight="800" fill="#ffffff">−</text>

    {/* Operand Leaves */}
    {[
      { x: 82, lbl: 'A' },
      { x: 174, lbl: 'B' },
      { x: 250, lbl: 'C' },
      { x: 342, lbl: 'D' },
    ].map((leaf) => (
      <g key={leaf.lbl}>
        <circle cx={leaf.x} cy="174" r="18" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <text x={leaf.x} y="180" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46" fontFamily="monospace">
          {leaf.lbl}
        </text>
      </g>
    ))}

    {/* Traversal Legend Strip */}
    <rect x="22" y="204" width="380" height="38" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
    <text x="36" y="220" fontSize="10.2" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      Prefix (Preorder): * + A B - C D
    </text>
    <text x="36" y="235" fontSize="10.2" fontWeight="800" fill="#065f46" fontFamily="monospace">
      Postfix (Postorder): A B + C D - *
    </text>

    {/* Right Panel: Stack Evaluation Order Rule (Crucial op1 vs op2 Trap!) */}
    <rect x="430" y="8" width="382" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="621" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400e">
      Postfix Stack Evaluation: Evaluate &quot;8 3 -&quot;
    </text>

    {/* Stack Box */}
    <path d="M 468 72 L 468 188 L 548 188 L 548 72" fill="none" stroke="#334155" strokeWidth="2.6" />
    <rect x="474" y="144" width="68" height="38" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
    <text x="508" y="168" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">8</text>

    <rect x="474" y="98" width="68" height="38" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
    <text x="508" y="122" textAnchor="middle" fontSize="16" fontWeight="800" fill="#92400e" fontFamily="monospace">3</text>

    <text x="508" y="64" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#475569">TOP</text>
    <text x="508" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">Stack after 8, 3</text>

    {/* Pop labels */}
    <text x="562" y="116" fontSize="11" fontWeight="800" fill="#b45309" fontFamily="monospace">← 1st pop = op2 (3)</text>
    <text x="562" y="162" fontSize="11" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">← 2nd pop = op1 (8)</text>

    {/* Formula box */}
    <rect x="564" y="182" width="230" height="56" rx="9" fill="#fff1f2" stroke="#f43f5e" strokeWidth="1.5" />
    <text x="679" y="203" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9f1239" fontFamily="monospace">
      Compute: op1 − op2
    </text>
    <text x="679" y="223" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46" fontFamily="monospace">
      8 − 3 = 5  (NOT 3 − 8!)
    </text>
  </svg>
);