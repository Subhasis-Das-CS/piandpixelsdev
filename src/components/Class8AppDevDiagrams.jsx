import React from 'react';

/* 1. Native vs. Web vs. Hybrid Apps Architecture Comparison */
export const AppTypesComparisonSvg = () => (
  <svg
    viewBox="0 0 820 370"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Comparison of Native Apps, Web Apps, and Hybrid Apps"
  >
    <rect x="0" y="0" width="820" height="370" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Three Types of Mobile Apps: Native vs. Web vs. Hybrid
    </text>

    {/* Column 1: Native Apps */}
    <g transform="translate(24, 48)">
      <rect width="244" height="298" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.2" />
      <rect width="244" height="44" rx="12" fill="#1d4ed8" />
      <rect y="28" width="244" height="16" fill="#1d4ed8" />
      <text x="122" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="14.5" fontWeight="800" fill="#ffffff">
        1. Native Apps
      </text>

      {/* Stack Visual */}
      <rect x="26" y="60" width="192" height="34" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <text x="122" y="81" textAnchor="middle" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#1e3a8a">
        Java/Kotlin OR Swift
      </text>
      <rect x="26" y="102" width="192" height="34" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="122" y="123" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#1e40af">
        Direct OS &amp; Hardware Access
      </text>

      {/* Key Facts */}
      <text x="18" y="162" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Built for <tspan fontWeight="700">ONE specific OS</tspan>
      </text>
      <text x="18" y="182" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Installed via Play/App Store
      </text>
      <text x="18" y="202" fontFamily="sans-serif" fontSize="11.5" fill="#15803d" fontWeight="700">
        • Fastest speed &amp; offline use
      </text>
      <text x="18" y="222" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Full GPS, Camera, Contacts
      </text>
      <text x="18" y="242" fontFamily="sans-serif" fontSize="11.5" fill="#be123c">
        • Higher cost (2 codebases)
      </text>

      <rect x="16" y="258" width="212" height="28" rx="6" fill="#dbeafe" />
      <text x="122" y="276" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#1e3a8a">
        Ex: WhatsApp, Camera, Maps
      </text>
    </g>

    {/* Column 2: Web Apps */}
    <g transform="translate(288, 48)">
      <rect width="244" height="298" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2.2" />
      <rect width="244" height="44" rx="12" fill="#0284c7" />
      <rect y="28" width="244" height="16" fill="#0284c7" />
      <text x="122" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="14.5" fontWeight="800" fill="#ffffff">
        2. Web Apps
      </text>

      {/* Stack Visual */}
      <rect x="26" y="60" width="192" height="34" rx="7" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
      <text x="122" y="81" textAnchor="middle" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#0c4a6e">
        HTML + CSS + JavaScript
      </text>
      <rect x="26" y="102" width="192" height="34" rx="7" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1.5" />
      <text x="122" y="123" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#0369a1">
        Runs Inside Web Browser
      </text>

      {/* Key Facts */}
      <text x="18" y="162" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Runs on <tspan fontWeight="700">ANY OS browser</tspan>
      </text>
      <text x="18" y="182" fontFamily="sans-serif" fontSize="11.5" fill="#15803d" fontWeight="700">
        • No installation needed
      </text>
      <text x="18" y="202" fontFamily="sans-serif" fontSize="11.5" fill="#be123c">
        • Requires active Internet
      </text>
      <text x="18" y="222" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Limited device hardware use
      </text>
      <text x="18" y="242" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Auto-updates on server
      </text>

      <rect x="16" y="258" width="212" height="28" rx="6" fill="#e0f2fe" />
      <text x="122" y="276" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#0c4a6e">
        Ex: Google Docs, Gmail Web
      </text>
    </g>

    {/* Column 3: Hybrid Apps */}
    <g transform="translate(552, 48)">
      <rect width="244" height="298" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.2" />
      <rect width="244" height="44" rx="12" fill="#6d28d9" />
      <rect y="28" width="244" height="16" fill="#6d28d9" />
      <text x="122" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="14.5" fontWeight="800" fill="#ffffff">
        3. Hybrid Apps
      </text>

      {/* Stack Visual */}
      <rect x="26" y="60" width="192" height="34" rx="7" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
      <text x="122" y="81" textAnchor="middle" fontFamily="monospace" fontSize="11.5" fontWeight="700" fill="#4c1d95">
        Web Code + Native Shell
      </text>
      <rect x="26" y="102" width="192" height="34" rx="7" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.5" />
      <text x="122" y="123" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#5b21b6">
        Cross-Platform (Android + iOS)
      </text>

      {/* Key Facts */}
      <text x="18" y="162" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • <tspan fontWeight="700">Native + Web</tspan> combined
      </text>
      <text x="18" y="182" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Installed via App Store
      </text>
      <text x="18" y="202" fontFamily="sans-serif" fontSize="11.5" fill="#15803d" fontWeight="700">
        • Single codebase saves cost
      </text>
      <text x="18" y="222" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Uses plugins for hardware
      </text>
      <text x="18" y="242" fontFamily="sans-serif" fontSize="11.5" fill="#0f172a">
        • Partial offline capability
      </text>

      <rect x="16" y="258" width="212" height="28" rx="6" fill="#ede9fe" />
      <text x="122" y="276" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#4c1d95">
        Ex: Instagram, Uber, Amazon
      </text>
    </g>
  </svg>
);

/* 2. App Development Lifecycle & MIT App Inventor Workflow */
export const AppDevLifecycleSvg = () => (
  <svg
    viewBox="0 0 820 350"
    className="w-full h-auto max-w-4xl mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="App Development Lifecycle and MIT App Inventor Designer and Blocks Workflow"
  >
    <defs>
      <marker id="ad-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="350" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      App Development Lifecycle &amp; MIT App Inventor Workflow
    </text>

    {/* Top Row: 5-Stage Lifecycle */}
    {[
      { step: '1. Idea & Plan', sub: 'Define purpose', x: 24, bg: '#dbeafe', bd: '#1d4ed8', fg: '#1e3a8a' },
      { step: '2. UI Design', sub: 'Layout & screens', x: 182, bg: '#e0f2fe', bd: '#0284c7', fg: '#0c4a6e' },
      { step: '3. Coding/Blocks', sub: 'Event logic', x: 340, bg: '#ede9fe', bd: '#6d28d9', fg: '#4c1d95' },
      { step: '4. Testing', sub: 'Fix bugs', x: 498, bg: '#fef3c7', bd: '#d97706', fg: '#92400e' },
      { step: '5. Deploy', sub: 'Store / .apk', x: 656, bg: '#dcfce7', bd: '#15803d', fg: '#14532d' },
    ].map((item, idx) => (
      <g key={item.step}>
        <rect x={item.x} y="46" width="140" height="62" rx="10" fill={item.bg} stroke={item.bd} strokeWidth="2" />
        <text x={item.x + 70} y="73" textAnchor="middle" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill={item.fg}>
          {item.step}
        </text>
        <text x={item.x + 70} y="92" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#475569">
          {item.sub}
        </text>
        {idx < 4 && (
          <line
            x1={item.x + 140}
            y1="77"
            x2={item.x + 154}
            y2="77"
            stroke="#1d4ed8"
            strokeWidth="2.2"
            markerEnd="url(#ad-arr)"
          />
        )}
      </g>
    ))}

    {/* Bottom Box: MIT App Inventor Two-View Workspace */}
    <g transform="translate(24, 132)">
      <rect width="772" height="196" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="386" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0f172a">
        MIT App Inventor: Two-Window Visual Development
      </text>

      {/* Designer View */}
      <g transform="translate(18, 40)">
        <rect width="238" height="138" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
        <text x="119" y="22" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#1e3a8a">
          1. Designer View
        </text>
        <text x="14" y="46" fontFamily="sans-serif" fontSize="11" fill="#1e293b">
          • <tspan fontWeight="700">Palette:</tspan> Buttons, Labels, TextBox
        </text>
        <text x="14" y="66" fontFamily="sans-serif" fontSize="11" fill="#1e293b">
          • <tspan fontWeight="700">Viewer:</tspan> Phone screen preview
        </text>
        <text x="14" y="86" fontFamily="sans-serif" fontSize="11" fill="#1e293b">
          • <tspan fontWeight="700">Components:</tspan> Tree of added items
        </text>
        <text x="14" y="106" fontFamily="sans-serif" fontSize="11" fill="#1e293b">
          • <tspan fontWeight="700">Properties:</tspan> Color, Size, Text
        </text>
        <text x="119" y="128" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
          Builds the User Interface (UI)
        </text>
      </g>

      <line x1="256" y1="109" x2="282" y2="109" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#ad-arr)" />

      {/* Blocks Editor */}
      <g transform="translate(288, 40)">
        <rect width="238" height="138" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <text x="119" y="22" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#92400e">
          2. Blocks Editor
        </text>
        <rect x="16" y="38" width="206" height="32" rx="6" fill="#f59e0b" />
        <text x="119" y="58" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="800" fill="#ffffff">
          when Button1.Click do
        </text>
        <rect x="30" y="74" width="192" height="30" rx="6" fill="#15803d" />
        <text x="126" y="93" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#ffffff">
          set Label1.Text to &quot;Hi!&quot;
        </text>
        <text x="119" y="126" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#b45309">
          Snap puzzle blocks for logic
        </text>
      </g>

      <line x1="526" y1="109" x2="552" y2="109" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#ad-arr)" />

      {/* Test & Build */}
      <g transform="translate(558, 40)">
        <rect width="196" height="138" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="1.8" />
        <text x="98" y="22" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#14532d">
          3. Test &amp; Export
        </text>
        <text x="14" y="48" fontFamily="sans-serif" fontSize="11" fill="#14532d">
          • Live test on phone via
        </text>
        <text x="22" y="64" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#15803d">
          MIT AI2 Companion (QR)
        </text>
        <text x="14" y="88" fontFamily="sans-serif" fontSize="11" fill="#14532d">
          • Package installable file:
        </text>
        <text x="22" y="106" fontFamily="monospace" fontSize="11.5" fontWeight="800" fill="#15803d">
          MyApp.apk (Android)
        </text>
        <text x="98" y="128" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#166534">
          Ready to share &amp; install!
        </text>
      </g>
    </g>
  </svg>
);