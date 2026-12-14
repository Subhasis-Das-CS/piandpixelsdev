import React from 'react';

/* 1. Java Compilation & Execution Pipeline (Source -> Bytecode -> JVM / WORA + JDK/JRE/JVM) */
export const JavaExecutionPipelineSvg = () => (
  <svg
    viewBox="0 0 820 380"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Java Compilation and WORA Execution Pipeline with JDK JRE JVM Hierarchy"
  >
    <defs>
      <marker id="jv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="380" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Java Code Execution Pipeline (WORA) &amp; JDK / JRE / JVM Architecture
    </text>

    {/* Top Pipeline Row */}
    {/* Source Code */}
    <g transform="translate(24, 52)">
      <rect width="150" height="82" rx="10" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
      <text x="75" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#1e3a8a">
        Source Code
      </text>
      <text x="75" y="48" textAnchor="middle" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#2563eb">
        Program.java
      </text>
      <text x="75" y="68" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#475569">
        Human-readable Java
      </text>
    </g>

    <line x1="174" y1="93" x2="210" y2="93" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#jv-arrow)" />

    {/* Compiler */}
    <g transform="translate(216, 52)">
      <rect width="136" height="82" rx="10" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.2" />
      <text x="68" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#4c1d95">
        Java Compiler
      </text>
      <text x="68" y="48" textAnchor="middle" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#6d28d9">
        javac
      </text>
      <text x="68" y="68" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#475569">
        Checks syntax errors
      </text>
    </g>

    <line x1="352" y1="93" x2="388" y2="93" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#jv-arrow)" />

    {/* Bytecode */}
    <g transform="translate(394, 52)">
      <rect width="150" height="82" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
      <text x="75" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#92400e">
        Java Bytecode
      </text>
      <text x="75" y="48" textAnchor="middle" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#b45309">
        Program.class
      </text>
      <text x="75" y="68" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#78350f">
        Platform-independent!
      </text>
    </g>

    <line x1="544" y1="93" x2="580" y2="93" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#jv-arrow)" />

    {/* JVM across OS */}
    <g transform="translate(586, 44)">
      <rect width="210" height="98" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="2.2" />
      <text x="105" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#14532d">
        JVM (Interpreter)
      </text>
      <text x="105" y="42" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#166534">
        Executes Bytecode on any OS
      </text>
      <rect x="12" y="54" width="58" height="30" rx="6" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />
      <text x="41" y="73" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#15803d">
        Windows
      </text>
      <rect x="76" y="54" width="58" height="30" rx="6" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />
      <text x="105" y="73" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#15803d">
        macOS
      </text>
      <rect x="140" y="54" width="58" height="30" rx="6" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />
      <text x="169" y="73" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#15803d">
        Linux
      </text>
    </g>

    {/* Bottom JDK > JRE > JVM Nested Box */}
    <g transform="translate(24, 168)">
      <rect width="772" height="190" rx="12" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2" />
      <text x="20" y="26" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1e3a8a">
        JDK (Java Development Kit) — Complete kit to WRITE, COMPILE &amp; RUN Java programs
      </text>
      <text x="20" y="45" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
        Contains Development Tools: javac (Compiler), javadoc, debugger + JRE
      </text>

      <rect x="20" y="58" width="732" height="116" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
      <text x="38" y="82" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#0369a1">
        JRE (Java Runtime Environment) — Environment required to RUN compiled Java apps
      </text>
      <text x="38" y="100" fontFamily="sans-serif" fontSize="11" fill="#475569">
        Contains Standard Class Libraries (java.lang, java.util, Math, Scanner) + JVM
      </text>

      <rect x="38" y="112" width="696" height="48" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <text x="386" y="134" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#1e3a8a">
        JVM (Java Virtual Machine)
      </text>
      <text x="386" y="151" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fill="#1e40af">
        Abstract machine that translates Bytecode (.class) into native machine code → makes Java WORA
      </text>
    </g>
  </svg>
);

/* 2. Java Data Types Classification & Size / Type Casting Ladder */
export const JavaDataTypesTreeSvg = () => (
  <svg
    viewBox="0 0 820 400"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Java Primitive vs Non-Primitive Data Types and Implicit vs Explicit Type Casting Ladder"
  >
    <defs>
      <marker id="dt-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
      </marker>
      <marker id="dt-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="400" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Java Data Types Classification &amp; Type Conversion Ladder
    </text>

    {/* Top Half: Classification */}
    <rect x="330" y="44" width="160" height="34" rx="8" fill="#1e3a8a" />
    <text x="410" y="66" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#ffffff">
      Java Data Types
    </text>

    <line x1="370" y1="78" x2="215" y2="104" stroke="#64748b" strokeWidth="2" />
    <line x1="450" y1="78" x2="605" y2="104" stroke="#64748b" strokeWidth="2" />

    {/* Primitive Box */}
    <rect x="28" y="106" width="380" height="104" rx="10" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
    <text x="218" y="128" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#1d4ed8">
      Primitive (8 Built-in Fixed-Size Types)
    </text>
    <text x="46" y="150" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
      • <tspan fontWeight="700">Integer:</tspan> byte (1B), short (2B), int (4B), long (8B)
    </text>
    <text x="46" y="170" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
      • <tspan fontWeight="700">Floating-Point:</tspan> float (4B), double (8B)
    </text>
    <text x="46" y="190" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
      • <tspan fontWeight="700">Character &amp; Logical:</tspan> char (2B), boolean (1 bit / JVM)
    </text>

    {/* Non-Primitive Box */}
    <rect x="432" y="106" width="360" height="104" rx="10" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
    <text x="612" y="128" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#6d28d9">
      Non-Primitive (Reference / Composite)
    </text>
    <text x="450" y="152" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
      • <tspan fontWeight="700">String</tspan> (variable length, stores text in &quot; &quot;)
    </text>
    <text x="450" y="172" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
      • <tspan fontWeight="700">Arrays</tspan> (collection of similar-type elements)
    </text>
    <text x="450" y="192" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
      • <tspan fontWeight="700">Classes &amp; Interfaces</tspan> (default value: null)
    </text>

    {/* Bottom Half: Widening & Narrowing Ladder */}
    <rect x="28" y="232" width="764" height="148" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="256" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0f172a">
      Numeric Size Order: Implicit (Widening) vs Explicit (Narrowing) Type Casting
    </text>

    {/* Implicit Arrow (Left to Right) */}
    <line x1="65" y1="276" x2="750" y2="276" stroke="#15803d" strokeWidth="2.5" markerEnd="url(#dt-arrow-green)" />
    <text x="410" y="271" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#15803d">
      IMPLICIT / COERCION (Automatic Widening: Small → Large, e.g. double a = 10;)
    </text>

    {/* 7 Boxes */}
    {[
      { name: 'byte', size: '1 B', x: 46 },
      { name: 'char', size: '2 B', x: 152 },
      { name: 'short', size: '2 B', x: 258 },
      { name: 'int', size: '4 B', x: 364 },
      { name: 'long', size: '8 B', x: 470 },
      { name: 'float', size: '4 B', x: 576 },
      { name: 'double', size: '8 B', x: 682 },
    ].map((t) => (
      <g key={t.name} transform={`translate(${t.x}, 288)`}>
        <rect width="92" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
        <text x="46" y="20" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="800" fill="#1e3a8a">
          {t.name}
        </text>
        <text x="46" y="36" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#0284c7">
          {t.size}
        </text>
      </g>
    ))}

    {/* Explicit Arrow (Right to Left) */}
    <line x1="755" y1="350" x2="70" y2="350" stroke="#be123c" strokeWidth="2.5" markerEnd="url(#dt-arrow-red)" />
    <text x="410" y="368" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#be123c">
      EXPLICIT CASTING (Manual Narrowing: Large → Small, e.g. int a = (int) 10.5;)
    </text>
  </svg>
);

/* 3. Java Operator Precedence Pyramid (Highest to Lowest Priority) */
export const JavaOperatorPrecedenceSvg = () => (
  <svg
    viewBox="0 0 800 360"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Java Operator Precedence Table from Highest to Lowest Priority"
  >
    <rect x="0" y="0" width="800" height="360" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="400" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Java Operator Precedence (Highest Priority → Lowest Priority)
    </text>

    {[
      { rank: '1 (Highest)', cat: 'Parentheses & Grouping', ops: '( )   [ ]   .', bg: '#1e3a8a', fg: '#ffffff' },
      { rank: '2', cat: 'Unary Operators', ops: '++   --   +   -   !   (type)', bg: '#1d4ed8', fg: '#ffffff' },
      { rank: '3', cat: 'Multiplicative Arithmetic', ops: '*   /   %', bg: '#2563eb', fg: '#ffffff' },
      { rank: '4', cat: 'Additive Arithmetic', ops: '+   -', bg: '#0284c7', fg: '#ffffff' },
      { rank: '5', cat: 'Relational & Equality', ops: '<   <=   >   >=   ==   !=', bg: '#0ea5e9', fg: '#ffffff' },
      { rank: '6', cat: 'Logical AND / OR', ops: '&&   (higher than)   ||', bg: '#e0f2fe', fg: '#0c4a6e' },
      { rank: '7 (Lowest)', cat: 'Assignment & Shorthand', ops: '=   +=   -=   *=   /=   %=', bg: '#f1f5f9', fg: '#334155' },
    ].map((row, idx) => {
      const y = 46 + idx * 42;
      return (
        <g key={row.rank} transform={`translate(28, ${y})`}>
          <rect width="744" height="34" rx="8" fill={row.bg} stroke="#cbd5e1" strokeWidth="1" />
          <text x="16" y="22" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill={row.fg}>
            {row.rank}
          </text>
          <text x="150" y="22" fontFamily="sans-serif" fontSize="12.5" fontWeight="700" fill={row.fg}>
            {row.cat}
          </text>
          <text x="726" y="22" textAnchor="end" fontFamily="monospace" fontSize="13" fontWeight="800" fill={row.fg}>
            {row.ops}
          </text>
        </g>
      );
    })}
  </svg>
);