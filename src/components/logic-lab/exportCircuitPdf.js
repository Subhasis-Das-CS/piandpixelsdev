import {
  getNodeDimensions,
  getNodeInputCount,
  getInputPinPos,
  getOutputPinPos,
  stripOuterParens,
  SEVEN_SEG_PIN_LABELS,
  decodeSevenSegDigit,
} from './gateDefinitions';
import { evaluateCircuit, generateTruthTable } from './circuitEngine';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const buildBezierPath = (x1, y1, x2, y2) => {
  const dx = Math.max(46, Math.abs(x2 - x1) * 0.55);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
};

const PDF_SEVEN_SEG_POLYS = [
  '50,24 102,24 95,33 57,33',
  '104,26 112,33 108,80 100,74 102,35',
  '100,88 108,82 104,130 96,136 96,94',
  '45,137 94,137 88,128 52,128',
  '43,88 51,94 49,126 41,134 39,94',
  '47,26 54,35 52,74 44,80 43,34',
  '47,81 55,76 95,76 101,81 94,87 54,87',
];

const renderPrintableGateSvg = (node, val, segBits) => {
  const { width: w, height: h } = getNodeDimensions(node);
  const inputs = getNodeInputCount(node);
  const isHigh = val === 1;
  const stroke = isHigh ? '#059669' : '#1e293b';
  const fill = isHigh ? '#ecfdf5' : '#ffffff';

  if (node.type === 'INPUT') {
    const on = Boolean(node.value);
    const lbl = escapeHtml(node.label || 'A');
    return `
      <g transform="translate(${node.x}, ${node.y})">
        <rect x="0" y="0" width="${w - 10}" height="${h}" rx="10" fill="${on ? '#059669' : '#0f172a'}" stroke="${on ? '#047857' : '#334155'}" stroke-width="2" />
        <line x1="${w - 10}" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="${on ? '#059669' : '#475569'}" stroke-width="2.6" />
        <text x="22" y="${h / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff" font-family="monospace">${lbl}</text>
        <rect x="42" y="10" width="26" height="${h - 20}" rx="6" fill="${on ? '#d1fae5' : '#334155'}" />
        <text x="55" y="${h / 2 + 5}" text-anchor="middle" font-size="13" font-weight="900" fill="${on ? '#065f46' : '#f8fafc'}" font-family="monospace">${on ? '1' : '0'}</text>
        <circle cx="${w}" cy="${h / 2}" r="4.5" fill="${on ? '#059669' : '#2563eb'}" stroke="#ffffff" stroke-width="1.5" />
      </g>
    `;
  }

  if (node.type === 'OUTPUT') {
    const lbl = escapeHtml(node.label || 'F');
    const disp = val === null || val === undefined ? '—' : String(val);
    return `
      <g transform="translate(${node.x}, ${node.y})">
        <line x1="0" y1="${h / 2}" x2="12" y2="${h / 2}" stroke="${isHigh ? '#059669' : '#475569'}" stroke-width="2.6" />
        <rect x="12" y="0" width="${w - 12}" height="${h}" rx="12" fill="${isHigh ? '#059669' : '#0f172a'}" stroke="${isHigh ? '#047857' : '#334155'}" stroke-width="2" />
        <circle cx="35" cy="${h / 2}" r="9" fill="${isHigh ? '#6ee7b7' : '#475569'}" stroke="#ffffff" stroke-width="1.6" />
        <text x="67" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="${isHigh ? '#ecfdf5' : '#cbd5e1'}" font-family="monospace">${lbl}</text>
        <text x="67" y="40" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff" font-family="monospace">${disp}</text>
        <circle cx="0" cy="${h / 2}" r="4.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.6" />
      </g>
    `;
  }

  if (node.type === 'SEVEN_SEG') {
    const bits = Array.isArray(segBits) ? segBits : [0, 0, 0, 0, 0, 0, 0];
    const digit = escapeHtml(decodeSevenSegDigit(bits));
    const lbl = escapeHtml(node.label || '7-SEG');
    const pinsMarkup = SEVEN_SEG_PIN_LABELS.map((pl, idx) => {
      const ly = getInputPinPos(node, idx).y - node.y;
      const on = bits[idx] === 1;
      return `
        <line x1="0" y1="${ly}" x2="16" y2="${ly}" stroke="${on ? '#dc2626' : '#475569'}" stroke-width="2.2" />
        <circle cx="0" cy="${ly}" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5" />
        <text x="24" y="${ly + 3.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on ? '#fca5a5' : '#94a3b8'}" font-family="monospace">${pl}</text>
      `;
    }).join('');
    const segsMarkup = PDF_SEVEN_SEG_POLYS.map((pts, idx) => {
      const on = bits[idx] === 1;
      return `<polygon points="${pts}" fill="${on ? '#ef4444' : '#1e293b'}" stroke="${on ? '#fecaca' : '#0f172a'}" stroke-width="0.9" />`;
    }).join('');
    return `
      <g transform="translate(${node.x}, ${node.y})">
        ${pinsMarkup}
        <rect x="16" y="0" width="${w - 16}" height="${h}" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2" />
        <rect x="32" y="14" width="${w - 42}" height="136" rx="9" fill="#020617" stroke="#334155" stroke-width="1.4" />
        ${segsMarkup}
        <text x="64" y="170" text-anchor="middle" font-size="10" font-weight="800" fill="#cbd5e1" font-family="monospace">${lbl}</text>
        <rect x="96" y="156" width="26" height="19" rx="5" fill="#1e293b" />
        <text x="109" y="169" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fca5a5" font-family="monospace">${digit}</text>
      </g>
    `;
  }

  const stubEndX = node.type === 'XOR' || node.type === 'XNOR' ? 25 : 22;
  const inputStubs = Array.from({ length: inputs })
    .map((_, idx) => {
      const p = getInputPinPos(node, idx);
      const ly = p.y - node.y;
      return `
        <line x1="0" y1="${ly}" x2="${stubEndX}" y2="${ly}" stroke="#475569" stroke-width="2.2" />
        <circle cx="0" cy="${ly}" r="4.2" fill="#ffffff" stroke="#1e293b" stroke-width="1.6" />
      `;
    })
    .join('');

  const rY = (h - 12) / 2;
  let shape = '';

  if (node.type === 'AND' || node.type === 'NAND') {
    shape = `
      <path d="M 18 6 L 56 6 A 26 ${rY} 0 0 1 56 ${h - 6} L 18 ${h - 6} Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />
      ${node.type === 'NAND' ? `<circle cx="88" cy="${h / 2}" r="5.5" fill="#ffffff" stroke="${stroke}" stroke-width="2.2" />` : ''}
      <text x="48" y="${h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${isHigh ? '#065f46' : '#0f172a'}" font-family="sans-serif">${node.type}</text>
    `;
  } else if (node.type === 'OR' || node.type === 'NOR') {
    shape = `
      <path d="M 14 6 Q 32 ${h / 2} 14 ${h - 6} Q 64 ${h - 6} 86 ${h / 2} Q 64 6 14 6 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />
      ${node.type === 'NOR' ? `<circle cx="93" cy="${h / 2}" r="5.5" fill="#ffffff" stroke="${stroke}" stroke-width="2.2" />` : ''}
      <text x="49" y="${h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${isHigh ? '#065f46' : '#0f172a'}" font-family="sans-serif">${node.type}</text>
    `;
  } else if (node.type === 'XOR' || node.type === 'XNOR') {
    shape = `
      <path d="M 11 8 Q 27 ${h / 2} 11 ${h - 8}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />
      <path d="M 19 6 Q 36 ${h / 2} 19 ${h - 6} Q 68 ${h - 6} 90 ${h / 2} Q 68 6 19 6 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />
      ${node.type === 'XNOR' ? `<circle cx="97" cy="${h / 2}" r="5.5" fill="#ffffff" stroke="${stroke}" stroke-width="2.2" />` : ''}
      <text x="53" y="${h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isHigh ? '#065f46' : '#0f172a'}" font-family="sans-serif">${node.type}</text>
    `;
  } else if (node.type === 'NOT') {
    shape = `
      <polygon points="18,6 76,${h / 2} 18,${h - 6}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
      <circle cx="83" cy="${h / 2}" r="5.5" fill="#ffffff" stroke="${stroke}" stroke-width="2.2" />
      <text x="40" y="${h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isHigh ? '#065f46' : '#0f172a'}" font-family="sans-serif">NOT</text>
    `;
  }

  return `
    <g transform="translate(${node.x}, ${node.y})">
      ${inputStubs}
      <line x1="${w - 15}" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="${isHigh ? '#059669' : '#475569'}" stroke-width="2.2" />
      ${shape}
      <circle cx="${w}" cy="${h / 2}" r="4.5" fill="${isHigh ? '#059669' : '#2563eb'}" stroke="#ffffff" stroke-width="1.5" />
    </g>
  `;
};

const buildPrintableDiagramSvg = (nodes, wires, evaluation) => {
  if (!nodes.length) {
    return `<div style="padding:28px;text-align:center;color:#64748b;font-size:13px;">No gates on canvas.</div>`;
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  nodes.forEach((n) => {
    const { width, height } = getNodeDimensions(n);
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + width);
    maxY = Math.max(maxY, n.y + height);
  });

  const pad = 38;
  const vx = Math.floor(minX - pad);
  const vy = Math.floor(minY - pad);
  const vw = Math.max(360, Math.ceil(maxX - minX + pad * 2));
  const vh = Math.max(180, Math.ceil(maxY - minY + pad * 2));

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const wiresMarkup = wires
    .map((w) => {
      const fromNode = nodeMap.get(w.fromNodeId);
      const toNode = nodeMap.get(w.toNodeId);
      if (!fromNode || !toNode) return '';
      const start = getOutputPinPos(fromNode);
      const end = getInputPinPos(toNode, w.toPin);
      const d = buildBezierPath(start.x, start.y, end.x, end.y);
      const sig = evaluation.wireValues[w.id];
      const stroke = sig === 1 ? '#059669' : '#475569';
      return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sig === 1 ? 3 : 2.3}" stroke-linecap="round" />`;
    })
    .join('');

  const nodesMarkup = nodes
    .map((n) =>
      renderPrintableGateSvg(
        n,
        evaluation.nodeValues[n.id],
        evaluation.sevenSegStates?.[n.id]
      )
    )
    .join('');

  return `
    <svg viewBox="${vx} ${vy} ${vw} ${vh}" width="100%" style="max-height:440px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="pdf-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#cbd5e1" />
        </pattern>
      </defs>
      <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="12" fill="url(#pdf-dots)" opacity="0.65" />
      ${wiresMarkup}
      ${nodesMarkup}
    </svg>
  `;
};

export const exportCircuitPdf = ({
  nodes = [],
  wires = [],
  studentName = '',
  classLabel = '',
  title = 'Logic Circuit Lab Report',
}) => {
  const evaluation = evaluateCircuit(nodes, wires);
  const truthTable = generateTruthTable(nodes, wires);

  const inputs = nodes
    .filter((n) => n.type === 'INPUT')
    .sort((a, b) => (a.label || '').localeCompare(b.label || '', undefined, { numeric: true }));

  const dateStr = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const diagramSvg = buildPrintableDiagramSvg(nodes, wires, evaluation);

  const inputsBadgesHtml = inputs.length
    ? inputs
        .map(
          (inp) =>
            `<span class="pill ${inp.value ? 'pill-high' : 'pill-low'}">${escapeHtml(
              inp.label || 'A'
            )} = ${inp.value ? 1 : 0}</span>`
        )
        .join('')
    : '<span class="muted">No input switches</span>';

  const expressionsHtml = evaluation.outputs.length
    ? evaluation.outputs
        .map((o) => {
          const valStr = o.value === null ? '—' : String(o.value);
          return `
            <div class="expr-card">
              <div class="expr-left">
                <div class="expr-label">Output ${escapeHtml(o.label)}</div>
                <div class="expr-formula">${escapeHtml(o.label)} = ${escapeHtml(
            stripOuterParens(o.expression)
          )}</div>
              </div>
              <div class="expr-val ${o.value === 1 ? 'val-high' : 'val-low'}">${valStr}</div>
            </div>
          `;
        })
        .join('')
    : '<p class="muted">Connect an Output probe (F) to include Boolean expressions.</p>';

  let cardinalsHtml = '';
  if (truthTable.error) {
    cardinalsHtml = `<p class="warn-box">${escapeHtml(truthTable.error)}</p>`;
  } else {
    cardinalsHtml = truthTable.outputs
      .map(
        (out) => `
        <div class="cardinal-box">
          <div class="cardinal-head">Output <strong>${escapeHtml(out.label)}</strong></div>
          <div class="cardinal-row"><span class="tag tag-sop">Cardinal SOP</span><code>${escapeHtml(
            out.cardinalSop
          )}</code></div>
          <div class="cardinal-row"><span class="tag tag-pos">Cardinal POS</span><code>${escapeHtml(
            out.cardinalPos
          )}</code></div>
          ${
            out.canonicalSop
              ? `<div class="cardinal-row"><span class="tag tag-can">Canonical SOP</span><code>${escapeHtml(
                  out.label
                )} = ${escapeHtml(out.canonicalSop)}</code></div>`
              : ''
          }
          ${
            out.canonicalPos
              ? `<div class="cardinal-row"><span class="tag tag-can">Canonical POS</span><code>${escapeHtml(
                  out.label
                )} = ${escapeHtml(out.canonicalPos)}</code></div>`
              : ''
          }
        </div>
      `
      )
      .join('');
  }

  let truthTableHtml = '';
  if (!truthTable.error && truthTable.rows?.length) {
    const inputHeads = truthTable.inputs
      .map((inp) => `<th>${escapeHtml(inp.label)}</th>`)
      .join('');
    const outputHeads = truthTable.outputs
      .map((out) => `<th class="out-col">${escapeHtml(out.label)}</th>`)
      .join('');

    const bodyRows = truthTable.rows
      .map((row) => {
        const inCells = row.inputs
          .map((b) => `<td class="${b === 1 ? 'bit-1' : 'bit-0'}">${b}</td>`)
          .join('');
        const outCells = row.outputs
          .map(
            (b) =>
              `<td class="out-col ${b === 1 ? 'out-1' : 'out-0'}">${
                b === null ? '?' : b
              }</td>`
          )
          .join('');
        return `<tr><td class="idx-col">${row.index}</td>${inCells}${outCells}</tr>`;
      })
      .join('');

    truthTableHtml = `
      <table class="tt-table">
        <thead>
          <tr>
            <th class="idx-col">#</th>
            ${inputHeads}
            ${outputHeads}
          </tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  } else {
    truthTableHtml = `<p class="warn-box">${escapeHtml(
      truthTable.error || 'Truth table unavailable.'
    )}</p>`;
  }

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} — Pi &amp; Pixels</title>
  <style>
    @page { size: A4; margin: 13mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #0f172a;
      background: #ffffff;
      line-height: 1.45;
      font-size: 12px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2.5px solid #1e3a8a;
      padding-bottom: 10px;
      margin-bottom: 16px;
    }
    .brand { display: flex; align-items: center; gap: 10px; }
    .logo {
      width: 38px; height: 38px; border-radius: 10px;
      background: #1d4ed8; color: #ffffff;
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; font-weight: 900;
    }
    .brand-title { font-size: 18px; font-weight: 900; color: #1e3a8a; line-height: 1.1; }
    .brand-sub { font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; }
    .meta { text-align: right; font-size: 11px; color: #475569; }
    .meta strong { color: #0f172a; }

    .section { margin-bottom: 16px; page-break-inside: avoid; }
    .section-tt { margin-bottom: 12px; }
    h2 {
      font-size: 12.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #1e3a8a;
      border-left: 4px solid #2563eb;
      padding-left: 8px;
      margin: 0 0 10px 0;
    }

    .diagram-wrap {
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 10px;
      background: #ffffff;
    }
    .legend {
      margin-top: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 10.5px;
      color: #475569;
    }
    .pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .pill {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px; font-weight: 800;
      padding: 2px 8px; border-radius: 6px;
    }
    .pill-high { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }
    .pill-low { background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1; }

    .expr-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      border-radius: 10px;
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      margin-bottom: 8px;
    }
    .expr-label { font-size: 10px; font-weight: 800; text-transform: uppercase; color: #64748b; }
    .expr-formula {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13.5px; font-weight: 800; color: #0f172a;
      word-break: break-word;
    }
    .expr-val {
      min-width: 36px; height: 36px; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-family: monospace; font-size: 16px; font-weight: 900;
    }
    .val-high { background: #059669; color: #ffffff; }
    .val-low { background: #0f172a; color: #ffffff; }

    .cardinal-box {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 8px;
      background: #ffffff;
    }
    .cardinal-head { font-size: 11.5px; color: #1e3a8a; margin-bottom: 6px; }
    .cardinal-row {
      display: flex; align-items: baseline; gap: 8px;
      margin-top: 4px; font-size: 11.5px;
    }
    .cardinal-row code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700; color: #0f172a; word-break: break-word;
    }
    .tag {
      font-size: 9.5px; font-weight: 800; text-transform: uppercase;
      padding: 2px 6px; border-radius: 4px; white-space: nowrap;
    }
    .tag-sop { background: #d1fae5; color: #065f46; }
    .tag-pos { background: #ffe4e6; color: #9f1239; }
    .tag-can { background: #eff6ff; color: #1d4ed8; }

    .tt-table {
      width: 100%;
      border-collapse: collapse;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      text-align: center;
    }
    .tt-table th, .tt-table td {
      border: 1px solid #cbd5e1;
      padding: 4px 6px;
    }
    .tt-table thead th {
      background: #eff6ff;
      color: #1e3a8a;
      font-weight: 800;
    }
    .tt-table .idx-col { background: #f8fafc; color: #64748b; font-weight: 700; width: 32px; }
    .tt-table .out-col { border-left: 2px solid #94a3b8; }
    .tt-table thead th.out-col { background: #d1fae5; color: #065f46; }
    .tt-table .bit-1 { color: #1d4ed8; font-weight: 800; }
    .tt-table .bit-0 { color: #64748b; }
    .tt-table .out-1 { background: #ecfdf5; color: #065f46; font-weight: 900; }
    .tt-table .out-0 { color: #334155; font-weight: 700; }

    .warn-box {
      padding: 8px 12px; border-radius: 8px;
      background: #fffbeb; border: 1px solid #fcd34d; color: #92400e;
      font-size: 11.5px; font-weight: 600;
    }
    .muted { color: #64748b; font-size: 11.5px; }
    .footer {
      margin-top: 18px; padding-top: 8px;
      border-top: 1px solid #e2e8f0;
      display: flex; justify-content: space-between;
      font-size: 10px; color: #64748b;
    }
  </style>
</head>
<body>
  <header class="header">
    <div class="brand">
      <div class="logo">&pi;</div>
      <div>
        <div class="brand-title">Pi &amp; Pixels — Logic Gate Lab Report</div>
        <div class="brand-sub">Academy of Computer Science • piandpixels.in</div>
      </div>
    </div>
    <div class="meta">
      ${studentName ? `<div><strong>Student:</strong> ${escapeHtml(studentName)}${classLabel ? ` (${escapeHtml(classLabel)})` : ''}</div>` : ''}
      <div><strong>Generated:</strong> ${escapeHtml(dateStr)}</div>
    </div>
  </header>

  <section class="section">
    <h2>1. Logic Circuit Diagram</h2>
    <div class="diagram-wrap">
      ${diagramSvg}
      <div class="legend">
        <div class="pills"><strong>Current Inputs:</strong> ${inputsBadgesHtml}</div>
        <div><strong style="color:#059669;">■ Green</strong> = Logic 1 (HIGH) &nbsp;|&nbsp; <strong style="color:#475569;">■ Slate</strong> = Logic 0 (LOW)</div>
      </div>
    </div>
  </section>

  <section class="section">
    <h2>2. Boolean Expression &amp; Binary Output</h2>
    ${expressionsHtml}
  </section>

  <section class="section">
    <h2>3. Cardinal Forms (SOP &Sigma; / POS &Pi;) &amp; Canonical Expressions</h2>
    ${cardinalsHtml}
  </section>

  <section class="section-tt">
    <h2>4. Complete Truth Table (${truthTable.rows ? truthTable.rows.length : 0} Combinations)</h2>
    ${truthTableHtml}
  </section>

  <footer class="footer">
    <span>Pi &amp; Pixels — ICSE, ISC &amp; CS Logic Gate Lab</span>
    <span>Guided by Subhasis Das • https://piandpixels.in/</span>
  </footer>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  const cleanup = () => {
    setTimeout(() => {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }, 800);
  };

  setTimeout(() => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } finally {
      cleanup();
    }
  }, 220);
};
