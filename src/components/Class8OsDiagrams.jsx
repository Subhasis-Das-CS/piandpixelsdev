import React from 'react';

/* ============================================================================
   1. OPERATING SYSTEM LAYERED ARCHITECTURE & 6 CORE FUNCTIONS
   ============================================================================ */
export const OsLayerArchitectureSvg = () => (
  <svg
    viewBox="0 0 820 300"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Layered Computer Architecture Showing Operating System as Bridge Between Users, Apps, and Hardware"
  >
    <defs>
      <marker id="os-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    {/* Left Column: 4-Layer Architecture Stack */}
    <rect x="10" y="10" width="380" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="200" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      OS as Bridge Between User &amp; Hardware
    </text>

    {/* Layer 1: Users */}
    <rect x="46" y="48" width="308" height="40" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="200" y="73" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">
      1. End Users (Students, Programmers)
    </text>
    <line x1="200" y1="90" x2="200" y2="104" stroke="#1d4ed8" strokeWidth="2" markerStart="url(#os-arr)" markerEnd="url(#os-arr)" />

    {/* Layer 2: Application Software */}
    <rect x="46" y="106" width="308" height="40" rx="9" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
    <text x="200" y="131" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e40af">
      2. Application Software (BlueJ, Excel, Chrome)
    </text>
    <line x1="200" y1="148" x2="200" y2="162" stroke="#1d4ed8" strokeWidth="2" markerStart="url(#os-arr)" markerEnd="url(#os-arr)" />

    {/* Layer 3: Operating System (Highlighted Core) */}
    <rect x="34" y="164" width="332" height="46" rx="10" fill="#1e3a8a" />
    <text x="200" y="185" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
      3. OPERATING SYSTEM (System Software)
    </text>
    <text x="200" y="201" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#bfdbfe">
      Windows • Linux • macOS • Android • iOS • MS-DOS
    </text>
    <line x1="200" y1="212" x2="200" y2="226" stroke="#1d4ed8" strokeWidth="2" markerStart="url(#os-arr)" markerEnd="url(#os-arr)" />

    {/* Layer 4: Hardware */}
    <rect x="46" y="228" width="308" height="44" rx="9" fill="#0f172a" />
    <text x="200" y="249" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
      4. Physical Hardware
    </text>
    <text x="200" y="264" textAnchor="middle" fontSize="10" fontWeight="600" fill="#94a3b8">
      CPU • RAM • Hard Disk / SSD • Keyboard • Printer
    </text>

    {/* Right Column: 6 Key Functions of an Operating System */}
    <rect x="408" y="10" width="402" height="280" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="609" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      Six Core Functions of an Operating System
    </text>

    {[
      { title: '1. Processor Management', desc: 'Schedules CPU time across running apps', x: 424, y: 50, bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a' },
      { title: '2. Memory Management', desc: 'Allocates & deallocates RAM to apps', x: 616, y: 50, bg: '#ecfdf5', bd: '#10b981', tc: '#065f46' },
      { title: '3. Device Management', desc: 'Controls I/O hardware via Device Drivers', x: 424, y: 126, bg: '#fffbeb', bd: '#f59e0b', tc: '#92400e' },
      { title: '4. File Management', desc: 'Creates, organizes, renames & deletes files', x: 616, y: 126, bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6' },
      { title: '5. Security Management', desc: 'Passwords, permissions & user accounts', x: 424, y: 202, bg: '#fff1f2', bd: '#f43f5e', tc: '#9f1239' },
      { title: '6. User Interface (UI)', desc: 'Provides CUI or GUI to interact smoothly', x: 616, y: 202, bg: '#ecfeff', bd: '#06b6d4', tc: '#155e75' },
    ].map((f) => (
      <g key={f.title}>
        <rect x={f.x} y={f.y} width="178" height="64" rx="10" fill={f.bg} stroke={f.bd} strokeWidth="1.6" />
        <text x={f.x + 89} y={f.y + 24} textAnchor="middle" fontSize="11.2" fontWeight="800" fill={f.tc}>
          {f.title}
        </text>
        <text x={f.x + 89} y={f.y + 44} textAnchor="middle" fontSize="9.6" fontWeight="600" fill="#334155">
          {f.desc}
        </text>
      </g>
    ))}
  </svg>
);

/* ============================================================================
   2. BOOTING SEQUENCE (COLD VS WARM BOOT, POST & MS-DOS SYSTEM FILES)
   ============================================================================ */
export const BootingSequenceSvg = () => (
  <svg
    viewBox="0 0 820 275"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Computer Booting Sequence Showing Cold Boot, Warm Boot, POST, and MS-DOS Boot Files"
  >
    <defs>
      <marker id="bt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
      </marker>
    </defs>

    <rect x="8" y="8" width="804" height="259" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="31" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
      Step-by-Step Computer Booting Process (Cold Boot vs Warm Boot)
    </text>

    {/* Step 1: Cold Boot vs Warm Boot triggers */}
    <rect x="24" y="50" width="144" height="48" rx="9" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
    <text x="96" y="71" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">Cold Booting</text>
    <text x="96" y="87" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d4ed8">Power Button ON</text>

    <rect x="24" y="112" width="144" height="48" rx="9" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
    <text x="96" y="133" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">Warm Booting</text>
    <text x="96" y="149" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">Restart / Ctrl+Alt+Del</text>

    {/* Arrows to Step 2 */}
    <path d="M 168 74 L 196 74 L 196 98 L 214 98" fill="none" stroke="#334155" strokeWidth="2" markerEnd="url(#bt-arr)" />
    <path d="M 168 136 L 196 136 L 196 112 L 214 112" fill="none" stroke="#334155" strokeWidth="2" markerEnd="url(#bt-arr)" />

    {/* Step 2: BIOS / ROM + POST */}
    <rect x="218" y="64" width="166" height="84" rx="10" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
    <text x="301" y="88" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9f1239">
      2. BIOS Runs POST
    </text>
    <text x="301" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#be123c">
      Power-On Self-Test
    </text>
    <text x="301" y="123" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="#475569">
      Checks RAM, CPU, Keyboard
    </text>
    <text x="301" y="137" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#64748b">
      (Skipped/short on Warm Boot)
    </text>

    <line x1="384" y1="106" x2="416" y2="106" stroke="#334155" strokeWidth="2" markerEnd="url(#bt-arr)" />

    {/* Step 3: Bootloader loads OS into RAM */}
    <rect x="420" y="64" width="176" height="84" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
    <text x="508" y="88" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
      3. Load OS to RAM
    </text>
    <text x="508" y="107" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1d4ed8">
      Bootstrap Loader
    </text>
    <text x="508" y="124" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="#475569">
      Copies OS kernel files from
    </text>
    <text x="508" y="138" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="#475569">
      Hard Disk / SSD into RAM
    </text>

    <line x1="596" y1="106" x2="628" y2="106" stroke="#334155" strokeWidth="2" markerEnd="url(#bt-arr)" />

    {/* Step 4: Ready */}
    <rect x="632" y="64" width="164" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="714" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
      4. System Ready!
    </text>
    <text x="714" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
      GUI Desktop or
    </text>
    <text x="714" y="128" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857" fontFamily="monospace">
      C:\&gt; Command Prompt
    </text>

    {/* Bottom Strip: MS-DOS 3 Core System Files */}
    <rect x="24" y="176" width="772" height="76" rx="10" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.5" />
    <text x="410" y="197" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
      MS-DOS Booting Order — Three Core System Files Loaded Into RAM
    </text>

    <rect x="44" y="207" width="218" height="34" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
    <text x="153" y="222" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#92400e" fontFamily="monospace">
      1. IO.SYS (Hidden)
    </text>
    <text x="153" y="235" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#78350f">
      Basic I/O &amp; Hardware Drivers
    </text>

    <line x1="262" y1="224" x2="294" y2="224" stroke="#334155" strokeWidth="1.8" markerEnd="url(#bt-arr)" />

    <rect x="298" y="207" width="224" height="34" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
    <text x="410" y="222" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#92400e" fontFamily="monospace">
      2. MSDOS.SYS (Hidden)
    </text>
    <text x="410" y="235" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#78350f">
      DOS Core Kernel &amp; File Mgmt
    </text>

    <line x1="522" y1="224" x2="554" y2="224" stroke="#334155" strokeWidth="1.8" markerEnd="url(#bt-arr)" />

    <rect x="558" y="207" width="220" height="34" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
    <text x="668" y="222" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      3. COMMAND.COM
    </text>
    <text x="668" y="235" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#1e40af">
      Command Interpreter (C:\&gt;)
    </text>
  </svg>
);

/* ============================================================================
   3. CUI (CHARACTER USER INTERFACE) VS GUI (WIMP PARADIGM)
   ============================================================================ */
export const CuiVsGuiWimpSvg = () => (
  <svg
    viewBox="0 0 820 260"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Visual Comparison Between Character User Interface CUI and Graphical User Interface GUI with WIMP Elements"
  >
    {/* Left Panel: CUI Terminal */}
    <rect x="8" y="8" width="386" height="244" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="2" />
    <rect x="8" y="8" width="386" height="32" rx="14" fill="#1e293b" />
    <rect x="8" y="26" width="386" height="14" fill="#1e293b" />
    <text x="201" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill="#e2e8f0" fontFamily="monospace">
      CUI — Character User Interface (MS-DOS)
    </text>

    <text x="26" y="68" fontSize="11.5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">
      Microsoft(R) MS-DOS Version 6.22
    </text>
    <text x="26" y="96" fontSize="12" fontWeight="700" fill="#4ade80" fontFamily="monospace">
      C:\&gt; DIR
    </text>
    <text x="26" y="118" fontSize="11" fontWeight="600" fill="#e2e8f0" fontFamily="monospace">
      NOTES    TXT     1,240  06-25-26
    </text>
    <text x="26" y="136" fontSize="11" fontWeight="600" fill="#e2e8f0" fontFamily="monospace">
      CLASS8   &lt;DIR&gt;          06-25-26
    </text>
    <text x="26" y="164" fontSize="12" fontWeight="700" fill="#4ade80" fontFamily="monospace">
      C:\&gt; COPY NOTES.TXT D:\BACKUP_
    </text>

    <rect x="24" y="190" width="354" height="48" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
    <text x="201" y="210" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#f8fafc">
      • Keyboard ONLY • Must memorize exact commands
    </text>
    <text x="201" y="228" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#93c5fd">
      • Fast &amp; uses very little RAM, but hard for beginners
    </text>

    {/* Right Panel: GUI with WIMP Callouts */}
    <rect x="412" y="8" width="400" height="244" rx="14" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
    {/* Menu Bar (M) */}
    <rect x="412" y="8" width="400" height="32" rx="14" fill="#1e3a8a" />
    <rect x="412" y="26" width="400" height="14" fill="#1e3a8a" />
    <text x="428" y="28" fontSize="10.5" fontWeight="700" fill="#ffffff">
      File   Edit   View   Help
    </text>
    <rect x="652" y="14" width="146" height="20" rx="10" fill="#fef3c7" />
    <text x="725" y="27.5" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#92400e">
      M = Menus
    </text>

    {/* Desktop Icons (I) */}
    <rect x="428" y="54" width="46" height="44" rx="8" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
    <rect x="438" y="62" width="26" height="20" rx="3" fill="#fbbf24" />
    <text x="451" y="93" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e3a8a">Folder</text>

    <rect x="428" y="108" width="46" height="44" rx="8" fill="#ffffff" stroke="#10b981" strokeWidth="1.5" />
    <rect x="439" y="116" width="24" height="20" rx="3" fill="#34d399" />
    <text x="451" y="147" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065f46">Notes</text>

    <rect x="424" y="160" width="66" height="20" rx="10" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
    <text x="457" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065f46">
      I = Icons
    </text>

    {/* Application Window (W) */}
    <rect x="508" y="54" width="286" height="128" rx="10" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.8" />
    <rect x="508" y="54" width="286" height="24" rx="10" fill="#dbeafe" />
    <rect x="508" y="68" width="286" height="10" fill="#dbeafe" />
    <text x="522" y="70" fontSize="10.5" fontWeight="800" fill="#1e3a8a">
      W = Window (Notes.txt)
    </text>
    <circle cx="776" cy="66" r="5" fill="#ef4444" />
    <circle cx="760" cy="66" r="5" fill="#f59e0b" />
    <circle cx="744" cy="66" r="5" fill="#10b981" />

    <text x="524" y="104" fontSize="10.5" fontWeight="600" fill="#334155">
      Click icons &amp; buttons visually!
    </text>
    <rect x="524" y="118" width="76" height="26" rx="6" fill="#2563eb" />
    <text x="562" y="135" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">Save</text>

    {/* Mouse Pointer (P) */}
    <polygon
      points="612,126 612,158 621,150 628,162 633,159 626,147 636,147"
      fill="#0f172a"
      stroke="#ffffff"
      strokeWidth="1.4"
    />
    <rect x="646" y="142" width="108" height="20" rx="10" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="1.2" />
    <text x="700" y="155.5" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#5b21b6">
      P = Pointer
    </text>

    {/* Bottom GUI Strip */}
    <rect x="428" y="194" width="366" height="44" rx="8" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.3" />
    <text x="611" y="213" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a">
      GUI = WIMP (Windows, Icons, Menus, Pointers)
    </text>
    <text x="611" y="229" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
      User-friendly • Supports Mouse &amp; Touch • Multitasking (Windows, macOS, Android, iOS)
    </text>
  </svg>
);