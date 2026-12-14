import React from 'react';

/* 1. Python Execution Modes (Interactive vs Script) & Dynamic Typing / input() Casting */
export const PythonModesAndTypesSvg = () => (
  <svg
    viewBox="0 0 820 360"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Python Interactive Mode vs Script Mode and input() Type Conversion Pipeline"
  >
    <defs>
      <marker id="py-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="360" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Python IDLE Modes &amp; How input() Converts User Data
    </text>

    {/* Top Left: Interactive Mode */}
    <g transform="translate(24, 48)">
      <rect width="374" height="148" rx="12" fill="#0f172a" stroke="#1d4ed8" strokeWidth="2" />
      <text x="16" y="24" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#38bdf8">
        1. Interactive Mode (Python Shell &gt;&gt;&gt;)
      </text>
      <text x="16" y="48" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        &gt;&gt;&gt; 5 + 3 * 2
      </text>
      <text x="16" y="66" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#4ade80">
        11
      </text>
      <text x="16" y="88" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        &gt;&gt;&gt; type(12.5)
      </text>
      <text x="16" y="106" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#4ade80">
        &lt;class &apos;float&apos;&gt;
      </text>
      <text x="16" y="132" fontFamily="sans-serif" fontSize="11" fill="#94a3b8">
        Runs one line immediately • Not saved for reuse
      </text>
    </g>

    {/* Top Right: Script Mode */}
    <g transform="translate(422, 48)">
      <rect width="374" height="148" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
      <text x="16" y="24" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#0369a1">
        2. Script Mode (Saved .py File → Press F5)
      </text>
      <rect x="16" y="34" width="342" height="78" rx="8" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="28" y="54" fontFamily="monospace" fontSize="11.5" fill="#1e293b">
        # area.py
      </text>
      <text x="28" y="72" fontFamily="monospace" fontSize="11.5" fill="#1e3a8a">
        r = float(input(&quot;Radius: &quot;))
      </text>
      <text x="28" y="90" fontFamily="monospace" fontSize="11.5" fill="#1e3a8a">
        print(&quot;Area =&quot;, 3.14 * r ** 2)
      </text>
      <text x="16" y="132" fontFamily="sans-serif" fontSize="11" fill="#475569">
        Writes multi-line programs • Saved with .py extension
      </text>
    </g>

    {/* Bottom: input() Type Conversion Pipeline */}
    <g transform="translate(24, 218)">
      <rect width="772" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="386" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0f172a">
        Why int() / float() Wrapping Is Mandatory Around input()
      </text>

      {/* Keyboard */}
      <rect x="22" y="42" width="150" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
      <text x="97" y="65" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#0c4a6e">
        User Types
      </text>
      <text x="97" y="85" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="800" fill="#0369a1">
        25
      </text>

      <line x1="172" y1="71" x2="216" y2="71" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#py-arr)" />

      {/* input() */}
      <rect x="222" y="42" width="180" height="58" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="312" y="64" textAnchor="middle" fontFamily="monospace" fontSize="12.5" fontWeight="800" fill="#92400e">
        input() returns str
      </text>
      <text x="312" y="85" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="800" fill="#b45309">
        &quot;25&quot; (Text!)
      </text>

      <line x1="402" y1="71" x2="446" y2="71" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#py-arr)" />

      {/* int() / float() */}
      <rect x="452" y="42" width="136" height="58" rx="8" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2" />
      <text x="520" y="65" textAnchor="middle" fontFamily="monospace" fontSize="12.5" fontWeight="800" fill="#4c1d95">
        int(&quot;25&quot;)
      </text>
      <text x="520" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#5b21b6">
        Type Conversion
      </text>

      <line x1="588" y1="71" x2="626" y2="71" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#py-arr)" />

      {/* Final int */}
      <rect x="632" y="42" width="118" height="58" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
      <text x="691" y="65" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="800" fill="#14532d">
        25 (int)
      </text>
      <text x="691" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#166534">
        Ready for math!
      </text>
    </g>
  </svg>
);

/* 2. Python Indentation Rules & range(start, stop, step) Visual Timeline */
export const PythonIndentationAndRangeSvg = () => (
  <svg
    viewBox="0 0 820 370"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Python 4-Space Indentation Block Structure and range(start, stop, step) Diagram"
  >
    <rect x="0" y="0" width="820" height="370" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Python Indentation Blocks &amp; How range(start, stop, step) Works
    </text>

    {/* Left: Indentation Structure */}
    <g transform="translate(24, 48)">
      <rect width="366" height="300" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="183" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1d4ed8">
        No Braces &#123; &#125; — Colon (:) + 4 Spaces!
      </text>

      <rect x="18" y="42" width="330" height="238" rx="10" fill="#0f172a" />

      {/* Indent Guide Bar */}
      <rect x="34" y="80" width="26" height="36" fill="#1d4ed8" fillOpacity="0.35" />
      <rect x="34" y="142" width="26" height="36" fill="#15803d" fillOpacity="0.35" />
      <rect x="34" y="204" width="26" height="24" fill="#be123c" fillOpacity="0.35" />

      <text x="34" y="68" fontFamily="monospace" fontSize="12.5" fontWeight="700" fill="#93c5fd">
        if marks &gt;= 90<tspan fill="#facc15">:</tspan>
      </text>
      <text x="64" y="94" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        grade = &quot;A+&quot;
      </text>
      <text x="64" y="112" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        print(&quot;Excellent&quot;)
      </text>

      <text x="34" y="134" fontFamily="monospace" fontSize="12.5" fontWeight="700" fill="#93c5fd">
        elif marks &gt;= 60<tspan fill="#facc15">:</tspan>
      </text>
      <text x="64" y="158" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        grade = &quot;B&quot;
      </text>
      <text x="64" y="176" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        print(&quot;Good&quot;)
      </text>

      <text x="34" y="198" fontFamily="monospace" fontSize="12.5" fontWeight="700" fill="#93c5fd">
        else<tspan fill="#facc15">:</tspan>
      </text>
      <text x="64" y="220" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
        print(&quot;Revise&quot;)
      </text>

      <text x="34" y="252" fontFamily="monospace" fontSize="12" fill="#4ade80">
        print(&quot;Done&quot;)  # Outside if!
      </text>

      <text x="183" y="293" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#475569">
        Inconsistent indentation raises IndentationError
      </text>
    </g>

    {/* Right: range(start, stop, step) Visual */}
    <g transform="translate(410, 48)">
      <rect width="386" height="300" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="193" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1d4ed8">
        range(start, stop, step) — stop Is EXCLUDED!
      </text>

      {/* Example 1: range(1, 10, 2) */}
      <text x="20" y="58" fontFamily="monospace" fontSize="12.5" fontWeight="800" fill="#0f172a">
        range(1, 10, 2)  →  1, 3, 5, 7, 9
      </text>

      {[
        { v: '1', inc: true },
        { v: '3', inc: true },
        { v: '5', inc: true },
        { v: '7', inc: true },
        { v: '9', inc: true },
        { v: '10', inc: false },
      ].map((item, idx) => (
        <g key={item.v} transform={`translate(${20 + idx * 58}, 68)`}>
          <rect
            width="46"
            height="38"
            rx="8"
            fill={item.inc ? '#dbeafe' : '#ffe4e6'}
            stroke={item.inc ? '#1d4ed8' : '#be123c'}
            strokeWidth="2"
            strokeDasharray={item.inc ? 'none' : '4 3'}
          />
          <text
            x="23"
            y="24"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="14"
            fontWeight="800"
            fill={item.inc ? '#1e3a8a' : '#be123c'}
          >
            {item.v}
          </text>
        </g>
      ))}
      <text x="333" y="122" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#be123c">
        stop (excluded)
      </text>

      {/* Example 2: range(5) */}
      <text x="20" y="154" fontFamily="monospace" fontSize="12.5" fontWeight="800" fill="#0f172a">
        range(5)  →  0, 1, 2, 3, 4  (default start=0)
      </text>
      {['0', '1', '2', '3', '4'].map((v, idx) => (
        <g key={v} transform={`translate(${20 + idx * 58}, 164)`}>
          <rect width="46" height="36" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
          <text x="23" y="23" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="800" fill="#14532d">
            {v}
          </text>
        </g>
      ))}

      {/* Example 3: Countdown range(5, 0, -1) */}
      <text x="20" y="232" fontFamily="monospace" fontSize="12.5" fontWeight="800" fill="#0f172a">
        range(5, 0, -1)  →  5, 4, 3, 2, 1  (countdown)
      </text>
      {['5', '4', '3', '2', '1'].map((v, idx) => (
        <g key={`rev-${v}`} transform={`translate(${20 + idx * 58}, 242)`}>
          <rect width="46" height="36" rx="8" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2" />
          <text x="23" y="23" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="800" fill="#4c1d95">
            {v}
          </text>
        </g>
      ))}
    </g>
  </svg>
);