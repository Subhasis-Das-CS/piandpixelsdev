import React from 'react';

/* ============================================================================
   1. STACK (LIFO) ARCHITECTURE — PUSH, POP, UNDERFLOW & OVERFLOW STATES
   ============================================================================ */
export const StackOperationsSvg = () => (
  <svg
    viewBox="0 0 820 285"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Stack LIFO Operations Showing Underflow, Push, Pop, and Overflow States"
  >
    <defs>
      <marker id="st-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
      <marker id="st-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
      <marker id="st-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
    </defs>

    {/* Panel 1: Empty Stack (Underflow) */}
    <rect x="8" y="8" width="184" height="269" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="100" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9f1239">
      1. Empty (Underflow)
    </text>
    <path d="M 52 72 L 52 216 L 148 216 L 148 72" fill="none" stroke="#334155" strokeWidth="2.4" />
    {[3, 2, 1, 0].map((idx, k) => (
      <g key={`e-${idx}`}>
        <rect x="58" y={78 + k * 34} width="84" height="29" rx="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="42" y={97 + k * 34} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">{idx}</text>
      </g>
    ))}
    <text x="100" y="239" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#be123c" fontFamily="monospace">
      top = -1
    </text>
    <text x="100" y="257" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
      pop() → UNDERFLOW
    </text>

    {/* Panel 2: After push(10), push(20), push(30) */}
    <rect x="210" y="8" width="194" height="269" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="307" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
      2. push(10, 20, 30)
    </text>
    {/* Push arrow */}
    <path d="M 307 42 L 307 76" stroke="#059669" strokeWidth="2.2" markerEnd="url(#st-grn)" />
    <text x="352" y="60" fontSize="10" fontWeight="800" fill="#047857">push(30)</text>

    <path d="M 254 72 L 254 216 L 350 216 L 350 72" fill="none" stroke="#334155" strokeWidth="2.4" />
    {[
      { idx: 3, val: '', fill: '#ffffff', stroke: '#e2e8f0', txt: '#94a3b8' },
      { idx: 2, val: '30', fill: '#d1fae5', stroke: '#059669', txt: '#065f46' },
      { idx: 1, val: '20', fill: '#dbeafe', stroke: '#2563eb', txt: '#1e3a8a' },
      { idx: 0, val: '10', fill: '#dbeafe', stroke: '#2563eb', txt: '#1e3a8a' },
    ].map((slot, k) => (
      <g key={`p-${slot.idx}`}>
        <rect x="260" y={78 + k * 34} width="84" height="29" rx="5" fill={slot.fill} stroke={slot.stroke} strokeWidth="1.6" />
        <text x="244" y={97 + k * 34} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">{slot.idx}</text>
        {slot.val && (
          <text x="302" y={97 + k * 34} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={slot.txt} fontFamily="monospace">
            {slot.val}
          </text>
        )}
      </g>
    ))}
    <line x1="388" y1="126" x2="353" y2="126" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#st-blue)" />
    <text x="392" y="130" fontSize="10" fontWeight="800" fill="#1d4ed8">top</text>
    <text x="307" y="239" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      top = 2 (LIFO)
    </text>
    <text x="307" y="257" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
      ++top, then S[top] = x
    </text>

    {/* Panel 3: pop() returns 30 */}
    <rect x="422" y="8" width="194" height="269" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="519" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6b21a8">
      3. pop() → returns 30
    </text>
    {/* Pop arrow */}
    <path d="M 514 82 L 514 48" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#st-red)" />
    <text x="556" y="60" fontSize="10" fontWeight="800" fill="#dc2626">30 out!</text>

    <path d="M 466 72 L 466 216 L 562 216 L 562 72" fill="none" stroke="#334155" strokeWidth="2.4" />
    {[
      { idx: 3, val: '', fill: '#ffffff', stroke: '#e2e8f0', txt: '#94a3b8' },
      { idx: 2, val: '', fill: '#fff1f2', stroke: '#fda4af', txt: '#9f1239' },
      { idx: 1, val: '20', fill: '#ede9fe', stroke: '#7c3aed', txt: '#5b21b6' },
      { idx: 0, val: '10', fill: '#dbeafe', stroke: '#2563eb', txt: '#1e3a8a' },
    ].map((slot, k) => (
      <g key={`pop-${slot.idx}`}>
        <rect x="472" y={78 + k * 34} width="84" height="29" rx="5" fill={slot.fill} stroke={slot.stroke} strokeWidth="1.6" />
        <text x="456" y={97 + k * 34} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">{slot.idx}</text>
        {slot.val && (
          <text x="514" y={97 + k * 34} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={slot.txt} fontFamily="monospace">
            {slot.val}
          </text>
        )}
      </g>
    ))}
    <line x1="600" y1="160" x2="565" y2="160" stroke="#6b21a8" strokeWidth="2" markerEnd="url(#st-blue)" />
    <text x="604" y="164" fontSize="10" fontWeight="800" fill="#6b21a8">top</text>
    <text x="519" y="239" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5b21b6" fontFamily="monospace">
      top = 1
    </text>
    <text x="519" y="257" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
      val = S[top--]
    </text>

    {/* Panel 4: Full Stack (Overflow) */}
    <rect x="634" y="8" width="178" height="269" rx="12" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.5" />
    <text x="723" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
      4. Full (Overflow)
    </text>
    <path d="M 676 72 L 676 216 L 772 216 L 772 72" fill="none" stroke="#334155" strokeWidth="2.4" />
    {[
      { idx: 3, val: '40' },
      { idx: 2, val: '30' },
      { idx: 1, val: '20' },
      { idx: 0, val: '10' },
    ].map((slot, k) => (
      <g key={`f-${slot.idx}`}>
        <rect x="682" y={78 + k * 34} width="84" height="29" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
        <text x="666" y={97 + k * 34} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">{slot.idx}</text>
        <text x="724" y={97 + k * 34} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#92400e" fontFamily="monospace">
          {slot.val}
        </text>
      </g>
    ))}
    <text x="723" y="239" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309" fontFamily="monospace">
      top == cap - 1
    </text>
    <text x="723" y="257" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
      push() → OVERFLOW
    </text>
  </svg>
);

/* ============================================================================
   2. LINEAR QUEUE (FIFO) & THE FALSE OVERFLOW / MEMORY WASTAGE PROBLEM
   ============================================================================ */
export const LinearQueueDriftSvg = () => {
  const normalSlots = [
    { i: 0, v: '10', active: true },
    { i: 1, v: '20', active: true },
    { i: 2, v: '30', active: true },
    { i: 3, v: '', active: false },
    { i: 4, v: '', active: false },
  ];
  const driftSlots = [
    { i: 0, v: '✕', wasted: true },
    { i: 1, v: '✕', wasted: true },
    { i: 2, v: '✕', wasted: true },
    { i: 3, v: '40', active: true },
    { i: 4, v: '50', active: true },
  ];

  return (
    <svg
      viewBox="0 0 820 275"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Linear FIFO Queue Showing Normal Operation and False Overflow Memory Wastage"
    >
      <defs>
        <marker id="q-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
        </marker>
        <marker id="q-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
        </marker>
        <marker id="q-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
        </marker>
      </defs>

      {/* Top Panel: Normal FIFO Queue */}
      <rect x="8" y="8" width="804" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="800" fill="#1e3a8a">
        1. Normal Linear Queue (FIFO): Dequeue from FRONT (left), Enqueue at REAR (right)
      </text>

      {/* Dequeue Arrow */}
      <line x1="176" y1="74" x2="112" y2="74" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#q-red)" />
      <text x="64" y="70" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">DEQUEUE</text>
      <text x="64" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">(Delete Front)</text>

      {normalSlots.map((s) => {
        const x = 186 + s.i * 88;
        return (
          <g key={`n-${s.i}`}>
            <rect
              x={x}
              y="52"
              width="82"
              height="44"
              rx="7"
              fill={s.active ? '#dbeafe' : '#ffffff'}
              stroke={s.active ? '#1d4ed8' : '#cbd5e1'}
              strokeWidth="1.8"
            />
            <text x={x + 41} y="79" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
              {s.v}
            </text>
            <text x={x + 41} y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
              [{s.i}]
            </text>
          </g>
        );
      })}

      {/* Front & Rear indicators */}
      <text x="227" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">front = 0</text>
      <text x="403" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#059669">rear = 2</text>

      {/* Enqueue Arrow */}
      <line x1="714" y1="74" x2="646" y2="74" stroke="#059669" strokeWidth="2.2" markerEnd="url(#q-grn)" />
      <text x="762" y="70" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">ENQUEUE</text>
      <text x="762" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">(Insert Rear)</text>

      {/* Bottom Panel: False Overflow / Memory Wastage */}
      <rect x="8" y="144" width="804" height="123" rx="14" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.6" />
      <text x="26" y="166" fontSize="12" fontWeight="800" fill="#9f1239">
        2. Linear Queue Limitation — FALSE OVERFLOW (Memory Wastage Solved by Circular Queue!)
      </text>

      {driftSlots.map((s) => {
        const x = 186 + s.i * 88;
        return (
          <g key={`d-${s.i}`}>
            <rect
              x={x}
              y="188"
              width="82"
              height="44"
              rx="7"
              fill={s.wasted ? '#ffe4e6' : '#d1fae5'}
              stroke={s.wasted ? '#e11d48' : '#059669'}
              strokeWidth="1.8"
              strokeDasharray={s.wasted ? '5 3' : undefined}
            />
            <text
              x={x + 41}
              y="215"
              textAnchor="middle"
              fontSize="15"
              fontWeight="800"
              fill={s.wasted ? '#be123c' : '#065f46'}
              fontFamily="monospace"
            >
              {s.v}
            </text>
            <text x={x + 41} y="246" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
              [{s.i}]
            </text>
          </g>
        );
      })}

      {/* Wasted slots bracket */}
      <path d="M 188 250 L 188 256 L 442 256 L 442 250" fill="none" stroke="#be123c" strokeWidth="1.6" />
      <text x="315" y="182" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
        3 EMPTY slots permanently UNUSABLE!
      </text>
      <text x="491" y="182" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">front = 3</text>
      <text x="579" y="182" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">rear = 4</text>

      <rect x="646" y="188" width="152" height="54" rx="8" fill="#ffffff" stroke="#f43f5e" strokeWidth="1.4" />
      <text x="722" y="207" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239">
        rear == size - 1
      </text>
      <text x="722" y="222" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be123c">
        Reports OVERFLOW
      </text>
      <text x="722" y="236" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b">
        even with 3 free cells!
      </text>
    </svg>
  );
};

/* ============================================================================
   3. CIRCULAR QUEUE RING BUFFER (MODULO WRAP-AROUND: (rear + 1) % size)
   ============================================================================ */
export const CircularQueueRingSvg = () => {
  const cx = 215;
  const cy = 152;
  const r = 92;
  // 6 slots positioned clockwise starting from top (0..5)
  const slots = [
    { idx: 0, val: '60', role: 'rear', active: true, angle: -90 },
    { idx: 1, val: '', role: '', active: false, angle: -30 },
    { idx: 2, val: '30', role: 'front', active: true, angle: 30 },
    { idx: 3, val: '40', role: '', active: true, angle: 90 },
    { idx: 4, val: '50', role: '', active: true, angle: 150 },
    { idx: 5, val: '55', role: '', active: true, angle: 210 },
  ];

  return (
    <svg
      viewBox="0 0 820 305"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Circular Queue Ring Buffer Showing Modulo Wrap-Around From Index 5 Back to Index 0"
    >
      <defs>
        <marker id="cq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="289" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Ring Track */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 5" />

      {/* Highlighted Wrap-Around Arc from slot 5 (210 deg) to slot 0 (-90 deg) */}
      <path
        d="M 142 104 A 92 92 0 0 1 190 64"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="3.2"
        markerEnd="url(#cq-arr)"
      />
      <text x="92" y="72" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6d28d9">
        (5 + 1) % 6 = 0
      </text>
      <text x="92" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7c3aed">
        Modulo Wrap!
      </text>

      {/* Center Info */}
      <circle cx={cx} cy={cy} r="44" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">size = 6</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">CQ[0…5]</text>

      {/* 6 Ring Nodes */}
      {slots.map((s) => {
        const rad = (s.angle * Math.PI) / 180;
        const x = cx + r * Math.cos(rad);
        const y = cy + r * Math.sin(rad);
        const isFront = s.role === 'front';
        const isRear = s.role === 'rear';
        return (
          <g key={`cq-${s.idx}`}>
            <circle
              cx={x}
              cy={y}
              r="26"
              fill={isFront ? '#d1fae5' : isRear ? '#ede9fe' : s.active ? '#dbeafe' : '#ffffff'}
              stroke={isFront ? '#059669' : isRear ? '#7c3aed' : s.active ? '#2563eb' : '#cbd5e1'}
              strokeWidth={isFront || isRear ? '2.6' : '1.8'}
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill={isFront ? '#065f46' : isRear ? '#5b21b6' : '#1e3a8a'}
              fontFamily="monospace"
            >
              {s.val || '—'}
            </text>
            <text
              x={x + (x >= cx ? 34 : -34)}
              y={y - 6}
              textAnchor={x >= cx ? 'start' : 'end'}
              fontSize="10.5"
              fontWeight="800"
              fill="#475569"
              fontFamily="monospace"
            >
              [{s.idx}]
            </text>
            {isFront && (
              <text x={x + 34} y={y + 10} fontSize="10.5" fontWeight="800" fill="#047857">
                ← FRONT
              </text>
            )}
            {isRear && (
              <text x={x + 34} y={y + 10} fontSize="10.5" fontWeight="800" fill="#6d28d9">
                ← REAR (wrapped!)
              </text>
            )}
          </g>
        );
      })}

      {/* Right Side Rules Card */}
      <rect x="424" y="26" width="370" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x="609" y="51" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        Why rear = (rear + 1) % size Is Mandatory
      </text>

      <rect x="440" y="66" width="338" height="58" rx="8" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.2" />
      <text x="454" y="85" fontSize="11" fontWeight="800" fill="#9f1239">
        ✗ Using rear = rear + 1 fails at index 5:
      </text>
      <text x="454" y="103" fontSize="10.5" fontWeight="600" fill="#be123c" fontFamily="monospace">
        rear becomes 6 → ArrayIndexOutOfBounds!
      </text>
      <text x="454" y="117" fontSize="9.8" fontWeight="600" fill="#64748b">
        Cannot wrap back to freed slots [0], [1]
      </text>

      <rect x="440" y="136" width="338" height="62" rx="8" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.2" />
      <text x="454" y="155" fontSize="11" fontWeight="800" fill="#065f46">
        ✓ Modulo Wrap-Around Formula:
      </text>
      <text x="454" y="173" fontSize="11" fontWeight="800" fill="#047857" fontFamily="monospace">
        rear  = (rear  + 1) % size
      </text>
      <text x="454" y="190" fontSize="11" fontWeight="800" fill="#047857" fontFamily="monospace">
        front = (front + 1) % size
      </text>

      <rect x="440" y="210" width="338" height="54" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
      <text x="454" y="229" fontSize="11" fontWeight="800" fill="#1e3a8a">
        Overflow &amp; Empty Checks (front = rear = -1):
      </text>
      <text x="454" y="247" fontSize="10.5" fontWeight="700" fill="#1d4ed8" fontFamily="monospace">
        Full: (rear + 1) % size == front | Empty: front == -1
      </text>
    </svg>
  );
};

/* ============================================================================
   4. DOUBLE-ENDED QUEUE (DEQUE) — ALL 4 OPERATIONS & RESTRICTED VARIANTS
   ============================================================================ */
export const DequeEndsSvg = () => (
  <svg
    viewBox="0 0 820 250"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Double-Ended Queue Deque Showing Insertion and Deletion at Both Front and Rear Ends"
  >
    <defs>
      <marker id="dq-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
      <marker id="dq-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    <rect x="8" y="8" width="804" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
      Double-Ended Queue (Deque) — Supports Insert &amp; Delete at BOTH Front and Rear
    </text>

    {/* Left Operations (FRONT) */}
    <line x1="112" y1="84" x2="188" y2="84" stroke="#059669" strokeWidth="2.2" markerEnd="url(#dq-grn)" />
    <text x="106" y="88" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#047857" fontFamily="monospace">
      insertFront(x)
    </text>

    <line x1="188" y1="114" x2="112" y2="114" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#dq-red)" />
    <text x="106" y="118" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#dc2626" fontFamily="monospace">
      deleteFront()
    </text>

    {/* Deque Array Cells */}
    {[
      { i: 0, v: '' },
      { i: 1, v: '15', front: true },
      { i: 2, v: '25' },
      { i: 3, v: '35', rear: true },
      { i: 4, v: '' },
    ].map((c) => {
      const x = 198 + c.i * 86;
      return (
        <g key={`dq-${c.i}`}>
          <rect
            x={x}
            y="74"
            width="80"
            height="48"
            rx="7"
            fill={c.front ? '#d1fae5' : c.rear ? '#ede9fe' : c.v ? '#dbeafe' : '#ffffff'}
            stroke={c.front ? '#059669' : c.rear ? '#7c3aed' : c.v ? '#2563eb' : '#cbd5e1'}
            strokeWidth="1.8"
          />
          <text x={x + 40} y="104" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            {c.v}
          </text>
          <text x={x + 40} y="137" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">[{c.i}]</text>
          {c.front && (
            <text x={x + 40} y="65" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">front = 1</text>
          )}
          {c.rear && (
            <text x={x + 40} y="65" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6d28d9">rear = 3</text>
          )}
        </g>
      );
    })}

    {/* Right Operations (REAR) */}
    <line x1="708" y1="84" x2="632" y2="84" stroke="#059669" strokeWidth="2.2" markerEnd="url(#dq-grn)" />
    <text x="714" y="88" fontSize="10.5" fontWeight="800" fill="#047857" fontFamily="monospace">
      insertRear(x)
    </text>

    <line x1="632" y1="114" x2="708" y2="114" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#dq-red)" />
    <text x="714" y="118" fontSize="10.5" fontWeight="800" fill="#dc2626" fontFamily="monospace">
      deleteRear()
    </text>

    {/* Bottom Comparison Boxes: Input-Restricted vs Output-Restricted Deque */}
    <rect x="28" y="160" width="374" height="66" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.4" />
    <text x="215" y="181" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
      Input-Restricted Deque
    </text>
    <text x="215" y="199" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
      Insertion allowed at ONE end only (Rear)
    </text>
    <text x="215" y="215" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
      Deletion allowed at BOTH Front &amp; Rear
    </text>

    <rect x="418" y="160" width="374" height="66" rx="10" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.4" />
    <text x="605" y="181" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5b21b6">
      Output-Restricted Deque
    </text>
    <text x="605" y="199" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
      Deletion allowed at ONE end only (Front)
    </text>
    <text x="605" y="215" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6d28d9">
      Insertion allowed at BOTH Front &amp; Rear
    </text>
  </svg>
);