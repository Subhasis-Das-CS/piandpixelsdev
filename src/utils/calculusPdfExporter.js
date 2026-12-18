// Branded Pi & Pixels Calculus Lab Sheet PDF Exporter
// Matches the Pi & Pixels full-color circular-logo letterhead, local KaTeX CSS, and low-ink body layout.
import katex from 'katex';
import {
  PI_PIXELS_WEBSITE_URL,
  PI_PIXELS_PORTAL_URL,
  PI_PIXELS_APP_URL,
  PI_PIXELS_LOGO_PATH,
} from './samplePaperPdfExporter';

const escapeHtml = (str = '') =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const toAbsoluteUrl = (path) => {
  try {
    return new URL(path, window.location.origin).href;
  } catch {
    return path;
  }
};

const renderTex = (latex = '', displayMode = false) => {
  try {
    return katex.renderToString(String(latex || '').trim(), {
      displayMode,
      output: 'html',
      throwOnError: false,
      strict: false,
    });
  } catch {
    return escapeHtml(latex);
  }
};

const collectLocalKatexCss = () => {
  if (typeof document === 'undefined') return '';
  const chunks = [];
  Array.from(document.styleSheets || []).forEach((sheet) => {
    try {
      const rules = sheet.cssRules || [];
      const sheetHref = sheet.href || window.location.href;
      for (const rule of rules) {
        const txt = rule.cssText || '';
        const isKatexRule =
          txt.includes('.katex') ||
          (rule.type === CSSRule.FONT_FACE_RULE && /KaTeX/i.test(txt));
        if (isKatexRule) {
          const resolved = txt.replace(/url\((['"]?)([^)'"]+)\1\)/g, (m, _q, p) => {
            if (/^(data:|https?:|blob:)/i.test(p)) return m;
            try {
              return `url("${new URL(p, sheetHref).href}")`;
            } catch {
              return m;
            }
          });
          chunks.push(resolved);
        }
      }
    } catch {
      // Skip cross-origin sheets
    }
  });
  return chunks.join('\n');
};

const FALLBACK_LOGO_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="50" cy="50" r="49" fill="#1e249c"/>
  <path d="M22 48 C25 38, 32 36, 40 36 L68 36 L68 44 L58 44 L55 64 C54 70, 57 73, 62 72 C65 71, 67 68, 69 65 L72 68 C68 77, 61 81, 53 79 C47 77, 45 71, 46 62 L49 44 L38 44 C36 58, 33 70, 26 78 C24 80, 20 80, 19 77 C18 74, 21 71, 24 66 C28 60, 30 52, 31 44 C28 44, 25 46, 24 49 Z" fill="#f5f5ef"/>
  <rect x="68" y="29" width="7" height="7" fill="#f5f5ef"/>
  <rect x="75" y="22" width="7" height="7" fill="#f5f5ef"/>
</svg>`;

const buildLogoHtml = () => {
  const primary = toAbsoluteUrl(PI_PIXELS_LOGO_PATH || '/logo.png');
  const fb1 = toAbsoluteUrl('/icons/icon-192.png');
  const fb2 = toAbsoluteUrl('/favicon.png');
  return `<span class="brand-logo">
    <img
      src="${escapeHtml(primary)}"
      data-fb1="${escapeHtml(fb1)}"
      data-fb2="${escapeHtml(fb2)}"
      alt="Pi &amp; Pixels Logo"
      onerror="if(this.dataset.step!=='1'){this.dataset.step='1';this.src=this.dataset.fb1;}else if(this.dataset.step!=='2'){this.dataset.step='2';this.src=this.dataset.fb2;}else{this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';}"
    />
    <span class="logo-svg-fallback" style="display:none;">${FALLBACK_LOGO_SVG}</span>
  </span>`;
};

export const exportCalculusLabPdf = ({
  modeTitle = 'Derivative Studio',
  canvasEl = null,
  equations = [], // [{ label, latex }]
  metrics = [], // [{ label, value }]
  steps = [], // [{ rule, latex, note }]
  theoryHeading = '',
  theoryPoints = [],
  shareUrl = 'https://piandpixels.in/calculus-lab/',
}) => {
  const popup = window.open('', '_blank', 'width=960,height=840');
  if (!popup) {
    alert('Pop-up blocked. Please allow pop-ups for piandpixels.in to export your Calculus Lab PDF.');
    return false;
  }

  let graphDataUrl = '';
  try {
    if (canvasEl && typeof canvasEl.toDataURL === 'function') {
      graphDataUrl = canvasEl.toDataURL('image/png');
    }
  } catch {
    graphDataUrl = '';
  }

  const localKatexCss = collectLocalKatexCss();
  const logoHtml = buildLogoHtml();
  const timestamp = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const equationsHtml = equations
    .filter((e) => e && e.latex)
    .map(
      (eq) => `
      <div class="eq-row">
        <div class="eq-label">${escapeHtml(eq.label)}</div>
        <div class="eq-math">${renderTex(eq.latex, true)}</div>
      </div>`
    )
    .join('');

  const metricsHtml = metrics
    .map(
      (m) => `
      <div class="metric-card">
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-val">${escapeHtml(m.value)}</div>
      </div>`
    )
    .join('');

  const stepsHtml = steps.length
    ? `<section class="block">
        <h2>Step-by-Step Symbolic Rules</h2>
        <ol class="steps-list">
          ${steps
            .map(
              (s) => `
            <li>
              <div class="step-rule">${escapeHtml(s.rule)}</div>
              <div class="step-math">${renderTex(s.latex, false)}</div>
              ${s.note ? `<div class="step-note">${escapeHtml(s.note)}</div>` : ''}
            </li>`
            )
            .join('')}
        </ol>
      </section>`
    : '';

  const theoryHtml = theoryPoints.length
    ? `<section class="block">
        <h2>${escapeHtml(theoryHeading || 'Conceptual Theory & Meaning')}</h2>
        <ul class="theory-list">
          ${theoryPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
      </section>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Pi &amp; Pixels Calculus Lab — ${escapeHtml(modeTitle)}</title>
  ${
    localKatexCss
      ? `<style id="local-katex-css">${localKatexCss}</style>`
      : `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />`
  }
  <style>
    @page { size: A4; margin: 13mm 14mm 15mm 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #0f172a;
      background: #f1f5f9;
      line-height: 1.48;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .no-print-bar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: #0f172a;
      color: #fff;
      padding: 11px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .no-print-bar span { font-size: 13px; color: #cbd5e1; }
    .no-print-bar strong { color: #38bdf8; }
    .btn { border: none; border-radius: 8px; padding: 8px 15px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .btn-primary { background: #2563eb; color: #fff; }
    .btn-secondary { background: #334155; color: #f8fafc; margin-left: 6px; }

    .sheet {
      max-width: 820px;
      margin: 18px auto 36px auto;
      background: #fff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 26px rgba(15, 23, 42, 0.08);
    }
    .brand-bar {
      background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 65%, #1d4ed8 100%);
      color: #fff;
      padding: 14px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand-left { display: flex; align-items: center; gap: 12px; }
    .brand-logo {
      width: 44px;
      height: 44px;
      border-radius: 999px;
      overflow: hidden;
      border: 2px solid rgba(255,255,255,0.85);
      background: #1e249c;
      display: inline-flex;
      flex-shrink: 0;
    }
    .brand-logo img, .brand-logo svg { width: 100%; height: 100%; object-fit: cover; display: block; }
    .brand-name { font-size: 17px; font-weight: 900; line-height: 1.15; }
    .brand-sub { font-size: 11px; color: #bae6fd; font-weight: 600; margin-top: 2px; }
    .brand-right { text-align: right; font-size: 11px; line-height: 1.45; }
    .mode-pill {
      display: inline-block;
      background: #10b981;
      color: #fff;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      padding: 2px 9px;
      border-radius: 999px;
      margin-bottom: 4px;
    }
    .brand-right a { color: #e0f2fe; text-decoration: underline; font-weight: 700; }

    .body { padding: 18px 24px 24px 24px; }
    .title-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 8px;
      margin-bottom: 14px;
    }
    .title-row h1 { margin: 0; font-size: 19px; font-weight: 900; color: #020617; }
    .title-row span { font-size: 11px; font-family: monospace; color: #475569; font-weight: 700; }

    .graph-box {
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
      padding: 8px;
      background: #fff;
      text-align: center;
      margin-bottom: 14px;
      break-inside: avoid;
    }
    .graph-box img { max-width: 100%; height: auto; display: block; margin: 0 auto; border-radius: 6px; }

    .block {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px 15px;
      margin-bottom: 14px;
      background: #fff;
      break-inside: avoid;
    }
    .block h2 {
      margin: 0 0 9px 0;
      font-size: 13px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #1e3a8a;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 5px;
    }
    .eq-row { margin-bottom: 8px; }
    .eq-row:last-child { margin-bottom: 0; }
    .eq-label { font-size: 11px; font-weight: 800; color: #475569; text-transform: uppercase; }
    .eq-math { overflow-x: auto; padding: 2px 0; }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .metric-card {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 8px 10px;
      background: #fff;
    }
    .metric-label { font-size: 10px; font-weight: 800; color: #475569; text-transform: uppercase; }
    .metric-val { font-size: 13.5px; font-weight: 900; font-family: ui-monospace, monospace; color: #0f172a; margin-top: 2px; }

    .steps-list { margin: 0; padding-left: 18px; }
    .steps-list li { margin-bottom: 7px; font-size: 12px; }
    .step-rule { font-weight: 800; color: #0f172a; }
    .step-math { margin: 2px 0; }
    .step-note { font-size: 11px; color: #475569; }

    .theory-list { margin: 0; padding-left: 18px; font-size: 12px; color: #1e293b; }
    .theory-list li { margin-bottom: 5px; }

    .promo-footer {
      margin-top: 14px;
      border: 1.5px solid #1d4ed8;
      border-radius: 10px;
      padding: 12px 15px;
      background: #fff;
      font-size: 11.5px;
      color: #1e293b;
      break-inside: avoid;
    }
    .promo-footer strong { color: #0f172a; }
    .promo-footer a { color: #1d4ed8; font-weight: 800; text-decoration: underline; }

    @media print {
      body { background: #fff; }
      .no-print-bar { display: none !important; }
      .sheet { max-width: 100%; margin: 0; border: none; border-radius: 0; box-shadow: none; overflow: visible; }
      .body { padding: 12px 2px 6px 2px; }
    }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <span><strong>Pi &amp; Pixels Calculus Lab Sheet</strong> — Choose <strong>Save as PDF</strong> to print or share.</span>
    <div>
      <button class="btn btn-primary" onclick="window.print()">Save as PDF / Print</button>
      <button class="btn btn-secondary" onclick="window.close()">Close</button>
    </div>
  </div>

  <div class="sheet">
    <div class="brand-bar">
      <div class="brand-left">
        ${logoHtml}
        <div>
          <div class="brand-name">Pi &amp; Pixels — Interactive Calculus Lab</div>
          <div class="brand-sub">Academy of Computer Science &amp; Mathematics • Guided by Subhasis Das</div>
        </div>
      </div>
      <div class="brand-right">
        <div class="mode-pill">${escapeHtml(modeTitle)}</div><br/>
        <a href="${PI_PIXELS_WEBSITE_URL}" target="_blank" rel="noopener">piandpixels.in</a> • Free Lab Sheet
      </div>
    </div>

    <div class="body">
      <div class="title-row">
        <h1>${escapeHtml(modeTitle)} — Visual Analysis Report</h1>
        <span>Generated: ${escapeHtml(timestamp)}</span>
      </div>

      ${
        graphDataUrl
          ? `<div class="graph-box"><img src="${graphDataUrl}" alt="Calculus Graph Snapshot" /></div>`
          : ''
      }

      ${equationsHtml ? `<section class="block"><h2>Symbolic Expressions</h2>${equationsHtml}</section>` : ''}
      ${metricsHtml ? `<section class="block"><h2>Live Computed Values</h2><div class="metrics-grid">${metricsHtml}</div></section>` : ''}
      ${stepsHtml}
      ${theoryHtml}

      <div class="promo-footer">
        <strong>Explore More Free Tools &amp; Computer Science Resources at Pi &amp; Pixels:</strong><br/>
        Interactive Graph Link: <a href="${escapeHtml(shareUrl)}" target="_blank" rel="noopener">${escapeHtml(shareUrl)}</a><br/>
        Free ICSE &amp; ISC Notes, Sample Papers, Board PYQs &amp; Logic Gate Lab:
        <a href="${PI_PIXELS_PORTAL_URL}" target="_blank" rel="noopener">piandpixels.in/#/portal</a>
        &nbsp;|&nbsp;
        <a href="${PI_PIXELS_APP_URL}" target="_blank" rel="noopener">Download Pi &amp; Pixels App</a>
      </div>
    </div>
  </div>

  <script>
    window.addEventListener('load', function () {
      var imgs = Array.prototype.slice.call(document.images || []);
      var imgWait = imgs.map(function (im) {
        if (im.complete) return Promise.resolve();
        return new Promise(function (r) {
          im.addEventListener('load', r, { once: true });
          im.addEventListener('error', r, { once: true });
        });
      });
      var fontWait = document.fonts && document.fonts.ready ? document.fonts.ready.catch(function(){}) : Promise.resolve();
      Promise.all([fontWait].concat(imgWait)).then(function () {
        setTimeout(function () { window.print(); }, 250);
      });
    });
  </script>
</body>
</html>`;

  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  return true;
};