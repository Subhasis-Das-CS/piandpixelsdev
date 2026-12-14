import React from 'react';

/* 1. Network Types by Geographic Coverage (PAN -> LAN -> CAN -> MAN -> WAN) */
export const NetworkTypesScaleSvg = () => (
  <svg
    viewBox="0 0 820 330"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Computer Network Types Ranked by Geographic Area: PAN, LAN, CAN, MAN, WAN"
  >
    <defs>
      <marker id="net-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="330" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Types of Computer Networks by Geographic Coverage (Smallest → Largest)
    </text>

    {/* Scale arrow */}
    <line x1="40" y1="54" x2="776" y2="54" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#net-arr)" />
    <text x="410" y="48" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#1d4ed8">
      INCREASING GEOGRAPHIC RANGE (A Few Meters → Entire Planet)
    </text>

    {/* 5 Network Cards */}
    {[
      {
        abbr: 'PAN',
        name: 'Personal Area',
        range: '~10 meters',
        desc1: 'Single person’s',
        desc2: 'devices',
        ex: 'Bluetooth, Hotspot',
        bg: '#ecfdf5',
        bd: '#059669',
        fg: '#065f46',
        x: 24,
      },
      {
        abbr: 'LAN',
        name: 'Local Area',
        range: 'Room / Building',
        desc1: 'High speed, low',
        desc2: 'cost, private',
        ex: 'School Lab, Home Wi-Fi',
        bg: '#dbeafe',
        bd: '#2563eb',
        fg: '#1e3a8a',
        x: 180,
      },
      {
        abbr: 'CAN',
        name: 'Campus Area',
        range: '1 – 5 km',
        desc1: 'Connects nearby',
        desc2: 'campus buildings',
        ex: 'University Campus',
        bg: '#e0f2fe',
        bd: '#0284c7',
        fg: '#0c4a6e',
        x: 336,
      },
      {
        abbr: 'MAN',
        name: 'Metropolitan',
        range: '5 – 50 km',
        desc1: 'Spans an entire',
        desc2: 'city or town',
        ex: 'Cable TV, City Banks',
        bg: '#ede9fe',
        bd: '#6d28d9',
        fg: '#4c1d95',
        x: 492,
      },
      {
        abbr: 'WAN',
        name: 'Wide Area',
        range: 'Global',
        desc1: 'Across countries',
        desc2: '& continents',
        ex: 'The Internet, ATMs',
        bg: '#fef3c7',
        bd: '#d97706',
        fg: '#92400e',
        x: 648,
      },
    ].map((n) => (
      <g key={n.abbr} transform={`translate(${n.x}, 72)`}>
        <rect width="146" height="232" rx="12" fill="#ffffff" stroke={n.bd} strokeWidth="2.2" />
        <rect width="146" height="46" rx="12" fill={n.bg} />
        <rect y="30" width="146" height="16" fill={n.bg} />
        <text x="73" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="18" fontWeight="900" fill={n.fg}>
          {n.abbr}
        </text>
        <text x="73" y="66" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#0f172a">
          {n.name}
        </text>
        <rect x="16" y="78" width="114" height="24" rx="6" fill={n.bg} stroke={n.bd} strokeWidth="1" />
        <text x="73" y="94" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="800" fill={n.fg}>
          {n.range}
        </text>
        <text x="73" y="128" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
          {n.desc1}
        </text>
        <text x="73" y="145" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fill="#475569">
          {n.desc2}
        </text>
        <line x1="18" y1="168" x2="128" y2="168" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x="73" y="188" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#64748b">
          EXAMPLES
        </text>
        <text x="73" y="207" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill={n.fg}>
          {n.ex}
        </text>
      </g>
    ))}
  </svg>
);

/* 2. Four Core Network Topologies (Bus, Star, Ring, Mesh) */
export const NetworkTopologiesSvg = () => (
  <svg
    viewBox="0 0 820 470"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Four Computer Network Topologies: Bus, Star, Ring, and Mesh"
  >
    <rect x="0" y="0" width="820" height="470" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Four Core Network Topologies: Physical Layout of Computers (Nodes)
    </text>

    {/* 1. BUS TOPOLOGY (Top Left) */}
    <g transform="translate(24, 48)">
      <rect width="374" height="194" rx="12" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
      <text x="187" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1e3a8a">
        1. Bus Topology (Single Backbone Cable)
      </text>

      {/* Backbone cable + Terminators */}
      <line x1="42" y1="100" x2="332" y2="100" stroke="#1d4ed8" strokeWidth="4" />
      <rect x="30" y="88" width="12" height="24" rx="2" fill="#be123c" />
      <rect x="332" y="88" width="12" height="24" rx="2" fill="#be123c" />
      <text x="36" y="126" textAnchor="middle" fontFamily="sans-serif" fontSize="9" fontWeight="800" fill="#be123c">T</text>
      <text x="338" y="126" textAnchor="middle" fontFamily="sans-serif" fontSize="9" fontWeight="800" fill="#be123c">T</text>

      {/* Top Nodes */}
      {[100, 200, 290].map((nx, i) => (
        <g key={`btop-${nx}`}>
          <line x1={nx} y1="68" x2={nx} y2="100" stroke="#334155" strokeWidth="2" />
          <rect x={nx - 24} y="42" width="48" height="26" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
          <text x={nx} y="59" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
            PC{i + 1}
          </text>
        </g>
      ))}
      {/* Bottom Nodes */}
      {[145, 245].map((nx, i) => (
        <g key={`bbot-${nx}`}>
          <line x1={nx} y1="100" x2={nx} y2="128" stroke="#334155" strokeWidth="2" />
          <rect x={nx - 24} y="128" width="48" height="26" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
          <text x={nx} y="145" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
            PC{i + 4}
          </text>
        </g>
      ))}
      <text x="187" y="180" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#475569">
        Low cable cost • If backbone breaks, entire network fails
      </text>
    </g>

    {/* 2. STAR TOPOLOGY (Top Right) */}
    <g transform="translate(422, 48)">
      <rect width="374" height="194" rx="12" fill="#ffffff" stroke="#059669" strokeWidth="2" />
      <text x="187" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#065f46">
        2. Star Topology (Central Hub / Switch)
      </text>

      {/* Spokes */}
      {[
        [187, 52],
        [80, 96],
        [294, 96],
        [114, 150],
        [260, 150],
      ].map(([x, y], i) => (
        <g key={`st-${i}`}>
          <line x1="187" y1="102" x2={x} y2={y} stroke="#059669" strokeWidth="2" />
          <rect x={x - 22} y={y - 12} width="44" height="24" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
          <text x={x} y={y + 4} textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="800" fill="#065f46">
            PC{i + 1}
          </text>
        </g>
      ))}

      {/* Central Hub/Switch */}
      <circle cx="187" cy="102" r="24" fill="#059669" stroke="#064e3b" strokeWidth="2" />
      <text x="187" y="100" textAnchor="middle" fontFamily="sans-serif" fontSize="9.5" fontWeight="800" fill="#ffffff">
        HUB /
      </text>
      <text x="187" y="111" textAnchor="middle" fontFamily="sans-serif" fontSize="9.5" fontWeight="800" fill="#ffffff">
        SWITCH
      </text>

      <text x="187" y="182" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#475569">
        Most popular LAN • Easy fault detection • Hub failure stops all
      </text>
    </g>

    {/* 3. RING TOPOLOGY (Bottom Left) */}
    <g transform="translate(24, 258)">
      <rect width="374" height="194" rx="12" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
      <text x="187" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#92400e">
        3. Ring Topology (Closed Circular Loop)
      </text>

      {/* Circle Ring */}
      <circle cx="187" cy="104" r="52" fill="none" stroke="#d97706" strokeWidth="2.8" />

      {/* 4 Nodes around ring */}
      {[
        { x: 187, y: 52, label: 'PC1' },
        { x: 239, y: 104, label: 'PC2' },
        { x: 187, y: 156, label: 'PC3' },
        { x: 135, y: 104, label: 'PC4' },
      ].map((n) => (
        <g key={n.label}>
          <rect x={n.x - 22} y={n.y - 12} width="44" height="24" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="800" fill="#92400e">
            {n.label}
          </text>
        </g>
      ))}
      <text x="187" y="108" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="800" fill="#b45309">
        Data → Loop
      </text>

      <text x="187" y="182" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#475569">
        Each node connects to 2 neighbors • 1 break disrupts single ring
      </text>
    </g>

    {/* 4. MESH TOPOLOGY (Bottom Right) */}
    <g transform="translate(422, 258)">
      <rect width="374" height="194" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />
      <text x="187" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#4c1d95">
        4. Mesh Topology (Every Node Interconnected)
      </text>

      {/* Mesh Connections (All 6 links among 4 nodes) */}
      <g stroke="#7c3aed" strokeWidth="2">
        <line x1="115" y1="62" x2="259" y2="62" />
        <line x1="115" y1="146" x2="259" y2="146" />
        <line x1="115" y1="62" x2="115" y2="146" />
        <line x1="259" y1="62" x2="259" y2="146" />
        <line x1="115" y1="62" x2="259" y2="146" />
        <line x1="259" y1="62" x2="115" y2="146" />
      </g>

      {[
        { x: 115, y: 62, label: 'PC1' },
        { x: 259, y: 62, label: 'PC2' },
        { x: 115, y: 146, label: 'PC3' },
        { x: 259, y: 146, label: 'PC4' },
      ].map((n) => (
        <g key={n.label}>
          <rect x={n.x - 24} y={n.y - 13} width="48" height="26" rx="6" fill="#ede9fe" stroke="#6d28d9" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="800" fill="#4c1d95">
            {n.label}
          </text>
        </g>
      ))}

      <text x="187" y="182" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fontWeight="700" fill="#475569">
        Highest reliability (alternate paths) • Highest cabling cost
      </text>
    </g>
  </svg>
);

/* 3. Cloud Computing Architecture & Service Models (SaaS, PaaS, IaaS) */
export const CloudComputingModelsSvg = () => (
  <svg
    viewBox="0 0 820 330"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Cloud Computing Architecture Showing User Devices Connecting to Remote Cloud Servers and SaaS PaaS IaaS Models"
  >
    <rect x="0" y="0" width="820" height="330" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      Cloud Computing: On-Demand Storage &amp; Services Over the Internet
    </text>

    {/* Left: User Devices */}
    <g transform="translate(24, 52)">
      <rect width="190" height="252" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="95" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#0f172a">
        Any User Device
      </text>
      {['Laptop / PC', 'Smartphone', 'Tablet'].map((dev, i) => (
        <g key={dev} transform={`translate(24, ${46 + i * 64})`}>
          <rect width="142" height="46" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
          <text x="71" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="700" fill="#1e3a8a">
            {dev}
          </text>
        </g>
      ))}
    </g>

    {/* Connecting lines */}
    <line x1="214" y1="120" x2="262" y2="165" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 3" />
    <line x1="214" y1="178" x2="262" y2="178" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 3" />
    <line x1="214" y1="236" x2="262" y2="192" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 3" />

    {/* Center: The Cloud */}
    <g transform="translate(262, 52)">
      <rect width="234" height="252" rx="14" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
      <text x="117" y="34" textAnchor="middle" fontFamily="sans-serif" fontSize="15" fontWeight="900" fill="#1e3a8a">
        THE CLOUD
      </text>
      <text x="117" y="54" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#1d4ed8">
        Remote Data Center Servers
      </text>

      <rect x="20" y="72" width="194" height="50" rx="8" fill="#ffffff" stroke="#93c5fd" />
      <text x="117" y="93" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#0f172a">
        Cloud Storage
      </text>
      <text x="117" y="110" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="#475569">
        Google Drive • OneDrive • iCloud
      </text>

      <rect x="20" y="134" width="194" height="50" rx="8" fill="#ffffff" stroke="#93c5fd" />
      <text x="117" y="155" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="800" fill="#0f172a">
        Deployment Types
      </text>
      <text x="117" y="172" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="#475569">
        Public • Private • Hybrid Cloud
      </text>

      <rect x="20" y="196" width="194" height="40" rx="8" fill="#1e3a8a" />
      <text x="117" y="220" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#ffffff">
        Access Anywhere • Anytime
      </text>
    </g>

    {/* Right: 3 Service Models */}
    <g transform="translate(518, 52)">
      <rect width="278" height="252" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="139" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#0f172a">
        3 Cloud Service Models
      </text>

      <rect x="16" y="42" width="246" height="58" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
      <text x="28" y="62" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#065f46">
        SaaS (Software as a Service)
      </text>
      <text x="28" y="80" fontFamily="sans-serif" fontSize="10.5" fill="#047857">
        Ready apps via browser: Gmail, Google Docs
      </text>

      <rect x="16" y="112" width="246" height="58" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <text x="28" y="132" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#92400e">
        PaaS (Platform as a Service)
      </text>
      <text x="28" y="150" fontFamily="sans-serif" fontSize="10.5" fill="#b45309">
        Tools to build &amp; host apps: Firebase, App Engine
      </text>

      <rect x="16" y="182" width="246" height="58" rx="8" fill="#ede9fe" stroke="#6d28d9" strokeWidth="1.8" />
      <text x="28" y="202" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill="#4c1d95">
        IaaS (Infrastructure as a Service)
      </text>
      <text x="28" y="220" fontFamily="sans-serif" fontSize="10.5" fill="#5b21b6">
        Rented virtual servers &amp; storage: AWS, Azure
      </text>
    </g>
  </svg>
);