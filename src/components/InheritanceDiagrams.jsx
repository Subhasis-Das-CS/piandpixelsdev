import React from 'react';

const CLASS_FILL = '#eff6ff';
const CLASS_STROKE = '#1d4ed8';
const CHILD_FILL = '#ecfdf5';
const CHILD_STROKE = '#059669';
const IFACE_FILL = '#f5f3ff';
const IFACE_STROKE = '#7c3aed';

/* ============================================================================
   1. ALL 5 TYPES OF INHERITANCE + THE DIAMOND PROBLEM (UML CLASS DIAGRAMS)
   ============================================================================ */
export const FiveInheritanceTypesSvg = () => (
  <svg
    viewBox="0 0 820 390"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="UML Class Diagrams of Single, Multilevel, Hierarchical, Hybrid, and Multiple Inheritance with the Diamond Problem"
  >
    <defs>
      {/* Standard UML hollow-triangle inheritance arrowhead pointing to superclass */}
      <marker id="uml-inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto">
        <path d="M 1 1 L 11 6 L 1 11 Z" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.6" />
      </marker>
      <marker id="uml-impl" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto">
        <path d="M 1 1 L 11 6 L 1 11 Z" fill="#ffffff" stroke="#7c3aed" strokeWidth="1.6" />
      </marker>
    </defs>

    {/* 1. Single Inheritance */}
    <rect x="8" y="8" width="256" height="176" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
    <text x="136" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
      1. Single Inheritance
    </text>
    <rect x="86" y="46" width="100" height="34" rx="7" fill={CLASS_FILL} stroke={CLASS_STROKE} strokeWidth="1.8" />
    <text x="136" y="67" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">Parent (A)</text>
    <line x1="136" y1="126" x2="136" y2="83" stroke="#1e3a8a" strokeWidth="1.8" markerEnd="url(#uml-inh)" />
    <rect x="86" y="126" width="100" height="34" rx="7" fill={CHILD_FILL} stroke={CHILD_STROKE} strokeWidth="1.8" />
    <text x="136" y="147" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">Child (B)</text>

    {/* 2. Multilevel Inheritance */}
    <rect x="282" y="8" width="256" height="176" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
    <text x="410" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
      2. Multilevel Inheritance
    </text>
    <rect x="352" y="40" width="116" height="28" rx="6" fill={CLASS_FILL} stroke={CLASS_STROKE} strokeWidth="1.8" />
    <text x="410" y="58" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a">Grandparent (A)</text>
    <line x1="410" y1="92" x2="410" y2="71" stroke="#1e3a8a" strokeWidth="1.8" markerEnd="url(#uml-inh)" />
    <rect x="352" y="92" width="116" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
    <text x="410" y="110" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">Parent (B)</text>
    <line x1="410" y1="144" x2="410" y2="123" stroke="#1e3a8a" strokeWidth="1.8" markerEnd="url(#uml-inh)" />
    <rect x="352" y="144" width="116" height="28" rx="6" fill={CHILD_FILL} stroke={CHILD_STROKE} strokeWidth="1.8" />
    <text x="410" y="162" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">Child (C)</text>

    {/* 3. Hierarchical Inheritance */}
    <rect x="556" y="8" width="256" height="176" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
    <text x="684" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
      3. Hierarchical Inheritance
    </text>
    <rect x="634" y="46" width="100" height="32" rx="7" fill={CLASS_FILL} stroke={CLASS_STROKE} strokeWidth="1.8" />
    <text x="684" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">Parent (A)</text>

    <line x1="616" y1="126" x2="664" y2="81" stroke="#1e3a8a" strokeWidth="1.8" markerEnd="url(#uml-inh)" />
    <line x1="752" y1="126" x2="704" y2="81" stroke="#1e3a8a" strokeWidth="1.8" markerEnd="url(#uml-inh)" />

    <rect x="574" y="126" width="84" height="32" rx="7" fill={CHILD_FILL} stroke={CHILD_STROKE} strokeWidth="1.8" />
    <text x="616" y="146" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">Child B</text>
    <rect x="710" y="126" width="84" height="32" rx="7" fill={CHILD_FILL} stroke={CHILD_STROKE} strokeWidth="1.8" />
    <text x="752" y="146" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">Child C</text>

    {/* 4. Diamond Problem (Why Java Disallows Multiple Class Inheritance) */}
    <rect x="8" y="198" width="396" height="184" rx="12" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.6" />
    <text x="206" y="220" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9f1239">
      4. Multiple / Hybrid Classes — Diamond Problem (NOT Allowed!)
    </text>

    <rect x="160" y="232" width="92" height="26" rx="6" fill="#ffffff" stroke="#be123c" strokeWidth="1.6" />
    <text x="206" y="249" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9f1239">Class A</text>

    <line x1="128" y1="284" x2="184" y2="260" stroke="#be123c" strokeWidth="1.6" markerEnd="url(#uml-inh)" />
    <line x1="284" y1="284" x2="228" y2="260" stroke="#be123c" strokeWidth="1.6" markerEnd="url(#uml-inh)" />

    <rect x="82" y="284" width="92" height="26" rx="6" fill="#ffffff" stroke="#be123c" strokeWidth="1.6" />
    <text x="128" y="301" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239">B (show())</text>
    <rect x="238" y="284" width="92" height="26" rx="6" fill="#ffffff" stroke="#be123c" strokeWidth="1.6" />
    <text x="284" y="301" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239">C (show())</text>

    <line x1="184" y1="336" x2="138" y2="312" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
    <line x1="228" y1="336" x2="274" y2="312" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
    <text x="206" y="328" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">
      ✗ Ambiguous!
    </text>

    <rect x="148" y="338" width="116" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
    <text x="206" y="356" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991b1b">Class D (Error)</text>

    {/* 5. Multiple Inheritance in Java via Interfaces */}
    <rect x="416" y="198" width="396" height="184" rx="12" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.6" />
    <text x="614" y="220" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5b21b6">
      5. Java’s Solution: Multiple Inheritance via Interfaces (✓ Valid!)
    </text>

    <rect x="448" y="242" width="144" height="40" rx="7" fill="#ffffff" stroke={IFACE_STROKE} strokeWidth="1.8" strokeDasharray="5 3" />
    <text x="520" y="258" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7c3aed">&lt;&lt;interface&gt;&gt;</text>
    <text x="520" y="274" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4c1d95">Printable</text>

    <rect x="636" y="242" width="144" height="40" rx="7" fill="#ffffff" stroke={IFACE_STROKE} strokeWidth="1.8" strokeDasharray="5 3" />
    <text x="708" y="258" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7c3aed">&lt;&lt;interface&gt;&gt;</text>
    <text x="708" y="274" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4c1d95">Scannable</text>

    <line x1="582" y1="326" x2="532" y2="285" stroke={IFACE_STROKE} strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#uml-impl)" />
    <line x1="646" y1="326" x2="696" y2="285" stroke={IFACE_STROKE} strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#uml-impl)" />
    <text x="614" y="313" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6d28d9">
      implements
    </text>

    <rect x="520" y="328" width="188" height="38" rx="8" fill={CHILD_FILL} stroke={CHILD_STROKE} strokeWidth="2" />
    <text x="614" y="346" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">class SmartPrinter</text>
    <text x="614" y="360" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">Provides single clear body ✓</text>
  </svg>
);

/* ============================================================================
   2. CONSTRUCTOR CHAINING & super() EXECUTION ORDER (TOP-DOWN)
   ============================================================================ */
export const ConstructorChainingSvg = () => (
  <svg
    viewBox="0 0 800 250"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Java Constructor Chaining Execution Timeline Using super()"
  >
    <defs>
      <marker id="ch-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
      <marker id="ch-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
    </defs>

    <rect x="8" y="8" width="784" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="400" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
      new Manager(&quot;Riya&quot;, 60000, 10000) — Call Stack Walks UP, Bodies Execute TOP-DOWN!
    </text>

    {/* 3 Class Boxes */}
    <rect x="44" y="84" width="206" height="86" rx="10" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2" />
    <text x="147" y="108" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">1. Object()</text>
    <text x="147" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">Root superclass</text>
    <rect x="74" y="140" width="146" height="20" rx="5" fill="#d1fae5" />
    <text x="147" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065f46">Runs Body FIRST ✓</text>

    <rect x="298" y="84" width="206" height="86" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
    <text x="401" y="108" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369a1">2. Employee(n, s)</text>
    <text x="401" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">Initializes name &amp; salary</text>
    <rect x="328" y="140" width="146" height="20" rx="5" fill="#d1fae5" />
    <text x="401" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065f46">Runs Body SECOND ✓</text>

    <rect x="552" y="84" width="206" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="655" y="108" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">3. Manager(n, s, b)</text>
    <text x="655" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">Calls super(n, s), sets bonus</text>
    <rect x="582" y="140" width="146" height="20" rx="5" fill="#d1fae5" />
    <text x="655" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065f46">Runs Body LAST ✓</text>

    {/* Top Arrows: super() calls going right-to-left */}
    <path d="M 655 84 Q 528 46 408 82" fill="none" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#ch-blue)" />
    <text x="530" y="59" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">
      super(n, s) (Line 1!)
    </text>

    <path d="M 394 84 Q 274 46 154 82" fill="none" stroke="#1d4ed8" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#ch-blue)" />
    <text x="274" y="59" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">
      implicit super()
    </text>

    {/* Bottom Arrows: Execution returns left-to-right */}
    <path d="M 154 172 Q 274 210 394 174" fill="none" stroke="#059669" strokeWidth="2.2" markerEnd="url(#ch-green)" />
    <text x="274" y="205" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      1. Parent initializes first
    </text>

    <path d="M 408 172 Q 528 210 648 174" fill="none" stroke="#059669" strokeWidth="2.2" markerEnd="url(#ch-green)" />
    <text x="530" y="205" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      2. Child initializes after
    </text>

    <text x="400" y="230" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
      Rule: super(...) MUST be the VERY FIRST statement inside a subclass constructor.
    </text>
  </svg>
);

/* ============================================================================
   3. ACCESS SPECIFIER VISIBILITY RINGS (private < default < protected < public)
   ============================================================================ */
export const AccessVisibilitySvg = () => (
  <svg
    viewBox="0 0 800 265"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Concentric Scope Diagram of Java Access Specifiers: private, default, protected, and public"
  >
    {/* Outer Ring: public */}
    <rect x="14" y="12" width="772" height="240" rx="18" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="34" y="36" fontSize="13" fontWeight="800" fill="#065f46" fontFamily="monospace">public</text>
    <text x="768" y="36" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#047857">
      Everywhere (Any class in any package)
    </text>

    {/* Ring 2: protected */}
    <rect x="44" y="50" width="712" height="186" rx="16" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2" />
    <text x="64" y="74" fontSize="13" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">protected</text>
    <text x="738" y="74" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
      Same package + Subclasses in OTHER packages (Inheritance!)
    </text>

    {/* Ring 3: default (package-private) */}
    <rect x="76" y="88" width="648" height="132" rx="14" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
    <text x="96" y="112" fontSize="13" fontWeight="800" fill="#92400e" fontFamily="monospace">default (no modifier)</text>
    <text x="706" y="112" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#b45309">
      Same package ONLY (package-private)
    </text>

    {/* Innermost Core: private */}
    <rect x="114" y="128" width="572" height="74" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.2" />
    <text x="400" y="158" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9f1239" fontFamily="monospace">
      private (Most Restricted)
    </text>
    <text x="400" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#be123c">
      Same Class ONLY — NOT directly accessible in subclasses (access via getters/super methods)
    </text>
  </svg>
);

/* ============================================================================
   4. COMPILE-TIME (OVERLOADING) VS RUN-TIME POLYMORPHISM (DYNAMIC DISPATCH)
   ============================================================================ */
export const PolymorphismDispatchSvg = () => (
  <svg
    viewBox="0 0 820 245"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Compile-Time Overloading vs Run-Time Dynamic Method Dispatch"
  >
    <defs>
      <marker id="poly-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
      <marker id="poly-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
    </defs>

    {/* Left: Compile-Time Polymorphism */}
    <rect x="8" y="8" width="388" height="229" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="8" y="8" width="388" height="34" rx="14" fill="#1e3a8a" />
    <rect x="8" y="26" width="388" height="16" fill="#1e3a8a" />
    <text x="202" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
      Compile-Time Polymorphism (Method Overloading)
    </text>

    <rect x="26" y="96" width="114" height="58" rx="8" fill="#0f172a" />
    <text x="83" y="121" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">area(...)</text>
    <text x="83" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#93c5fd">Resolved by javac</text>

    <line x1="140" y1="112" x2="196" y2="82" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#poly-arr)" />
    <line x1="140" y1="125" x2="196" y2="125" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#poly-arr)" />
    <line x1="140" y1="138" x2="196" y2="168" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#poly-arr)" />

    {[
      { y: 62, sig: 'area(int s)', desc: 'Square' },
      { y: 108, sig: 'area(int l, int b)', desc: 'Rectangle' },
      { y: 154, sig: 'area(double r)', desc: 'Circle' },
    ].map((m) => (
      <g key={m.sig}>
        <rect x="202" y={m.y} width="176" height="34" rx="7" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
        <text x="290" y={m.y + 15} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
          {m.sig}
        </text>
        <text x="290" y={m.y + 28} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">
          {m.desc} (Same class)
        </text>
      </g>
    ))}

    <text x="202" y="218" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e40af">
      Early / Static Binding — Same name, DIFFERENT parameters
    </text>

    {/* Right: Run-Time Polymorphism */}
    <rect x="412" y="8" width="400" height="229" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="412" y="8" width="400" height="34" rx="14" fill="#065f46" />
    <rect x="412" y="26" width="400" height="16" fill="#065f46" />
    <text x="612" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
      Run-Time Polymorphism (Overriding &amp; Dynamic Dispatch)
    </text>

    {/* Superclass Reference */}
    <rect x="428" y="86" width="136" height="74" rx="8" fill="#0f172a" />
    <text x="496" y="109" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">Shape ref;</text>
    <text x="496" y="128" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6ee7b7" fontFamily="monospace">ref.draw();</text>
    <text x="496" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">Resolved by JVM</text>

    <line x1="564" y1="108" x2="622" y2="90" stroke="#059669" strokeWidth="2" markerEnd="url(#poly-grn)" />
    <line x1="564" y1="138" x2="622" y2="156" stroke="#059669" strokeWidth="2" markerEnd="url(#poly-grn)" />

    <rect x="628" y="64" width="166" height="48" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="711" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46" fontFamily="monospace">new Circle()</text>
    <text x="711" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">Runs Circle.draw()</text>

    <rect x="628" y="132" width="166" height="48" rx="8" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.8" />
    <text x="711" y="152" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4c1d95" fontFamily="monospace">new Square()</text>
    <text x="711" y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6d28d9">Runs Square.draw()</text>

    <text x="612" y="218" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">
      Late / Dynamic Binding — Decided by ACTUAL Heap Object!
    </text>
  </svg>
);