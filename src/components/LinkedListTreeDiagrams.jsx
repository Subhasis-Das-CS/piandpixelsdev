import React from 'react';

/* ============================================================================
   1. SINGLY VS DOUBLY LINKED LIST MEMORY LAYOUT & POINTER REWIRING
   ============================================================================ */
export const SinglyDoublyLinkedListSvg = () => (
  <svg
    viewBox="0 0 820 315"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Singly Linked List and Doubly Linked List Node Memory Structure with Pointer Links"
  >
    <defs>
      <marker id="ll-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
      <marker id="ll-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
      <marker id="ll-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
      </marker>
    </defs>

    {/* Top Panel: Singly Linked List */}
    <rect x="8" y="8" width="804" height="134" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="26" y="30" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
      1. Singly Linked List (Each Node: [ data | next ]) — Unidirectional Traversal (start → null)
    </text>

    {/* start pointer */}
    <rect x="26" y="64" width="66" height="36" rx="7" fill="#0f172a" />
    <text x="59" y="86" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      start
    </text>
    <line x1="92" y1="82" x2="132" y2="82" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#ll-blue)" />

    {/* 3 SLL Nodes */}
    {[
      { val: '10', x: 138, last: false },
      { val: '20', x: 332, last: false },
      { val: '30', x: 526, last: true },
    ].map((n) => (
      <g key={`sll-${n.val}`}>
        <rect x={n.x} y="56" width="82" height="52" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
        <rect x={n.x + 82} y="56" width="54" height="52" rx="6" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.8" />
        <text x={n.x + 41} y="88" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
          {n.val}
        </text>
        <text x={n.x + 41} y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">data</text>
        <text x={n.x + 109} y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">next</text>
        {!n.last ? (
          <>
            <circle cx={n.x + 109} cy="82" r="4.5" fill="#1d4ed8" />
            <line x1={n.x + 114} y1="82" x2={n.x + 190} y2="82" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#ll-blue)" />
          </>
        ) : (
          <>
            <text x={n.x + 109} y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#be123c" fontFamily="monospace">
              null
            </text>
            <rect x="688" y="64" width="106" height="36" rx="8" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.3" />
            <text x="741" y="86" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239">
              End of List
            </text>
          </>
        )}
      </g>
    ))}

    {/* Bottom Panel: Doubly Linked List */}
    <rect x="8" y="158" width="804" height="149" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="26" y="180" fontSize="12.5" fontWeight="800" fill="#065f46">
      2. Doubly Linked List (Each DNode: [ left/prev | data | right/next ]) — Bidirectional Traversal
    </text>

    {/* head & tail badges */}
    <rect x="26" y="218" width="60" height="34" rx="7" fill="#065f46" />
    <text x="56" y="239" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      head
    </text>
    <line x1="86" y1="235" x2="118" y2="235" stroke="#059669" strokeWidth="2.2" markerEnd="url(#ll-grn)" />

    {[
      { val: '10', x: 124, first: true, last: false },
      { val: '20', x: 326, first: false, last: false },
      { val: '30', x: 528, first: false, last: true },
    ].map((n) => (
      <g key={`dll-${n.val}`}>
        {/* left/prev box */}
        <rect x={n.x} y="208" width="46" height="52" rx="5" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.6" />
        {/* data box */}
        <rect x={n.x + 46} y="208" width="62" height="52" rx="5" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
        {/* right/next box */}
        <rect x={n.x + 108} y="208" width="46" height="52" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />

        <text x={n.x + 77} y="240" textAnchor="middle" fontSize="16" fontWeight="800" fill="#065f46" fontFamily="monospace">
          {n.val}
        </text>
        <text x={n.x + 23} y="274" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#6d28d9">prev</text>
        <text x={n.x + 77} y="274" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#047857">data</text>
        <text x={n.x + 131} y="274" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#047857">next</text>

        {n.first && (
          <text x={n.x + 23} y="238" textAnchor="middle" fontSize="10" fontWeight="800" fill="#be123c" fontFamily="monospace">
            null
          </text>
        )}
        {n.last && (
          <text x={n.x + 131} y="238" textAnchor="middle" fontSize="10" fontWeight="800" fill="#be123c" fontFamily="monospace">
            null
          </text>
        )}

        {!n.last && (
          <>
            {/* Forward next arrow */}
            <circle cx={n.x + 131} cy="224" r="3.8" fill="#059669" />
            <line x1={n.x + 135} y1="224" x2={n.x + 198} y2="224" stroke="#059669" strokeWidth="2" markerEnd="url(#ll-grn)" />
            {/* Backward prev arrow */}
            <circle cx={n.x + 225} cy="246" r="3.8" fill="#7c3aed" />
            <line x1={n.x + 221} y1="246" x2={n.x + 158} y2="246" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#ll-pur)" />
          </>
        )}
      </g>
    ))}

    {/* tail pointer */}
    <rect x="728" y="218" width="66" height="34" rx="7" fill="#5b21b6" />
    <text x="761" y="239" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff" fontFamily="monospace">
      tail
    </text>
    <line x1="728" y1="235" x2="686" y2="235" stroke="#7c3aed" strokeWidth="2.2" markerEnd="url(#ll-pur)" />

    <text x="410" y="297" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
      Insert at Front Rule: ALWAYS link newNode.next = start FIRST, then update start = newNode (never lose the list!)
    </text>
  </svg>
);

/* ============================================================================
   2. LINKED STACK (top) VS LINKED QUEUE (front & rear) VS CIRCULAR LINKED QUEUE
   ============================================================================ */
export const LinkedStackQueueSvg = () => (
  <svg
    viewBox="0 0 820 265"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Linked Stack using top pointer versus Linked Queue using front and rear pointers"
  >
    <defs>
      <marker id="lsq-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
      <marker id="lsq-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
      <marker id="lsq-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
      </marker>
    </defs>

    {/* Left Panel: Linked Stack */}
    <rect x="8" y="8" width="388" height="249" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="8" y="8" width="388" height="34" rx="14" fill="#1e3a8a" />
    <rect x="8" y="26" width="388" height="16" fill="#1e3a8a" />
    <text x="202" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
      Linked Stack (O(1) push &amp; pop at TOP)
    </text>

    {/* top pointer */}
    <rect x="26" y="72" width="54" height="32" rx="6" fill="#0f172a" />
    <text x="53" y="92" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">top</text>
    <line x1="80" y1="88" x2="112" y2="88" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#lsq-b)" />

    {[
      { val: '30', x: 118, tag: 'Latest' },
      { val: '20', x: 208, tag: '' },
      { val: '10', x: 298, tag: 'null' },
    ].map((n, i) => (
      <g key={`ls-${n.val}`}>
        <rect x={n.x} y="66" width="44" height="44" rx="5" fill={i === 0 ? '#dbeafe' : '#ffffff'} stroke="#1d4ed8" strokeWidth="1.8" />
        <rect x={n.x + 44} y="66" width="24" height="44" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.6" />
        <text x={n.x + 22} y="93" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
          {n.val}
        </text>
        {i < 2 ? (
          <line x1={n.x + 56} y1="88" x2={n.x + 86} y2="88" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#lsq-b)" />
        ) : (
          <text x={n.x + 56} y="92" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#be123c" fontFamily="monospace">∅</text>
        )}
      </g>
    ))}

    <rect x="24" y="130" width="356" height="112" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.3" />
    <text x="38" y="152" fontSize="11" fontWeight="800" fill="#1e3a8a">• Push(n) = Insert at Front — O(1):</text>
    <text x="48" y="170" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="monospace">p.link = top;  top = p;</text>
    <text x="38" y="196" fontSize="11" fontWeight="800" fill="#be123c">• Pop() = Delete from Front — O(1):</text>
    <text x="48" y="214" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="monospace">val = top.data;  top = top.link;</text>
    <text x="38" y="234" fontSize="10" fontWeight="700" fill="#64748b">✓ No fixed capacity — never overflows unless RAM is full!</text>

    {/* Right Panel: Linked Queue */}
    <rect x="412" y="8" width="400" height="249" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="412" y="8" width="400" height="34" rx="14" fill="#065f46" />
    <rect x="412" y="26" width="400" height="16" fill="#065f46" />
    <text x="612" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
      Linked Queue (front = Dequeue, rear = Enqueue)
    </text>

    {[
      { val: '10', x: 446 },
      { val: '20', x: 558 },
      { val: '30', x: 670 },
    ].map((n, i) => (
      <g key={`lq-${n.val}`}>
        <rect x={n.x} y="82" width="50" height="44" rx="5" fill={i === 0 ? '#d1fae5' : i === 2 ? '#ede9fe' : '#ffffff'} stroke={i === 2 ? '#7c3aed' : '#059669'} strokeWidth="1.8" />
        <rect x={n.x + 50} y="82" width="28" height="44" rx="5" fill="#f8fafc" stroke={i === 2 ? '#7c3aed' : '#059669'} strokeWidth="1.6" />
        <text x={n.x + 25} y="109" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a" fontFamily="monospace">
          {n.val}
        </text>
        {i < 2 ? (
          <line x1={n.x + 64} y1="104" x2={n.x + 108} y2="104" stroke="#059669" strokeWidth="2" markerEnd="url(#lsq-g)" />
        ) : (
          <text x={n.x + 64} y="108" textAnchor="middle" fontSize="10" fontWeight="800" fill="#be123c" fontFamily="monospace">∅</text>
        )}
      </g>
    ))}

    {/* front & rear labels above */}
    <text x="476" y="61" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857" fontFamily="monospace">front (Delete)</text>
    <line x1="476" y1="66" x2="476" y2="79" stroke="#059669" strokeWidth="2" markerEnd="url(#lsq-g)" />

    <text x="704" y="61" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6d28d9" fontFamily="monospace">rear (Insert)</text>
    <line x1="704" y1="66" x2="704" y2="79" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#lsq-p)" />

    <rect x="428" y="142" width="368" height="100" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.3" />
    <text x="442" y="164" fontSize="11" fontWeight="800" fill="#6d28d9">• Enqueue(v) at Rear — O(1):</text>
    <text x="452" y="181" fontSize="10.2" fontWeight="700" fill="#334155" fontFamily="monospace">rear.next = p; rear = p; (if empty: f=r=p)</text>
    <text x="442" y="206" fontSize="11" fontWeight="800" fill="#047857">• Dequeue() at Front — O(1):</text>
    <text x="452" y="223" fontSize="10.2" fontWeight="700" fill="#334155" fontFamily="monospace">front = front.next; (if null: rear = null!)</text>
  </svg>
);

/* ============================================================================
   3. BINARY TREE ANATOMY — ROOT, INTERNAL, LEAVES, LEVELS, HEIGHT & DEPTH
   ============================================================================ */
export const BinaryTreeAnatomySvg = () => {
  const nodes = [
    { id: 'A', x: 310, y: 56, type: 'root' },
    { id: 'B', x: 180, y: 128, type: 'internal' },
    { id: 'C', x: 440, y: 128, type: 'internal' },
    { id: 'D', x: 112, y: 200, type: 'leaf' },
    { id: 'E', x: 248, y: 200, type: 'internal' },
    { id: 'F', x: 382, y: 200, type: 'leaf' },
    { id: 'G', x: 498, y: 200, type: 'leaf' },
    { id: 'H', x: 205, y: 272, type: 'leaf' },
    { id: 'I', x: 292, y: 272, type: 'leaf' },
  ];
  const edges = [
    ['A', 'B'], ['A', 'C'],
    ['B', 'D'], ['B', 'E'],
    ['C', 'F'], ['C', 'G'],
    ['E', 'H'], ['E', 'I'],
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox="0 0 820 330"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Binary Tree Terminology Showing Root, Internal Nodes, Leaf Nodes, Levels, and Subtrees"
    >
      <rect x="8" y="8" width="804" height="314" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />

      {/* Level Dashed Guides */}
      {[
        { lvl: 'Level 0', y: 56 },
        { lvl: 'Level 1', y: 128 },
        { lvl: 'Level 2', y: 200 },
        { lvl: 'Level 3', y: 272 },
      ].map((l) => (
        <g key={l.lvl}>
          <line x1="74" y1={l.y} x2="540" y2={l.y} stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="66" y={l.y + 4} textAnchor="end" fontSize="10.5" fontWeight="800" fill="#64748b">
            {l.lvl}
          </text>
        </g>
      ))}

      {/* Edges */}
      {edges.map(([u, v]) => (
        <line
          key={`${u}-${v}`}
          x1={byId[u].x}
          y1={byId[u].y}
          x2={byId[v].x}
          y2={byId[v].y}
          stroke="#475569"
          strokeWidth="2.2"
        />
      ))}

      {/* Siblings Annotation between D & E */}
      <path d="M 134 200 L 226 200" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="180" y="194" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6d28d9">
        Siblings
      </text>

      {/* Nodes */}
      {nodes.map((n) => {
        const style =
          n.type === 'root'
            ? { fill: '#1e3a8a', stroke: '#1e3a8a', txt: '#ffffff' }
            : n.type === 'internal'
            ? { fill: '#dbeafe', stroke: '#1d4ed8', txt: '#1e3a8a' }
            : { fill: '#d1fae5', stroke: '#059669', txt: '#065f46' };
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="20" fill={style.fill} stroke={style.stroke} strokeWidth="2.2" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={style.txt} fontFamily="monospace">
              {n.id}
            </text>
          </g>
        );
      })}

      {/* Root callout */}
      <text x="342" y="48" fontSize="10.5" fontWeight="800" fill="#1e3a8a">← Root (Depth = 0)</text>

      {/* Right Summary Box */}
      <rect x="556" y="26" width="240" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
      <text x="676" y="50" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">
        Tree Properties (ISC Key)
      </text>

      {/* Color Legend */}
      <circle cx="576" cy="76" r="7" fill="#1e3a8a" />
      <text x="590" y="80" fontSize="11" fontWeight="700" fill="#0f172a">Root Node: A</text>

      <circle cx="576" cy="100" r="7" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.6" />
      <text x="590" y="104" fontSize="11" fontWeight="700" fill="#0f172a">Internal Nodes: A, B, C, E (4)</text>

      <circle cx="576" cy="124" r="7" fill="#d1fae5" stroke="#059669" strokeWidth="1.6" />
      <text x="590" y="128" fontSize="11" fontWeight="700" fill="#0f172a">Leaves / External: D, F, G, H, I (5)</text>

      <line x1="570" y1="144" x2="782" y2="144" stroke="#e2e8f0" strokeWidth="1.2" />

      <text x="572" y="166" fontSize="11" fontWeight="700" fill="#334155">• Size (Total Nodes): 9</text>
      <text x="572" y="188" fontSize="11" fontWeight="700" fill="#334155">• Total Edges: N − 1 = 8</text>
      <text x="572" y="210" fontSize="11" fontWeight="700" fill="#334155">• Height (Edges): 3 (Levels: 4)</text>
      <text x="572" y="232" fontSize="11" fontWeight="700" fill="#334155">• Degree of Node B: 2</text>
      <text x="572" y="254" fontSize="11" fontWeight="700" fill="#334155">• Degree of Leaf H: 0</text>
      <text x="572" y="276" fontSize="11" fontWeight="700" fill="#1d4ed8">• Left Subtree Size: 5 (B,D,E,H,I)</text>
      <text x="572" y="294" fontSize="11" fontWeight="700" fill="#047857">• Right Subtree Size: 3 (C,F,G)</text>
    </svg>
  );
};

/* ============================================================================
   4. FOUR SPECIAL BINARY TREE TYPES (STRICT/FULL, COMPLETE, PERFECT, SKEWED)
   ============================================================================ */
export const BinaryTreeTypesSvg = () => {
  const drawMiniTree = (x0, title, subtitle, nodes, edges, color) => {
    const map = Object.fromEntries(nodes.map((n) => [n.id, n]));
    return (
      <g>
        <rect x={x0} y="10" width="194" height="202" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x={x0 + 97} y="32" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={color.stroke}>
          {title}
        </text>
        <text x={x0 + 97} y="47" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#64748b">
          {subtitle}
        </text>
        {edges.map(([u, v]) => (
          <line key={`${title}-${u}-${v}`} x1={x0 + map[u].x} y1={map[u].y} x2={x0 + map[v].x} y2={map[v].y} stroke="#64748b" strokeWidth="1.8" />
        ))}
        {nodes.map((n) => (
          <circle
            key={`${title}-${n.id}`}
            cx={x0 + n.x}
            cy={n.y}
            r="11.5"
            fill={color.fill}
            stroke={color.stroke}
            strokeWidth="1.8"
          />
        ))}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 820 222"
      className="w-full max-w-4xl mx-auto h-auto select-none"
      role="img"
      aria-label="Comparison of Full Strict, Complete, Perfect, and Skewed Binary Trees"
    >
      {/* 1. Strict / Full Binary Tree (0 or 2 children) */}
      {drawMiniTree(
        8,
        '1. Strict (Full) BT',
        'Every node has 0 or 2 children',
        [
          { id: 1, x: 97, y: 74 },
          { id: 2, x: 54, y: 120 },
          { id: 3, x: 140, y: 120 },
          { id: 4, x: 30, y: 170 },
          { id: 5, x: 78, y: 170 },
        ],
        [[1, 2], [1, 3], [2, 4], [2, 5]],
        { fill: '#dbeafe', stroke: '#1d4ed8' }
      )}

      {/* 2. Complete Binary Tree (filled left-to-right) */}
      {drawMiniTree(
        211,
        '2. Complete BT',
        'Levels full; last filled left→right',
        [
          { id: 1, x: 97, y: 74 },
          { id: 2, x: 54, y: 120 },
          { id: 3, x: 140, y: 120 },
          { id: 4, x: 30, y: 170 },
          { id: 5, x: 78, y: 170 },
          { id: 6, x: 118, y: 170 },
        ],
        [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]],
        { fill: '#d1fae5', stroke: '#059669' }
      )}

      {/* 3. Perfect Binary Tree (all 2^h - 1 nodes full) */}
      {drawMiniTree(
        414,
        '3. Perfect BT',
        'All internal deg 2, same leaf depth',
        [
          { id: 1, x: 97, y: 74 },
          { id: 2, x: 54, y: 120 },
          { id: 3, x: 140, y: 120 },
          { id: 4, x: 30, y: 170 },
          { id: 5, x: 78, y: 170 },
          { id: 6, x: 116, y: 170 },
          { id: 7, x: 164, y: 170 },
        ],
        [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]],
        { fill: '#ede9fe', stroke: '#7c3aed' }
      )}

      {/* 4. Skewed / Degenerate Binary Tree (O(n) worst case) */}
      {drawMiniTree(
        617,
        '4. Skewed BT',
        'Max 1 child/node (Linked List!)',
        [
          { id: 1, x: 54, y: 70 },
          { id: 2, x: 82, y: 106 },
          { id: 3, x: 110, y: 142 },
          { id: 4, x: 138, y: 178 },
        ],
        [[1, 2], [2, 3], [3, 4]],
        { fill: '#ffe4e6', stroke: '#e11d48' }
      )}
    </svg>
  );
};

/* ============================================================================
   5. TREE TRAVERSALS (PRE/IN/POST) & RECONSTRUCTION FROM PREORDER + INORDER
   ============================================================================ */
export const TreeTraversalsReconstructSvg = () => (
  <svg
    viewBox="0 0 820 260"
    className="w-full max-w-4xl mx-auto h-auto select-none"
    role="img"
    aria-label="Binary Tree Traversals and Reconstructing a Tree From Preorder and Inorder Sequences"
  >
    {/* Left Panel: Standard Traversal Tree */}
    <rect x="8" y="8" width="384" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="200" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">
      Traversals on BST (Root = 50)
    </text>

    {/* Edges */}
    <line x1="200" y1="62" x2="124" y2="108" stroke="#475569" strokeWidth="2" />
    <line x1="200" y1="62" x2="276" y2="108" stroke="#475569" strokeWidth="2" />
    <line x1="124" y1="108" x2="86" y2="154" stroke="#475569" strokeWidth="2" />
    <line x1="124" y1="108" x2="162" y2="154" stroke="#475569" strokeWidth="2" />
    <line x1="276" y1="108" x2="314" y2="154" stroke="#475569" strokeWidth="2" />

    {[
      { v: '50', x: 200, y: 62, fill: '#1e3a8a', txt: '#ffffff' },
      { v: '30', x: 124, y: 108, fill: '#dbeafe', txt: '#1e3a8a' },
      { v: '70', x: 276, y: 108, fill: '#dbeafe', txt: '#1e3a8a' },
      { v: '20', x: 86, y: 154, fill: '#d1fae5', txt: '#065f46' },
      { v: '40', x: 162, y: 154, fill: '#d1fae5', txt: '#065f46' },
      { v: '80', x: 314, y: 154, fill: '#d1fae5', txt: '#065f46' },
    ].map((n) => (
      <g key={n.v}>
        <circle cx={n.x} cy={n.y} r="17" fill={n.fill} stroke="#1d4ed8" strokeWidth="1.8" />
        <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={n.txt} fontFamily="monospace">
          {n.v}
        </text>
      </g>
    ))}

    <rect x="22" y="182" width="356" height="60" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
    <text x="34" y="199" fontSize="10.5" fontWeight="800" fill="#1e3a8a" fontFamily="monospace">
      Preorder (N-L-R): 50, 30, 20, 40, 70, 80
    </text>
    <text x="34" y="216" fontSize="10.5" fontWeight="800" fill="#065f46" fontFamily="monospace">
      Inorder  (L-N-R): 20, 30, 40, 50, 70, 80 (Sorted!)
    </text>
    <text x="34" y="233" fontSize="10.5" fontWeight="800" fill="#6d28d9" fontFamily="monospace">
      Postorder(L-R-N): 20, 40, 30, 80, 70, 50
    </text>

    {/* Right Panel: Reconstructed Tree from DSA Test C */}
    <rect x="408" y="8" width="404" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="610" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5b21b6">
      DSA Test C: Reconstruct From Pre + Inorder
    </text>
    <text x="610" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="monospace">
      Pre: [3, 9, 20, 15, 7]  |  In: [9, 3, 15, 20, 7]
    </text>

    {/* Reconstructed Tree Edges */}
    <line x1="590" y1="84" x2="518" y2="136" stroke="#475569" strokeWidth="2" />
    <line x1="590" y1="84" x2="662" y2="136" stroke="#475569" strokeWidth="2" />
    <line x1="662" y1="136" x2="616" y2="192" stroke="#475569" strokeWidth="2" />
    <line x1="662" y1="136" x2="708" y2="192" stroke="#475569" strokeWidth="2" />

    {[
      { v: '3', x: 590, y: 84, fill: '#6d28d9', txt: '#ffffff' },
      { v: '9', x: 518, y: 136, fill: '#d1fae5', txt: '#065f46' },
      { v: '20', x: 662, y: 136, fill: '#ede9fe', txt: '#4c1d95' },
      { v: '15', x: 616, y: 192, fill: '#d1fae5', txt: '#065f46' },
      { v: '7', x: 708, y: 192, fill: '#d1fae5', txt: '#065f46' },
    ].map((n) => (
      <g key={`rec-${n.v}`}>
        <circle cx={n.x} cy={n.y} r="18" fill={n.fill} stroke="#6d28d9" strokeWidth="2" />
        <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="12" fontWeight="800" fill={n.txt} fontFamily="monospace">
          {n.v}
        </text>
      </g>
    ))}

    <text x="610" y="236" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#5b21b6">
      1st of Preorder = Root (3) → Split Inorder into Left [9] &amp; Right [15, 20, 7]
    </text>
  </svg>
);