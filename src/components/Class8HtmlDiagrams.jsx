import React from 'react';

/* 1. HTML5 Document Anatomy, Tag Syntax & Container vs. Empty Tags */
export const HtmlDocumentTreeSvg = () => (
  <svg
    viewBox="0 0 820 380"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="HTML5 Document Structure Showing html, head, title, body and Element Anatomy"
  >
    <rect x="0" y="0" width="820" height="380" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      HTML5 Document Anatomy &amp; Tag / Attribute Structure
    </text>

    {/* Left: Nested Box Model of HTML5 Page */}
    <g transform="translate(24, 48)">
      <rect width="386" height="310" rx="12" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.2" />
      <text x="16" y="24" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#1e3a8a">
        &lt;!DOCTYPE html&gt;   &lt;html&gt;
      </text>

      {/* HEAD box */}
      <rect x="18" y="36" width="350" height="76" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="32" y="56" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#92400e">
        &lt;head&gt;  (Page Metadata — Not shown on canvas)
      </text>
      <rect x="34" y="66" width="318" height="34" rx="7" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="48" y="88" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#b45309">
        &lt;title&gt;Pi &amp; Pixels — Class 8&lt;/title&gt;
      </text>

      {/* BODY box */}
      <rect x="18" y="126" width="350" height="154" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
      <text x="32" y="148" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#14532d">
        &lt;body&gt;  (Visible Webpage Content)
      </text>

      <rect x="34" y="160" width="318" height="30" rx="6" fill="#ffffff" stroke="#4ade80" strokeWidth="1.5" />
      <text x="48" y="180" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#166534">
        &lt;h1&gt;Welcome to HTML5&lt;/h1&gt;
      </text>

      <rect x="34" y="198" width="318" height="30" rx="6" fill="#ffffff" stroke="#4ade80" strokeWidth="1.5" />
      <text x="48" y="218" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#166534">
        &lt;p&gt;First paragraph.&lt;/p&gt;  &lt;hr&gt;
      </text>

      <rect x="34" y="236" width="318" height="30" rx="6" fill="#ffffff" stroke="#4ade80" strokeWidth="1.5" />
      <text x="48" y="256" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#166534">
        &lt;img src=&quot;logo.png&quot; alt=&quot;Logo&quot;&gt;
      </text>

      <text x="16" y="300" fontFamily="monospace" fontSize="12" fontWeight="800" fill="#1e3a8a">
        &lt;/html&gt;
      </text>
    </g>

    {/* Right: Anatomy of an HTML Element + Container vs Empty */}
    <g transform="translate(430, 48)">
      {/* Element Anatomy Card */}
      <rect width="366" height="154" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="183" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0f172a">
        Anatomy of an HTML Element
      </text>

      <rect x="16" y="46" width="334" height="44" rx="8" fill="#0f172a" />
      <text x="183" y="73" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="800">
        <tspan fill="#38bdf8">&lt;a </tspan>
        <tspan fill="#facc15">href=&quot;notes.html&quot;</tspan>
        <tspan fill="#38bdf8">&gt;</tspan>
        <tspan fill="#4ade80">Notes</tspan>
        <tspan fill="#f472b6">&lt;/a&gt;</tspan>
      </text>

      <text x="22" y="112" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#0284c7">
        • Opening Tag: &lt;a ...&gt;
      </text>
      <text x="200" y="112" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#ca8a04">
        • Attribute: name=&quot;value&quot;
      </text>
      <text x="22" y="134" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#15803d">
        • Content: Notes
      </text>
      <text x="200" y="134" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#be185d">
        • Closing Tag: &lt;/a&gt;
      </text>

      {/* Container vs Empty Tags Card */}
      <rect y="168" width="366" height="142" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="183" y="192" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0f172a">
        Container Tags vs. Empty Tags
      </text>

      <rect x="14" y="206" width="164" height="90" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <text x="96" y="226" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#1e3a8a">
        Container (Paired)
      </text>
      <text x="96" y="244" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#1e40af">
        Have ON &amp; OFF tags
      </text>
      <text x="96" y="264" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
        &lt;p&gt;...&lt;/p&gt;, &lt;b&gt;...&lt;/b&gt;
      </text>
      <text x="96" y="282" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
        &lt;h1&gt;...&lt;/h1&gt;, &lt;table&gt;
      </text>

      <rect x="188" y="206" width="164" height="90" rx="8" fill="#ede9fe" stroke="#6d28d9" strokeWidth="1.5" />
      <text x="270" y="226" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#4c1d95">
        Empty (Void)
      </text>
      <text x="270" y="244" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#5b21b6">
        Opening tag ONLY
      </text>
      <text x="270" y="264" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#6d28d9">
        &lt;br&gt;, &lt;hr&gt;, &lt;img&gt;
      </text>
      <text x="270" y="282" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#6d28d9">
        &lt;input&gt;, &lt;meta&gt;
      </text>
    </g>
  </svg>
);

/* 2. Visual HTML5 Table Structure: tr, th, td, colspan & rowspan */
export const HtmlTableSpanSvg = () => (
  <svg
    viewBox="0 0 820 330"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Visual Guide to HTML Table Tags tr, th, td, colspan, and rowspan"
  >
    <rect x="0" y="0" width="820" height="330" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      HTML5 Table Grid: Understanding &lt;th&gt;, &lt;td&gt;, colspan &amp; rowspan
    </text>

    {/* Left: Rendered Table Preview */}
    <g transform="translate(28, 52)">
      <rect width="380" height="252" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="190" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#0f172a">
        Browser Output of Table
      </text>

      {/* Row 1: colspan="3" header */}
      <rect x="24" y="42" width="332" height="40" fill="#1e3a8a" stroke="#1e3a8a" strokeWidth="1.5" />
      <text x="190" y="67" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#ffffff">
        Class 8 Marks (colspan=&quot;3&quot;)
      </text>

      {/* Row 2: Column Headings */}
      <rect x="24" y="82" width="110" height="36" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <text x="79" y="105" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#1e3a8a">
        Section (&lt;th&gt;)
      </text>
      <rect x="134" y="82" width="112" height="36" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <text x="190" y="105" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#1e3a8a">
        Student (&lt;th&gt;)
      </text>
      <rect x="246" y="82" width="110" height="36" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <text x="301" y="105" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#1e3a8a">
        Marks (&lt;th&gt;)
      </text>

      {/* Row 3 + Row 4: rowspan="2" on Column 1 */}
      <rect x="24" y="118" width="110" height="80" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="79" y="154" textAnchor="middle" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#92400e">
        8 - A
      </text>
      <text x="79" y="172" textAnchor="middle" fontFamily="monospace" fontSize="10" fontWeight="700" fill="#b45309">
        rowspan=&quot;2&quot;
      </text>

      {/* Row 3 remaining cells */}
      <rect x="134" y="118" width="112" height="40" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="190" y="143" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#0f172a">
        Aarav
      </text>
      <rect x="246" y="118" width="110" height="40" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="301" y="143" textAnchor="middle" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#15803d">
        96
      </text>

      {/* Row 4 remaining cells */}
      <rect x="134" y="158" width="112" height="40" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="190" y="183" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#0f172a">
        Riya
      </text>
      <rect x="246" y="158" width="110" height="40" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="301" y="183" textAnchor="middle" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#15803d">
        98
      </text>

      <text x="190" y="226" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#475569">
        colspan merges horizontally • rowspan merges vertically
      </text>
    </g>

    {/* Right: Corresponding HTML5 Code */}
    <g transform="translate(428, 52)">
      <rect width="368" height="252" rx="12" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
      <text x="18" y="26" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#38bdf8">
        Exact HTML5 Code Behind the Table
      </text>
      <g fontFamily="monospace" fontSize="11.2" fill="#e2e8f0">
        <text x="18" y="52">&lt;table border=&quot;1&quot;&gt;</text>
        <text x="30" y="70" fill="#93c5fd">&lt;tr&gt;</text>
        <text x="42" y="88" fill="#facc15">&lt;th colspan=&quot;3&quot;&gt;Class 8 Marks&lt;/th&gt;</text>
        <text x="30" y="106" fill="#93c5fd">&lt;/tr&gt;</text>
        <text x="30" y="124" fill="#93c5fd">&lt;tr&gt;</text>
        <text x="42" y="142">&lt;th&gt;Section&lt;/th&gt;&lt;th&gt;Student&lt;/th&gt;&lt;th&gt;Marks&lt;/th&gt;</text>
        <text x="30" y="160" fill="#93c5fd">&lt;/tr&gt;</text>
        <text x="30" y="178" fill="#93c5fd">&lt;tr&gt;</text>
        <text x="42" y="196" fill="#4ade80">&lt;td rowspan=&quot;2&quot;&gt;8-A&lt;/td&gt;&lt;td&gt;Aarav&lt;/td&gt;&lt;td&gt;96&lt;/td&gt;</text>
        <text x="30" y="214" fill="#93c5fd">&lt;/tr&gt;</text>
        <text x="30" y="232" fill="#93c5fd">&lt;tr&gt;&lt;td&gt;Riya&lt;/td&gt;&lt;td&gt;98&lt;/td&gt;&lt;/tr&gt;</text>
        <text x="18" y="246">&lt;/table&gt;</text>
      </g>
    </g>
  </svg>
);