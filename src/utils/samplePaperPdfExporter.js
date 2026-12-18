// Branded Pi & Pixels Question Paper PDF Exporter & Native PDF Sharer (Questions ONLY — No Solutions)
// Supports:
//   1. shareBrandedQuestionPaperPdf(paper, { classLabel }) -> builds real .pdf File & opens OS Share Sheet / Share Modal
//   2. openBrandedQuestionPaperPdf(paper, { classLabel })  -> opens print-ready A4 popup for vector Print / Save as PDF
import katex from 'katex';

export const PI_PIXELS_WEBSITE_URL = 'https://piandpixels.in';
export const PI_PIXELS_PORTAL_URL = 'https://piandpixels.in/#/portal';
export const PI_PIXELS_APP_URL =
  'https://play.google.com/store/search?q=Pi%20and%20Pixels&c=apps';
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

const sanitizeFilename = (str = 'Pi-and-Pixels-Question-Paper') =>
  String(str)
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'Pi-and-Pixels-Question-Paper';

const FALLBACK_LOGO_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="50" cy="50" r="49" fill="#1e249c"/>
  <path d="M22 48 C25 38, 32 36, 40 36 L68 36 L68 44 L58 44 L55 64 C54 70, 57 73, 62 72 C65 71, 67 68, 69 65 L72 68 C68 77, 61 81, 53 79 C47 77, 45 71, 46 62 L49 44 L38 44 C36 58, 33 70, 26 78 C24 80, 20 80, 19 77 C18 74, 21 71, 24 66 C28 60, 30 52, 31 44 C28 44, 25 46, 24 49 Z" fill="#f5f5ef"/>
  <rect x="68" y="29" width="7" height="7" fill="#f5f5ef"/>
  <rect x="75" y="22" width="7" height="7" fill="#f5f5ef"/>
</svg>`;

let cachedLogoDataUrl = undefined;

// Preloads the Pi & Pixels circular logo as an inline Data URL so html2canvas never drops or CORS-blocks it
const loadLogoDataUrl = async () => {
  if (cachedLogoDataUrl !== undefined) return cachedLogoDataUrl;

  const candidates = [
    toAbsoluteUrl(PI_PIXELS_LOGO_PATH),
    toAbsoluteUrl('/icons/icon-192.png'),
    toAbsoluteUrl('/favicon.png'),
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) continue;
      const blob = await res.blob();
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
      if (dataUrl) {
        cachedLogoDataUrl = dataUrl;
        return dataUrl;
      }
    } catch {
      // Try next fallback candidate
    }
  }

  cachedLogoDataUrl = null;
  return null;
};

const buildBrandLogoHtml = (className = 'brand-logo', inlineDataUrl = undefined) => {
  if (inlineDataUrl) {
    return `<span class="${className}"><img src="${inlineDataUrl}" alt="Pi &amp; Pixels Logo" /></span>`;
  }
  if (inlineDataUrl === null) {
    return `<span class="${className}">${FALLBACK_LOGO_SVG}</span>`;
  }

  const primary = toAbsoluteUrl(PI_PIXELS_LOGO_PATH);
  const fb1 = toAbsoluteUrl('/icons/icon-192.png');
  const fb2 = toAbsoluteUrl('/favicon.png');

  return `<span class="${className}">
    <img
      src="${escapeHtml(primary)}"
      data-fb1="${escapeHtml(fb1)}"
      data-fb2="${escapeHtml(fb2)}"
      alt="Pi &amp; Pixels Logo"
      crossorigin="anonymous"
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

const formatRichTextHtml = (raw = '') => {
  const tokens = [];
  const stash = (html) => {
    const key = `@@PPTOK${tokens.length}@@`;
    tokens.push(html);
    return key;
  };

  let text = String(raw ?? '');

  text = text.replace(/```[a-zA-Z0-9_-]*\r?\n?([\s\S]*?)```/g, (_, code) =>
    stash(
      `<pre class="code-block"><code>${escapeHtml(code.replace(/\r?\n$/, ''))}</code></pre>`
    )
  );

  text = text.replace(/`([^`\n]+)`/g, (_, code) =>
    stash(`<code class="inline-code">${escapeHtml(code)}</code>`)
  );

  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) =>
    stash(`<div class="math-display">${renderLatexHtml(expr, true)}</div>`)
  );

  text = text.replace(/\$([^$\n]+?)\$/g, (full, expr) => {
    if (expr.startsWith(' ') || expr.endsWith(' ')) return full;
    return stash(`<span class="math-inline">${renderLatexHtml(expr, false)}</span>`);
  });

  let html = escapeHtml(text);
  html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\r?\n/g, '<br/>');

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

const getDirectPaperUrl = (paper) => {
  if (!paper) return PI_PIXELS_PORTAL_URL;
  if (paper.paperKind === 'pyq' && paper.year) {
    const track = paper.classId === 'class-12' ? 'isc-class-12' : 'icse-class-10';
    return `${PI_PIXELS_WEBSITE_URL}/pyqs/${track}/${paper.year}/`;
  }
  if (paper.classId && paper.id) {
    return `${PI_PIXELS_WEBSITE_URL}/sample-papers/${paper.classId}/${paper.id}/`;
  }
  return `${PI_PIXELS_WEBSITE_URL}/sample-papers/`;
};

export const buildSamplePaperShareText = (paper, classLabel = '') => {
  const isPyq = paper?.paperKind === 'pyq';
  const noun = isPyq ? 'Board PYQ Paper' : 'Sample Question Paper';
  const title = paper?.examTitle || paper?.shortLabel || noun;
  const subject = paper?.subject || 'Computer Science';
  const cls = classLabel ? `${classLabel} ` : '';
  const directUrl = getDirectPaperUrl(paper);

  return [
    `Pi & Pixels — FREE ${cls}${noun}`,
    `${title} (${subject} • ${paper?.maxMarks || ''} Marks)`,
    '',
    `Read Online: ${directUrl}`,
    'For complete step-by-step Model Solutions, Java programs & VDTs (100% Free):',
    `Student Portal: ${PI_PIXELS_PORTAL_URL}`,
    `Android App: ${PI_PIXELS_APP_URL}`,
  ].join('\n');
};

const buildSheetInnerHtml = (paper, { classLabel = '', logoDataUrl = undefined } = {}) => {
  const isPyq = paper.paperKind === 'pyq';
  const paperTypeBadge = isPyq ? '100% Free Board PYQ' : '100% Free Sample Paper';
  const paperTypeNoun = isPyq ? 'Board PYQ Papers' : 'Sample Papers';
  const diagramSvgMap = captureRenderedDiagrams(paper.id);
  const headerLogoHtml = buildBrandLogoHtml('brand-logo', logoDataUrl);
  const ctaLogoHtml = buildBrandLogoHtml('cta-logo', logoDataUrl);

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
                                <span class="opt-text">${formatRichTextHtml(opt)}</span>
                              </div>
                            `
                              )
                              .join('')}
                          </div>`
                        : '';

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
                <div class="q-header-text">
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

  return `
    <div class="brand-bar">
      <div class="brand-left">
        ${headerLogoHtml}
        <div class="brand-text">
          <div class="brand-name">Pi &amp; Pixels — Academy of Computer Science</div>
          <div class="brand-sub">Guided by Subhasis Das • ICSE &amp; ISC Computer Science</div>
        </div>
      </div>
      <div class="brand-right">
        <div><span class="free-pill">${paperTypeBadge}</span></div>
        <div class="brand-contact"><a href="${PI_PIXELS_WEBSITE_URL}" target="_blank" rel="noopener">piandpixels.in</a> • 7449858122</div>
      </div>
    </div>

    <div class="solution-strip">
      <span>
        <strong>Question Paper Only (No Solutions).</strong> All ${paperTypeNoun} &amp; Solutions are <strong>100% Free</strong>.
      </span>
      <span>
        Solutions:
        <a href="${PI_PIXELS_PORTAL_URL}" target="_blank" rel="noopener">Pi &amp; Pixels Website</a>
        &nbsp;|&nbsp;
        <a href="${PI_PIXELS_APP_URL}" target="_blank" rel="noopener">Pi &amp; Pixels App</a>
      </span>
    </div>

    <header class="masthead">
      <div class="masthead-meta">
        <span>${escapeHtml(paper.paperCode || '')}</span>
        <span class="masthead-exam">${escapeHtml(paper.examTitle || '')}${classLabel ? ` (${escapeHtml(classLabel)})` : ''}</span>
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
        <h3 class="cta-title">Want Complete Step-by-Step Solutions for This Paper?</h3>
        <p class="cta-desc">
          Access full board-style answers, Java programs with Variable Description Tables (VDT), K-Map reductions, and chapter-wise practice MCQs on the <strong>Pi &amp; Pixels Student Portal</strong>. Every paper and its complete solution are <strong>100% free of cost</strong>.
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
  `;
};

// Shared scoped sheet CSS.
// When forHtml2Canvas=true, applies exact 100%-container sizing and html2canvas baseline alignment fixes.
const buildSheetCss = (scope = '.sheet', { forHtml2Canvas = false } = {}) => `
  ${scope} {
    width: 100%;
    max-width: 100%;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    color: #0f172a;
    background: #ffffff;
    line-height: 1.48;
    overflow-wrap: break-word;
    word-wrap: break-word;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  ${scope} *, ${scope} *::before, ${scope} *::after { box-sizing: border-box; }
  ${scope} .katex-mathml { display: none !important; }

  ${scope} .brand-bar {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 65%, #1d4ed8 100%);
    color: #ffffff;
    padding: 12px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .brand-left { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
  ${scope} .brand-text { min-width: 0; }
  ${scope} .brand-logo {
    width: 42px;
    height: 42px;
    border-radius: 999px;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.85);
    background: #1e249c;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  ${scope} .brand-logo img,
  ${scope} .brand-logo .logo-svg-fallback,
  ${scope} .brand-logo svg { width: 100%; height: 100%; display: block; object-fit: cover; }
  ${scope} .brand-name { font-size: 15px; font-weight: 900; letter-spacing: 0.2px; line-height: 1.2; color: #ffffff; }
  ${scope} .brand-sub { font-size: 10.5px; color: #bae6fd; font-weight: 600; margin-top: 2px; line-height: 1.25; }
  ${scope} .brand-right { text-align: right; font-size: 10.5px; line-height: 1.4; color: #ffffff; flex-shrink: 0; }
  ${scope} .brand-contact { margin-top: 4px; white-space: nowrap; }
  ${scope} .free-pill {
    display: inline-block;
    background: #10b981;
    color: #ffffff;
    font-size: 9.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    line-height: 1.2;
    padding: ${forHtml2Canvas ? '2px 9px 6px 9px' : '3px 9px'};
    border-radius: 999px;
    white-space: nowrap;
  }
  ${scope} .brand-right a { color: #e0f2fe; text-decoration: underline; font-weight: 700; }

  ${scope} .solution-strip {
    background: #eff6ff;
    border-bottom: 1px solid #bfdbfe;
    padding: 7px 18px;
    font-size: 10.5px;
    color: #1e3a8a;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .solution-strip a { color: #1d4ed8; font-weight: 800; text-decoration: underline; }

  ${scope} .masthead {
    padding: 14px 18px;
    border-bottom: 2px solid #0f172a;
    background: #ffffff;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .masthead-meta {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10.5px;
    font-weight: 700;
    color: #334155;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    margin-bottom: 8px;
  }
  ${scope} .masthead-exam { text-align: right; }
  ${scope} .subject-title {
    text-align: center;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 20px;
    font-weight: 900;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    margin: 0;
    color: #020617;
  }
  ${scope} .exam-specs {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #0f172a;
  }
  ${scope} .instructions-box {
    margin-top: 10px;
    padding: 9px 12px;
    border: 1px solid #94a3b8;
    border-radius: 8px;
    background: #ffffff;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 11px;
    color: #1e293b;
  }
  ${scope} .instructions-box p { margin: 2.5px 0; }
  ${scope} .instructions-box p:nth-child(2) { font-style: italic; font-weight: 700; color: #020617; }

  ${scope} .paper-body { display: block; padding: 14px 18px 20px 18px; }
  ${scope} .paper-section { display: block; margin-bottom: 18px; }
  ${scope} .section-banner {
    display: block;
    text-align: center;
    border-top: 2px solid #0f172a;
    border-bottom: 2px solid #0f172a;
    background: #ffffff;
    padding: 7px 10px;
    margin-bottom: 11px;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }
  ${scope} .part-label { font-size: 10px; font-weight: 800; letter-spacing: 0.9px; color: #1e3a8a; text-transform: uppercase; }
  ${scope} .section-title {
    margin: 2px 0 0 0;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 14.5px;
    font-weight: 900;
    text-transform: uppercase;
    color: #020617;
  }
  ${scope} .section-marks { font-weight: 700; color: #1e293b; margin-left: 4px; }
  ${scope} .section-subtitle { margin: 3px 0 0 0; font-size: 11.5px; font-style: italic; color: #334155; }
  ${scope} .section-note {
    background: #ffffff;
    border: 1px solid #94a3b8;
    border-left: 3px solid #475569;
    border-radius: 6px;
    padding: 7px 11px;
    font-size: 11px;
    font-style: italic;
    color: #1e293b;
    margin-bottom: 11px;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  ${scope} .question-card {
    display: block;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 12px 14px;
    margin-bottom: 12px;
    background: #ffffff;
  }
  ${scope} .question-card.single-q { break-inside: avoid; page-break-inside: avoid; }
  ${scope} .q-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 7px;
    margin-bottom: 8px;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }
  ${scope} .q-header-text { min-width: 0; flex: 1; }
  ${scope} .q-title { margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 14.5px; font-weight: 900; color: #020617; }
  ${scope} .q-instruction { margin: 3px 0 0 0; font-size: 11px; font-style: italic; color: #334155; }
  ${scope} .marks-box {
    display: inline-block;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11.5px;
    font-weight: 800;
    line-height: 1.2;
    background: #ffffff;
    border: 1px solid #64748b;
    border-radius: 6px;
    padding: ${forHtml2Canvas ? '1px 7px 5px 7px' : '2px 7px'};
    white-space: nowrap;
    color: #0f172a;
    flex-shrink: 0;
  }
  ${scope} .q-prompt { font-size: 12.5px; color: #0f172a; margin-bottom: 7px; min-width: 0; overflow-wrap: break-word; }
  ${scope} .math-inline { display: inline-block; vertical-align: baseline; margin: 0 1px; }
  ${scope} .math-display { margin: 7px 0; text-align: center; overflow-x: auto; }

  ${scope} .sub-list { display: block; }
  ${scope} .sub-item {
    display: block;
    border-top: 1px solid #e2e8f0;
    margin-top: 9px;
    padding-top: 8px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .sub-item:first-child { border-top: none; margin-top: 0; padding-top: 0; }
  ${scope} .sub-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
  ${scope} .sub-body { display: flex; align-items: flex-start; gap: 7px; flex: 1; min-width: 0; }
  ${scope} .sub-label { font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 12.5px; color: #020617; flex-shrink: 0; }
  ${scope} .sub-prompt { font-size: 12.5px; color: #0f172a; flex: 1; min-width: 0; overflow-wrap: break-word; }
  ${scope} .marks-badge {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 700;
    color: #0f172a;
    white-space: nowrap;
    flex-shrink: 0;
  }

  ${scope} .options-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 6px 10px;
    margin: 7px 0 0 22px;
  }
  ${scope} .option-item {
    font-size: 11.5px;
    padding: ${forHtml2Canvas ? '3px 8px 6px 8px' : '4px 8px'};
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background: #ffffff;
    color: #0f172a;
    display: flex;
    gap: 5px;
    align-items: flex-start;
    min-width: 0;
  }
  ${scope} .opt-letter { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; color: #334155; flex-shrink: 0; }
  ${scope} .opt-text { min-width: 0; flex: 1; overflow-wrap: break-word; }

  ${scope} .code-block {
    margin: 7px 0 7px 22px;
    padding: 8px 11px;
    border-radius: 6px;
    background: #f8fafc;
    color: #0f172a;
    border: 1px solid #cbd5e1;
    border-left: 3px solid #1e3a8a;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 11px;
    line-height: 1.45;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-wrap: anywhere;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .q-prompt .code-block,
  ${scope} .question-card > .code-block { margin-left: 0; }
  ${scope} .inline-code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.91em;
    background: #f1f5f9;
    border: ${forHtml2Canvas ? 'none' : '1px solid #cbd5e1'};
    padding: ${forHtml2Canvas ? '0 3px' : '0.5px 4px'};
    border-radius: 3px;
    color: #0f172a;
    font-weight: 600;
    word-break: break-word;
  }
  ${scope} .q-table {
    border-collapse: collapse;
    margin: 8px 0;
    font-size: 11.5px;
    width: auto;
    min-width: 220px;
    max-width: 100%;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .q-table th, ${scope} .q-table td { border: 1px solid #64748b; padding: 5px 9px; text-align: left; color: #0f172a; }
  ${scope} .q-table thead th { background: #f8fafc; font-weight: 800; color: #020617; }
  ${scope} .kmap-wrap { margin: 8px 0; break-inside: avoid; page-break-inside: avoid; }
  ${scope} .kmap-title { font-size: 11px; font-weight: 700; margin-bottom: 4px; color: #0f172a; }
  ${scope} .kmap-cell { text-align: center !important; font-family: monospace; font-weight: 700; min-width: 34px; }
  ${scope} .diagram-box {
    margin: 9px 0;
    padding: 8px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    text-align: center;
    background: #ffffff;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .diagram-box svg { max-width: 100%; height: auto; }

  ${scope} .cta-box {
    margin-top: 18px;
    border: 2px solid #1d4ed8;
    border-radius: 10px;
    background: #ffffff;
    padding: 14px 16px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .cta-top { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  ${scope} .cta-logo {
    width: 30px;
    height: 30px;
    border-radius: 999px;
    overflow: hidden;
    background: #1e249c;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  ${scope} .cta-logo img,
  ${scope} .cta-logo .logo-svg-fallback,
  ${scope} .cta-logo svg { width: 100%; height: 100%; display: block; object-fit: cover; }
  ${scope} .cta-badge {
    display: inline-block;
    background: #1d4ed8;
    color: #ffffff;
    font-size: 9.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    line-height: 1.2;
    padding: ${forHtml2Canvas ? '2px 10px 6px 10px' : '3px 10px'};
    border-radius: 999px;
  }
  ${scope} .cta-title { margin: 0 0 6px 0; font-size: 14.5px; font-weight: 900; color: #0f172a; }
  ${scope} .cta-desc { margin: 0 0 11px 0; font-size: 11.5px; color: #1e293b; }
  ${scope} .cta-links {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 10px;
  }
  ${scope} .cta-card { background: #ffffff; border: 1px solid #94a3b8; border-radius: 8px; padding: 8px 11px; min-width: 0; }
  ${scope} .cta-card-label { font-size: 9.5px; font-weight: 800; text-transform: uppercase; color: #1e3a8a; margin-bottom: 3px; }
  ${scope} .cta-card a { font-size: 11.5px; font-weight: 800; color: #1d4ed8; text-decoration: underline; word-break: break-all; }
  ${scope} .cta-footnote {
    margin-top: 10px;
    font-size: 10.5px;
    color: #334155;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 6px;
    border-top: 1px dashed #94a3b8;
    padding-top: 7px;
  }
  ${scope} .paper-footer {
    margin-top: 14px;
    padding-top: 9px;
    border-top: 2px solid #0f172a;
    text-align: center;
    font-size: 10.5px;
    color: #334155;
    font-family: Georgia, 'Times New Roman', serif;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  ${scope} .paper-footer strong { color: #020617; }
`;

// Generates a real binary A4 PDF File object in-browser (no print dialog, zero mobile viewport clipping)
export const generateQuestionPaperPdfFile = async (paper, { classLabel = '' } = {}) => {
  const [{ default: html2pdf }, logoDataUrl] = await Promise.all([
    import('html2pdf.js'),
    loadLogoDataUrl(),
  ]);

  const fileName = `${sanitizeFilename(
    `Pi-Pixels-${paper.paperCode || paper.id || 'Sample-Paper'}`
  )}.pdf`;

  await document.fonts?.ready?.catch(() => {});

  // Build a clean detached container whose width fills html2pdf's exact 194mm inner width (1:1 pixel match)
  const root = document.createElement('div');
  root.id = 'pp-pdf-export-root';

  const styleEl = document.createElement('style');
  styleEl.textContent = buildSheetCss('#pp-pdf-export-root', { forHtml2Canvas: true });

  root.appendChild(styleEl);
  root.insertAdjacentHTML('beforeend', buildSheetInnerHtml(paper, { classLabel, logoDataUrl }));

  const pdfBlob = await html2pdf()
    .set({
      // [top, left, bottom, right] in mm -> inner A4 width = 194mm (733px at 96dpi)
      margin: [10, 8, 10, 8],
      filename: fileName,
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: 0,
        windowWidth: 900,
        onclone: (clonedDoc) => {
          // Prevent narrow mobile phone viewports (360-430px) from clipping html2pdf's 194mm container
          clonedDoc.documentElement.style.width = '900px';
          clonedDoc.documentElement.style.overflowX = 'visible';
          clonedDoc.body.style.width = '900px';
          clonedDoc.body.style.margin = '0';
          clonedDoc.body.style.overflowX = 'visible';

          const overlay = clonedDoc.querySelector('.html2pdf__overlay');
          if (overlay) {
            overlay.style.width = '900px';
            overlay.style.right = 'auto';
            overlay.style.overflow = 'visible';
          }
          const container = clonedDoc.querySelector('.html2pdf__container');
          if (container) {
            container.style.left = '0';
            container.style.right = 'auto';
            container.style.margin = '0';
            container.style.overflow = 'visible';
          }
        },
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: {
        mode: ['css', 'legacy'],
        avoid: [
          '.brand-bar',
          '.solution-strip',
          '.masthead',
          '.section-banner',
          '.section-note',
          '.q-header',
          '.question-card.single-q',
          '.sub-item',
          '.code-block',
          '.q-table',
          '.kmap-wrap',
          '.diagram-box',
          '.cta-box',
          '.paper-footer',
        ],
      },
    })
    .from(root)
    .outputPdf('blob');

  const file = new File([pdfBlob], fileName, { type: 'application/pdf' });
  return { file, blob: pdfBlob, fileName };
};

// Lightweight Share Options Modal (shown on Desktop or when mobile browser needs a fresh tap to open Share Sheet)
const showPdfShareOptionsModal = ({ paper, classLabel, file, blob, fileName, shareText }) => {
  const existing = document.getElementById('pp-share-pdf-modal');
  if (existing) existing.remove();

  const blobUrl = URL.createObjectURL(blob);
  const directUrl = getDirectPaperUrl(paper);
  const canNativeShareFile = Boolean(
    typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
  );

  const overlay = document.createElement('div');
  overlay.id = 'pp-share-pdf-modal';
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;';

  const closeModal = () => {
    URL.revokeObjectURL(blobUrl);
    overlay.remove();
  };

  overlay.innerHTML = `
    <div style="width:100%;max-width:420px;background:#ffffff;border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 24px 60px rgba(2,6,23,0.35);overflow:hidden;">
      <div style="background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 65%,#1d4ed8 100%);color:#fff;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:15px;font-weight:800;line-height:1.2;">PDF Ready to Share</div>
          <div style="font-size:11px;color:#bae6fd;margin-top:2px;">${escapeHtml(fileName)}</div>
        </div>
        <button id="pp-share-close" type="button" aria-label="Close" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:10px;width:32px;height:32px;font-size:18px;font-weight:700;cursor:pointer;line-height:1;">&times;</button>
      </div>

      <div style="padding:18px 20px;display:flex;flex-direction:column;gap:10px;">
        ${
          canNativeShareFile
            ? `<button id="pp-share-native-file" type="button" style="width:100%;padding:12px 16px;border-radius:12px;border:none;background:#1d4ed8;color:#fff;font-size:14px;font-weight:800;cursor:pointer;">
                Share PDF to Apps (WhatsApp, Gmail, Telegram...)
              </button>`
            : ''
        }

        <button id="pp-share-download" type="button" style="width:100%;padding:12px 16px;border-radius:12px;border:1px solid #cbd5e1;background:${canNativeShareFile ? '#f8fafc' : '#1d4ed8'};color:${canNativeShareFile ? '#0f172a' : '#ffffff'};font-size:14px;font-weight:800;cursor:pointer;">
          Download PDF File (.pdf)
        </button>

        <button id="pp-share-whatsapp" type="button" style="width:100%;padding:11px 16px;border-radius:12px;border:none;background:#16a34a;color:#fff;font-size:13.5px;font-weight:800;cursor:pointer;">
          Share via WhatsApp (+ Download PDF)
        </button>

        <button id="pp-share-copy" type="button" style="width:100%;padding:10px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#1e293b;font-size:13px;font-weight:700;cursor:pointer;">
          Copy Paper Link &amp; Message
        </button>

        <button id="pp-share-print" type="button" style="width:100%;padding:9px 14px;border-radius:10px;border:none;background:transparent;color:#475569;font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline;">
          Open Print View Instead
        </button>
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.body.appendChild(overlay);

  const triggerDownload = () => {
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  overlay.querySelector('#pp-share-close')?.addEventListener('click', closeModal);

  overlay.querySelector('#pp-share-native-file')?.addEventListener('click', async () => {
    try {
      await navigator.share({
        title: `${paper.examTitle || paper.shortLabel} (Pi & Pixels)`,
        text: shareText,
        files: [file],
      });
      closeModal();
    } catch (err) {
      if (err?.name !== 'AbortError') {
        triggerDownload();
      }
    }
  });

  overlay.querySelector('#pp-share-download')?.addEventListener('click', () => {
    triggerDownload();
  });

  overlay.querySelector('#pp-share-whatsapp')?.addEventListener('click', () => {
    triggerDownload();
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  overlay.querySelector('#pp-share-copy')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(shareText);
      btn.textContent = 'Copied to Clipboard!';
      setTimeout(() => {
        btn.textContent = 'Copy Paper Link & Message';
      }, 2000);
    } catch {
      window.prompt('Copy paper link:', directUrl);
    }
  });

  overlay.querySelector('#pp-share-print')?.addEventListener('click', () => {
    closeModal();
    openBrandedQuestionPaperPdf(paper, { classLabel });
  });
};

// Primary Share PDF function: generates real .pdf binary & opens native Share Sheet (or Share Options Modal)
export const shareBrandedQuestionPaperPdf = async (paper, { classLabel = '' } = {}) => {
  if (!paper) return false;
  const shareText = buildSamplePaperShareText(paper, classLabel);
  const title = `${paper.examTitle || paper.shortLabel || 'Question Paper'} — Pi & Pixels`;

  try {
    const { file, blob, fileName } = await generateQuestionPaperPdfFile(paper, { classLabel });

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({ title, text: shareText, files: [file] });
        return true;
      } catch (err) {
        if (err?.name === 'AbortError') {
          return true;
        }
      }
    }

    showPdfShareOptionsModal({ paper, classLabel, file, blob, fileName, shareText });
    return true;
  } catch (err) {
    console.error('PDF generation for share failed:', err);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text: shareText, url: getDirectPaperUrl(paper) });
        return true;
      } catch {
        // ignore
      }
    }
    openBrandedQuestionPaperPdf(paper, { classLabel });
    return false;
  }
};

// Classic Print-Mode Exporter (Vector crisp printing / Save as PDF via browser print dialog)
export const openBrandedQuestionPaperPdf = (paper, { classLabel = '' } = {}) => {
  if (!paper) return false;

  const localKatexCss = collectLocalKatexCss();
  const popup = window.open('', '_blank', 'width=980,height=840');
  if (!popup) {
    alert(
      'Pop-up was blocked by your browser. Please allow pop-ups for piandpixels.in to open the Print View.'
    );
    return false;
  }

  const docTitle = `${paper.paperCode || paper.id} — ${paper.examTitle || 'Sample Paper'} (Pi & Pixels)`;
  const sheetHtml = buildSheetInnerHtml(paper, { classLabel });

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
    @page { size: A4; margin: 14mm 14mm 16mm 14mm; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 0; background: #f1f5f9; }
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
      font-family: system-ui, -apple-system, sans-serif;
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.25);
    }
    .no-print-bar .hint { font-size: 13px; color: #cbd5e1; }
    .no-print-bar .hint strong { color: #38bdf8; }
    .btn-group { display: flex; gap: 8px; }
    .btn { border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .btn-primary { background: #2563eb; color: #fff; }
    .btn-secondary { background: #334155; color: #f8fafc; }
    .sheet {
      max-width: 820px;
      margin: 20px auto 40px auto;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(15, 23, 42, 0.08);
    }
    ${buildSheetCss('.sheet', { forHtml2Canvas: false })}
    @media print {
      body { background: #ffffff; }
      .no-print-bar { display: none !important; }
      .sheet { max-width: 100%; margin: 0; border: none; border-radius: 0; box-shadow: none; overflow: visible !important; }
      .sheet .paper-body { padding: 14px 4px 10px 4px; }
      .sheet .question-card.multi-q { border: none; padding: 4px 0; }
      .sheet .q-table thead th { background: #ffffff; }
    }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <div class="hint">
      <strong>Pi &amp; Pixels Print-Friendly Question Paper (No Solutions)</strong> — Choose <strong>Save as PDF</strong> or print with minimal ink.
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" onclick="window.print()">Save as PDF / Print</button>
      <button class="btn btn-secondary" onclick="window.close()">Close</button>
    </div>
  </div>
  <div class="sheet">${sheetHtml}</div>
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