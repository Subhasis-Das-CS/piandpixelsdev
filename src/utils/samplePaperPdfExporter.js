// Branded Pi & Pixels Question Paper PDF Exporter (Questions ONLY — No Solutions)
// Full-color branded header with official circular Pi & Pixels logo, ink-friendly inverted code blocks,
// local KaTeX rendering, and clickable Website & App links.
import katex from 'katex';

export const PI_PIXELS_WEBSITE_URL = 'https://piandpixels.in';
export const PI_PIXELS_PORTAL_URL = 'https://piandpixels.in/#/portal';
// Replace with your exact Google Play Store link, e.g. 'https://play.google.com/store/apps/details?id=in.piandpixels.portal'
export const PI_PIXELS_APP_URL =
  'https://play.google.com/store/search?q=Pi%20and%20Pixels&c=apps';

// Save ic_launcher_round.png as public/logo.png (auto-falls back to /icons/icon-192.png and /favicon.png)
export const PI_PIXELS_LOGO_PATH = '/logo.png';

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

// Vector fallback matching the circular blue Pi + stepped pixels logo if PNG is not yet placed in /public
const FALLBACK_LOGO_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="50" cy="50" r="49" fill="#1e249c"/>
  <path d="M22 48 C25 38, 32 36, 40 36 L68 36 L68 44 L58 44 L55 64 C54 70, 57 73, 62 72 C65 71, 67 68, 69 65 L72 68 C68 77, 61 81, 53 79 C47 77, 45 71, 46 62 L49 44 L38 44 C36 58, 33 70, 26 78 C24 80, 20 80, 19 77 C18 74, 21 71, 24 66 C28 60, 30 52, 31 44 C28 44, 25 46, 24 49 Z" fill="#f5f5ef"/>
  <rect x="68" y="29" width="7" height="7" fill="#f5f5ef"/>
  <rect x="75" y="22" width="7" height="7" fill="#f5f5ef"/>
</svg>`;

const buildBrandLogoHtml = (className = 'brand-logo') => {
  const primary = toAbsoluteUrl(PI_PIXELS_LOGO_PATH);
  const fb1 = toAbsoluteUrl('/icons/icon-192.png');
  const fb2 = toAbsoluteUrl('/favicon.png');

  return `<span class="${className}">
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

const renderLatexHtml = (expr, displayMode = false) => {
  try {
    return katex.renderToString(String(expr || '').trim(), {
      displayMode,
      output: 'html',
      throwOnError: false,
      strict: false,
    });
  } catch {
    return escapeHtml(expr);
  }
};

// Pulls the exact local KaTeX CSS + @font-face rules already loaded in the app
// so fractions, roots, and superscripts render identically in about:blank popups without relying on CDN timing.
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
          const resolved = txt.replace(/url\((['"]?)([^)'"]+)\1\)/g, (m, _q, path) => {
            if (/^(data:|https?:|blob:)/i.test(path)) return m;
            try {
              return `url("${new URL(path, sheetHref).href}")`;
            } catch {
              return m;
            }
          });
          chunks.push(resolved);
        }
      }
    } catch {
      // Skip cross-origin stylesheets
    }
  });

  return chunks.join('\n');
};

// Safely parses fenced code blocks, inline code, $$...$$ / $...$ LaTeX, and **bold** in order
const formatRichTextHtml = (raw = '') => {
  const tokens = [];
  const stash = (html) => {
    const key = `@@PPTOK${tokens.length}@@`;
    tokens.push(html);
    return key;
  };

  let text = String(raw ?? '');

  // 1. Fenced code blocks ```...``` FIRST so triple backticks never break inline `code`
  text = text.replace(/```[a-zA-Z0-9_-]*\r?\n?([\s\S]*?)```/g, (_, code) =>
    stash(
      `<pre class="code-block"><code>${escapeHtml(code.replace(/\r?\n$/, ''))}</code></pre>`
    )
  );

  // 2. Inline code `...` (stashed before LaTeX so '$' inside code is never treated as math)
  text = text.replace(/`([^`\n]+)`/g, (_, code) =>
    stash(`<code class="inline-code">${escapeHtml(code)}</code>`)
  );

  // 3. Display LaTeX $$...$$
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) =>
    stash(`<div class="math-display">${renderLatexHtml(expr, true)}</div>`)
  );

  // 4. Inline LaTeX $...$ (skips spaced currency like "$ 5")
  text = text.replace(/\$([^$\n]+?)\$/g, (full, expr) => {
    if (expr.startsWith(' ') || expr.endsWith(' ')) return full;
    return stash(`<span class="math-inline">${renderLatexHtml(expr, false)}</span>`);
  });

  // 5. Escape plain text, render **bold**, and preserve line breaks
  let html = escapeHtml(text);
  html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\r?\n/g, '<br/>');

  // 6. Restore stashed blocks and strip redundant <br/> around block-level elements
  html = html.replace(/@@PPTOK(\d+)@@/g, (_, idx) => tokens[Number(idx)] || '');
  html = html.replace(
    /(?:<br\/>)+(<pre class="code-block"|<div class="math-display")/g,
    '$1'
  );
  html = html.replace(/(<\/pre>|<\/div>)(?:<br\/>)+/g, '$1');

  return html;
};

const renderTableHtml = (table) => {
  if (!table || typeof table !== 'object') return '';
  const headers = Array.isArray(table.headers) ? table.headers : [];
  const rows = Array.isArray(table.rows) ? table.rows : [];
  if (!headers.length && !rows.length) return '';

  return `
    <table class="q-table">
      ${
        headers.length
          ? `<thead><tr>${headers
              .map((h) => `<th>${formatRichTextHtml(h)}</th>`)
              .join('')}</tr></thead>`
          : ''
      }
      <tbody>
        ${rows
          .map(
            (row) =>
              `<tr>${(Array.isArray(row) ? row : [row])
                .map((cell) => `<td>${formatRichTextHtml(cell)}</td>`)
                .join('')}</tr>`
          )
          .join('')}
      </tbody>
    </table>
  `;
};

const renderKMapHtml = (kmap) => {
  if (!kmap || typeof kmap !== 'object') return '';
  const colHeaders = Array.isArray(kmap.colHeaders) ? kmap.colHeaders : [];
  const rowHeaders = Array.isArray(kmap.rowHeaders) ? kmap.rowHeaders : [];
  const grid = Array.isArray(kmap.grid) ? kmap.grid : [];
  if (!grid.length) return '';

  return `
    <div class="kmap-wrap">
      ${kmap.title ? `<div class="kmap-title">${formatRichTextHtml(kmap.title)}</div>` : ''}
      <table class="q-table kmap-table">
        <thead>
          <tr>
            <th>${escapeHtml(kmap.cornerLabel || '')}</th>
            ${colHeaders.map((c) => `<th>${formatRichTextHtml(c)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${grid
            .map(
              (row, ri) => `
            <tr>
              <th>${formatRichTextHtml(rowHeaders[ri] ?? '')}</th>
              ${(Array.isArray(row) ? row : [])
                .map((cell) => `<td class="kmap-cell">${escapeHtml(cell)}</td>`)
                .join('')}
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
};

// Captures already-rendered SVG diagrams from the live portal DOM so circuit/flowchart SVGs print crisply
const captureRenderedDiagrams = (paperId) => {
  const map = {};
  if (typeof document === 'undefined') return map;
  const nodes = document.querySelectorAll(`[data-paper-diagram^="${paperId}:"]`);
  nodes.forEach((el) => {
    const key = el.getAttribute('data-paper-diagram');
    const svg = el.querySelector('svg');
    if (key && svg) {
      map[key] = svg.outerHTML;
    }
  });
  return map;
};

export const buildSamplePaperShareText = (paper, classLabel = '') => {
  const title = paper?.examTitle || paper?.shortLabel || 'Sample Question Paper';
  const subject = paper?.subject || 'Computer Science';
  const cls = classLabel ? `${classLabel} ` : '';
  return [
    `Pi & Pixels — FREE ${cls}Sample Question Paper`,
    `${title} (${subject} • ${paper?.maxMarks || ''} Marks)`,
    '',
    'This Sample Question Paper is 100% FREE of cost.',
    'For complete step-by-step Model Solutions, Java programs & VDTs:',
    `Website: ${PI_PIXELS_PORTAL_URL}`,
    `Android App: ${PI_PIXELS_APP_URL}`,
  ].join('\n');
};

export const openBrandedQuestionPaperPdf = (paper, { classLabel = '' } = {}) => {
  if (!paper) return false;

  const diagramSvgMap = captureRenderedDiagrams(paper.id);
  const localKatexCss = collectLocalKatexCss();
  const headerLogoHtml = buildBrandLogoHtml('brand-logo');
  const ctaLogoHtml = buildBrandLogoHtml('cta-logo');

  const popup = window.open('', '_blank', 'width=980,height=840');
  if (!popup) {
    alert(
      'Pop-up was blocked by your browser. Please allow pop-ups for piandpixels.in to export the Question Paper PDF.'
    );
    return false;
  }

  const docTitle = `${paper.paperCode || paper.id} — ${paper.examTitle || 'Sample Paper'} (Pi & Pixels)`;

  const sectionsHtml = (paper.sections || [])
    .map((sec) => {
      const questionsHtml = (sec.questions || [])
        .map((q) => {
          const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
          const qDiagSvg = diagramSvgMap[`${paper.id}:${q.id}`] || '';

          const subHtml = hasSub
            ? `<div class="sub-list">
                ${q.subQuestions
                  .map((sq) => {
                    const sqDiagSvg = diagramSvgMap[`${paper.id}:${sq.id}`] || '';
                    const optionsHtml =
                      Array.isArray(sq.options) && sq.options.length > 0
                        ? `<div class="options-grid">
                            ${sq.options
                              .map(
                                (opt, oi) => `
                              <div class="option-item">
                                <span class="opt-letter">(${String.fromCharCode(97 + oi)})</span>
                                <span>${formatRichTextHtml(opt)}</span>
                              </div>
                            `
                              )
                              .join('')}
                          </div>`
                        : '';

                    // NOTE: Solutions & correctOptionIndex are intentionally omitted
                    return `
                      <div class="sub-item">
                        <div class="sub-row">
                          <div class="sub-body">
                            <span class="sub-label">${escapeHtml(sq.label)}</span>
                            <div class="sub-prompt">${formatRichTextHtml(sq.prompt)}</div>
                          </div>
                          ${
                            sq.marks !== null && sq.marks !== undefined
                              ? `<span class="marks-badge">[${escapeHtml(sq.marks)}]</span>`
                              : ''
                          }
                        </div>
                        ${sq.code ? `<pre class="code-block"><code>${escapeHtml(sq.code)}</code></pre>` : ''}
                        ${sq.table ? renderTableHtml(sq.table) : ''}
                        ${sq.kmap ? renderKMapHtml(sq.kmap) : ''}
                        ${sqDiagSvg ? `<div class="diagram-box">${sqDiagSvg}</div>` : ''}
                        ${optionsHtml}
                      </div>
                    `;
                  })
                  .join('')}
              </div>`
            : '';

          return `
            <div class="question-card ${hasSub ? 'multi-q' : 'single-q'}">
              <div class="q-header">
                <div>
                  <h3 class="q-title">${escapeHtml(q.heading)}</h3>
                  ${q.instruction ? `<p class="q-instruction">${formatRichTextHtml(q.instruction)}</p>` : ''}
                </div>
                ${
                  q.marks !== null && q.marks !== undefined
                    ? `<span class="marks-box">[${escapeHtml(q.marks)}]</span>`
                    : ''
                }
              </div>
              ${q.prompt ? `<div class="q-prompt">${formatRichTextHtml(q.prompt)}</div>` : ''}
              ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
              ${q.table ? renderTableHtml(q.table) : ''}
              ${q.kmap ? renderKMapHtml(q.kmap) : ''}
              ${qDiagSvg ? `<div class="diagram-box">${qDiagSvg}</div>` : ''}
              ${subHtml}
            </div>
          `;
        })
        .join('');

      return `
        <section class="paper-section">
          <div class="section-banner">
            ${sec.partLabel ? `<div class="part-label">${escapeHtml(sec.partLabel)}</div>` : ''}
            <h2 class="section-title">
              ${escapeHtml(sec.title)}
              ${sec.marksLabel ? `<span class="section-marks">${escapeHtml(sec.marksLabel)}</span>` : ''}
            </h2>
            ${sec.subtitle ? `<p class="section-subtitle">${escapeHtml(sec.subtitle)}</p>` : ''}
          </div>
          ${sec.note ? `<div class="section-note">${formatRichTextHtml(sec.note)}</div>` : ''}
          ${questionsHtml}
        </section>
      `;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(docTitle)}</title>
  ${
    localKatexCss
      ? `<style id="local-katex-css">${localKatexCss}</style>`
      : `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />`
  }
  <style>
    @page {
      size: A4;
      margin: 14mm 14mm 16mm 14mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #0f172a;
      background: #f1f5f9;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .no-print-bar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: #0f172a;
      color: #ffffff;
      padding: 12px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.25);
    }
    .no-print-bar .hint {
      font-size: 13px;
      color: #cbd5e1;
    }
    .no-print-bar .hint strong { color: #38bdf8; }
    .btn-group { display: flex; gap: 8px; }
    .btn {
      border: none;
      border-radius: 8px;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-primary { background: #2563eb; color: #fff; }
    .btn-primary:hover { background: #1d4ed8; }
    .btn-secondary { background: #334155; color: #f8fafc; }

    .sheet {
      max-width: 820px;
      margin: 20px auto 40px auto;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(15, 23, 42, 0.08);
    }

    /* Full-Color Pi & Pixels Top Brand Header */
    .brand-bar {
      background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 65%, #1d4ed8 100%);
      color: #ffffff;
      padding: 14px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-logo {
      width: 46px;
      height: 46px;
      border-radius: 999px;
      overflow: hidden;
      border: 2px solid rgba(255, 255, 255, 0.85);
      background: #1e249c;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.35);
    }
    .brand-logo img,
    .brand-logo .logo-svg-fallback,
    .brand-logo svg {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
    .brand-name {
      font-size: 17px;
      font-weight: 900;
      letter-spacing: 0.3px;
      line-height: 1.15;
    }
    .brand-sub {
      font-size: 11px;
      color: #bae6fd;
      font-weight: 600;
      margin-top: 2px;
    }
    .brand-right {
      text-align: right;
      font-size: 11px;
      line-height: 1.45;
    }
    .free-pill {
      display: inline-block;
      background: #10b981;
      color: #ffffff;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      padding: 2px 8px;
      border-radius: 999px;
      margin-bottom: 4px;
    }
    .brand-right a {
      color: #e0f2fe;
      text-decoration: underline;
      font-weight: 700;
    }

    /* Compact Solution Strip under Brand Bar */
    .solution-strip {
      background: #eff6ff;
      border-bottom: 1px solid #bfdbfe;
      padding: 7px 22px;
      font-size: 11px;
      color: #1e3a8a;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .solution-strip a {
      color: #1d4ed8;
      font-weight: 800;
      text-decoration: underline;
    }

    /* Exam Masthead */
    .masthead {
      padding: 16px 24px 16px 24px;
      border-bottom: 2px solid #0f172a;
      background: #ffffff;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .masthead-meta {
      display: flex;
      justify-content: space-between;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 700;
      color: #334155;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }
    .subject-title {
      text-align: center;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 21px;
      font-weight: 900;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      margin: 0;
      color: #020617;
    }
    .exam-specs {
      display: flex;
      justify-content: center;
      gap: 28px;
      margin-top: 6px;
      font-size: 12.5px;
      font-weight: 700;
      color: #0f172a;
    }
    .instructions-box {
      margin-top: 12px;
      padding: 10px 14px;
      border: 1px solid #94a3b8;
      border-radius: 8px;
      background: #ffffff;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 11.5px;
      color: #1e293b;
    }
    .instructions-box p { margin: 2.5px 0; }
    .instructions-box p:nth-child(2) { font-style: italic; font-weight: 700; color: #020617; }

    /* Content Body — standard block layout for clean multi-page flow */
    .paper-body {
      display: block;
      padding: 16px 24px 24px 24px;
    }
    .paper-section {
      display: block;
      margin-bottom: 20px;
    }
    .section-banner {
      display: block;
      text-align: center;
      border-top: 2px solid #0f172a;
      border-bottom: 2px solid #0f172a;
      background: #ffffff;
      padding: 7px 12px;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }
    .part-label {
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 1px;
      color: #1e3a8a;
      text-transform: uppercase;
    }
    .section-title {
      margin: 2px 0 0 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 15px;
      font-weight: 900;
      text-transform: uppercase;
      color: #020617;
    }
    .section-marks { font-weight: 700; color: #1e293b; margin-left: 4px; }
    .section-subtitle {
      margin: 3px 0 0 0;
      font-size: 12px;
      font-style: italic;
      color: #334155;
    }
    .section-note {
      background: #ffffff;
      border: 1px solid #94a3b8;
      border-left: 3px solid #475569;
      border-radius: 6px;
      padding: 8px 12px;
      font-size: 11.5px;
      font-style: italic;
      color: #1e293b;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    /* Multi-subquestion cards (Q1, Q2) flow naturally across pages; single questions stay intact */
    .question-card {
      display: block;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 13px 15px;
      margin-bottom: 14px;
      background: #ffffff;
    }
    .question-card.single-q {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .q-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 7px;
      margin-bottom: 9px;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }
    .q-title {
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 15px;
      font-weight: 900;
      color: #020617;
    }
    .q-instruction {
      margin: 3px 0 0 0;
      font-size: 11.5px;
      font-style: italic;
      color: #334155;
    }
    .marks-box {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      font-weight: 800;
      background: #ffffff;
      border: 1px solid #64748b;
      border-radius: 6px;
      padding: 2px 8px;
      white-space: nowrap;
      color: #0f172a;
    }
    .q-prompt { font-size: 13px; color: #0f172a; margin-bottom: 8px; }
    .math-inline { display: inline-block; vertical-align: baseline; margin: 0 1px; }
    .math-display { margin: 8px 0; text-align: center; overflow-x: auto; }

    /* Block flow (not flex column) so Chromium paginates sub-questions cleanly */
    .sub-list { display: block; }
    .sub-item {
      display: block;
      border-top: 1px solid #e2e8f0;
      margin-top: 10px;
      padding-top: 9px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .sub-item:first-child {
      border-top: none;
      margin-top: 0;
      padding-top: 0;
    }
    .sub-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
    }
    .sub-body { display: flex; align-items: flex-start; gap: 8px; flex: 1; }
    .sub-label {
      font-family: Georgia, 'Times New Roman', serif;
      font-weight: 700;
      font-size: 13px;
      color: #020617;
      flex-shrink: 0;
    }
    .sub-prompt { font-size: 13px; color: #0f172a; flex: 1; }
    .marks-badge {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      font-weight: 700;
      color: #0f172a;
      white-space: nowrap;
    }

    .options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px 14px;
      margin: 7px 0 0 24px;
    }
    .option-item {
      font-size: 12px;
      padding: 4px 8px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #ffffff;
      color: #0f172a;
      display: flex;
      gap: 6px;
      align-items: flex-start;
    }
    .opt-letter {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
      color: #334155;
    }

    /* INVERTED, INK-FRIENDLY CODE BLOCK (White background, dark crisp monospace code) */
    .code-block {
      margin: 7px 0 7px 24px;
      padding: 9px 12px;
      border-radius: 6px;
      background: #ffffff;
      color: #0f172a;
      border: 1px solid #cbd5e1;
      border-left: 3px solid #1e3a8a;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      line-height: 1.45;
      overflow-x: auto;
      white-space: pre-wrap;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .q-prompt .code-block,
    .question-card > .code-block {
      margin-left: 0;
    }
    .inline-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.92em;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      padding: 0.5px 4px;
      border-radius: 4px;
      color: #0f172a;
      font-weight: 600;
    }
    .q-table {
      border-collapse: collapse;
      margin: 8px 0;
      font-size: 12px;
      width: auto;
      min-width: 240px;
      max-width: 100%;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .q-table th, .q-table td {
      border: 1px solid #64748b;
      padding: 5px 10px;
      text-align: left;
      color: #0f172a;
    }
    .q-table thead th {
      background: #f8fafc;
      font-weight: 800;
      color: #020617;
    }
    .kmap-wrap {
      margin: 8px 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .kmap-title { font-size: 11.5px; font-weight: 700; margin-bottom: 4px; color: #0f172a; }
    .kmap-cell { text-align: center !important; font-family: monospace; font-weight: 700; min-width: 36px; }
    .diagram-box {
      margin: 10px 0;
      padding: 8px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      text-align: center;
      background: #ffffff;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .diagram-box svg { max-width: 100%; height: auto; }

    /* Ink-Friendly Branded Solutions CTA Box at End of Paper */
    .cta-box {
      margin-top: 20px;
      border: 2px solid #1d4ed8;
      border-radius: 10px;
      background: #ffffff;
      padding: 15px 18px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .cta-top {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }
    .cta-logo {
      width: 32px;
      height: 32px;
      border-radius: 999px;
      overflow: hidden;
      background: #1e249c;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .cta-logo img,
    .cta-logo .logo-svg-fallback,
    .cta-logo svg {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
    .cta-badge {
      display: inline-block;
      background: #1d4ed8;
      color: #ffffff;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      padding: 2.5px 10px;
      border-radius: 999px;
    }
    .cta-title {
      margin: 0 0 6px 0;
      font-size: 15px;
      font-weight: 900;
      color: #0f172a;
    }
    .cta-desc {
      margin: 0 0 12px 0;
      font-size: 12px;
      color: #1e293b;
    }
    .cta-links {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .cta-card {
      background: #ffffff;
      border: 1px solid #94a3b8;
      border-radius: 8px;
      padding: 9px 12px;
    }
    .cta-card-label {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      color: #1e3a8a;
      margin-bottom: 3px;
    }
    .cta-card a {
      font-size: 12px;
      font-weight: 800;
      color: #1d4ed8;
      text-decoration: underline;
      word-break: break-all;
    }
    .cta-footnote {
      margin-top: 10px;
      font-size: 11px;
      color: #334155;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 6px;
      border-top: 1px dashed #94a3b8;
      padding-top: 8px;
    }
    .paper-footer {
      margin-top: 16px;
      padding-top: 10px;
      border-top: 2px solid #0f172a;
      text-align: center;
      font-size: 11px;
      color: #334155;
      font-family: Georgia, 'Times New Roman', serif;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .paper-footer strong { color: #020617; }

    @media print {
      body { background: #ffffff; }
      .no-print-bar { display: none !important; }
      .sheet {
        max-width: 100%;
        margin: 0;
        border: none;
        border-radius: 0;
        box-shadow: none;
        overflow: visible !important;
      }
      .paper-body {
        padding: 14px 4px 10px 4px;
      }
      .question-card.multi-q {
        border: none;
        padding: 4px 0;
      }
      .q-table thead th {
        background: #ffffff;
      }
    }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <div class="hint">
      <strong>Pi &amp; Pixels Print-Friendly Question Paper (No Solutions)</strong> — Choose <strong>Save as PDF</strong> in the print dialog to share via WhatsApp or print with minimal ink.
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" onclick="window.print()">Save as PDF / Print</button>
      <button class="btn btn-secondary" onclick="window.close()">Close</button>
    </div>
  </div>

  <div class="sheet">
    <div class="brand-bar">
      <div class="brand-left">
        ${headerLogoHtml}
        <div>
          <div class="brand-name">Pi &amp; Pixels — Academy of Computer Science</div>
          <div class="brand-sub">Guided by Subhasis Das • ICSE &amp; ISC Computer Science Specialists</div>
        </div>
      </div>
      <div class="brand-right">
        <div class="free-pill">100% Free Sample Paper</div><br/>
        <a href="${PI_PIXELS_WEBSITE_URL}" target="_blank" rel="noopener">piandpixels.in</a> • Call/WhatsApp: 7449858122
      </div>
    </div>

    <div class="solution-strip">
      <span>
        <strong>Question Paper Only (Without Solutions).</strong> All Sample Papers &amp; Model Solutions are <strong>100% Free of Cost</strong>.
      </span>
      <span>
        Solutions:
        <a href="${PI_PIXELS_PORTAL_URL}" target="_blank" rel="noopener">Pi &amp; Pixels Website</a>
        &nbsp;|&nbsp;
        <a href="${PI_PIXELS_APP_URL}" target="_blank" rel="noopener">Download Pi &amp; Pixels App</a>
      </span>
    </div>

    <header class="masthead">
      <div class="masthead-meta">
        <span>${escapeHtml(paper.paperCode || '')}</span>
        <span>${escapeHtml(paper.examTitle || '')}${classLabel ? ` (${escapeHtml(classLabel)})` : ''}</span>
      </div>
      <h1 class="subject-title">${escapeHtml(paper.subject || '')}</h1>
      <div class="exam-specs">
        <span>Maximum Marks: ${escapeHtml(paper.maxMarks || '')}</span>
        <span>Time allowed: ${escapeHtml(paper.timeAllowed || '')}</span>
      </div>
      <div class="instructions-box">
        ${(paper.instructions || []).map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
      </div>
    </header>

    <main class="paper-body">
      ${sectionsHtml}

      <div class="cta-box">
        <div class="cta-top">
          ${ctaLogoHtml}
          <span class="cta-badge">Free Model Solutions &amp; Java Programs</span>
        </div>
        <h3 class="cta-title">Want Complete Step-by-Step Solutions for This Sample Paper?</h3>
        <p class="cta-desc">
          Access full board-style answers, Java programs with Variable Description Tables (VDT), K-Map reductions, and chapter-wise practice MCQs on the <strong>Pi &amp; Pixels Student Portal</strong>. Every sample paper and its complete solution are <strong>100% free of cost</strong>.
        </p>
        <div class="cta-links">
          <div class="cta-card">
            <div class="cta-card-label">View Solutions on Website (Free)</div>
            <a href="${PI_PIXELS_PORTAL_URL}" target="_blank" rel="noopener">${PI_PIXELS_PORTAL_URL}</a>
          </div>
          <div class="cta-card">
            <div class="cta-card-label">Download Pi &amp; Pixels Android App</div>
            <a href="${PI_PIXELS_APP_URL}" target="_blank" rel="noopener">Get Pi &amp; Pixels on Google Play &rarr;</a>
          </div>
        </div>
        <div class="cta-footnote">
          <span><strong>Pi &amp; Pixels — Academy of Computer Science</strong> (Subhasis Das)</span>
          <span>Website: <a href="${PI_PIXELS_WEBSITE_URL}" target="_blank" rel="noopener" style="color:#1d4ed8;font-weight:700;">piandpixels.in</a> • WhatsApp: 7449858122</span>
        </div>
      </div>

      <footer class="paper-footer">
        <strong>&mdash; End of Question Paper (${escapeHtml(paper.paperCode || '')}) &mdash;</strong><br/>
        Shared freely by Pi &amp; Pixels • Visit <a href="${PI_PIXELS_PORTAL_URL}" style="color:#1d4ed8;">piandpixels.in/#/portal</a> for Free Solutions
      </footer>
    </main>
  </div>

  <script>
    window.addEventListener('load', function () {
      var imgs = Array.prototype.slice.call(document.images || []);
      var imgPromises = imgs.map(function (img) {
        if (img.complete) return Promise.resolve();
        return new Promise(function (resolve) {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      });
      var fontPromise =
        document.fonts && document.fonts.ready
          ? document.fonts.ready.catch(function () {})
          : Promise.resolve();

      Promise.all([fontPromise].concat(imgPromises)).then(function () {
        setTimeout(function () {
          window.print();
        }, 250);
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