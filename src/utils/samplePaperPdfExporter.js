// Branded Pi & Pixels Vector PDF Generator & Native Sharer (Questions ONLY — No Solutions)
// Uses pure-vector jsPDF for shareBrandedQuestionPaperPdf (zero mobile viewport clipping,
// clickable links, vector stacked fractions, exact page breaks) and keeps Print View for desktop printing.
import katex from 'katex';

export const PI_PIXELS_WEBSITE_URL = 'https://piandpixels.in';
export const PI_PIXELS_PORTAL_URL = 'https://piandpixels.in/#/portal';
export const PI_PIXELS_APP_URL =
  'https://play.google.com/store/apps/details?id=in.piandpixels.portal';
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

let cachedCircularLogoPng = undefined;

// Renders /logo.png (or vector fallback) into a crisp circular PNG Data URL for jsPDF
const loadCircularLogoPng = async () => {
  if (cachedCircularLogoPng !== undefined) return cachedCircularLogoPng;

  const drawCircularImg = (img) => {
    const size = 180;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.drawImage(img, 0, 0, size, size);
    ctx.restore();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
    ctx.stroke();
    return canvas.toDataURL('image/png');
  };

  const loadImg = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });

  const candidates = [
    toAbsoluteUrl(PI_PIXELS_LOGO_PATH),
    toAbsoluteUrl('/icons/icon-192.png'),
    toAbsoluteUrl('/favicon.png'),
  ];

  for (const url of candidates) {
    try {
      const img = await loadImg(url);
      if (img && img.naturalWidth > 0) {
        const png = drawCircularImg(img);
        if (png) {
          cachedCircularLogoPng = png;
          return png;
        }
      }
    } catch {
      // try next candidate
    }
  }

  // Fallback: render inline SVG logo to circular PNG
  try {
    const blob = new Blob([FALLBACK_LOGO_SVG], { type: 'image/svg+xml;charset=utf-8' });
    const objUrl = URL.createObjectURL(blob);
    const img = await loadImg(objUrl);
    URL.revokeObjectURL(objUrl);
    if (img) {
      cachedCircularLogoPng = drawCircularImg(img);
      return cachedCircularLogoPng;
    }
  } catch {
    // ignore
  }

  cachedCircularLogoPng = null;
  return null;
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

const rasterizeSvgForPdf = async (svgHtml) => {
  if (!svgHtml) return null;
  try {
    let svgStr = svgHtml;
    if (!/xmlns=/.test(svgStr)) {
      svgStr = svgStr.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const vbMatch = svgStr.match(/viewBox=["']\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*["']/i);
    let w = 480;
    let h = 220;
    if (vbMatch) {
      w = Math.max(80, Number(vbMatch[3]) || 480);
      h = Math.max(50, Number(vbMatch[4]) || 220);
    }

    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = await new Promise((resolve) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => resolve(null);
      el.src = url;
    });
    URL.revokeObjectURL(url);
    if (!img) return null;

    const scale = 3;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { dataUrl: canvas.toDataURL('image/png'), width: w, height: h };
  } catch {
    return null;
  }
};

/* ============================================================================
 * WIN-ANSI TEXT & LATEX PARSING HELPERS FOR PURE-VECTOR jsPDF
 * ============================================================================ */

const cleanPdfText = (input = '') =>
  String(input ?? '')
    .replace(/\u2014/g, '—')
    .replace(/\u2013/g, '-')
    .replace(/\u2212/g, '-')
    .replace(/[\u2018\u2019\u2032]/g, "'")
    .replace(/[\u201C\u201D\u2033]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u2022/g, '•')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u2260/g, '!=')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2194/g, '<->')
    .replace(/\u2295/g, ' XOR ')
    .replace(/\u2299/g, ' XNOR ')
    .replace(/\u221A/g, 'sqrt')
    .replace(/\u221E/g, 'infinity')
    .replace(/\u2211/g, 'Sum')
    .replace(/\u220F/g, 'Prod')
    .replace(/\u03C0/g, 'pi')
    .replace(/\u2208/g, ' in ')
    .replace(/\u2200/g, 'for all ')
    .replace(/\u2070/g, '^0')
    .replace(/\u2074/g, '^4')
    .replace(/\u2075/g, '^5')
    .replace(/\u2076/g, '^6')
    .replace(/\u2077/g, '^7')
    .replace(/\u2078/g, '^8')
    .replace(/\u2079/g, '^9')
    .replace(/\u207F/g, '^n')
    .replace(/\u00A0/g, ' ')
    // Strip any remaining non-WinAnsi characters safely so jsPDF never prints garbage glyphs
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF\u2014\u2022]/g, '');

const simplifyInlineLatex = (tex = '') => {
  let s = String(tex || '').trim();
  s = s
    .replace(/\\text\s*\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\s*\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\s*\{([^}]*)\}/g, '$1')
    .replace(/\\overline\s*\{([^}]*)\}/g, (_, g) => (g.length > 1 ? `(${g})'` : `${g}'`))
    .replace(/\\bar\s*\{([^}]*)\}/g, (_, g) => `${g}'`)
    .replace(/\\sqrt\s*\{([^}]*)\}/g, 'sqrt($1)')
    .replace(/\\left|\\right/g, '')
    .replace(/\\times/g, ' × ')
    .replace(/\\cdot/g, ' · ')
    .replace(/\\div/g, ' ÷ ')
    .replace(/\\pm/g, ' ± ')
    .replace(/\\le\b|\\leq\b/g, ' <= ')
    .replace(/\\ge\b|\\geq\b/g, ' >= ')
    .replace(/\\ne\b|\\neq\b/g, ' != ')
    .replace(/\\to\b|\\rightarrow\b/g, ' -> ')
    .replace(/\\oplus/g, ' XOR ')
    .replace(/\\cdots|\\ldots|\\dots/g, '...')
    .replace(/\\Sigma/g, 'Sum')
    .replace(/\\Pi/g, 'Prod')
    .replace(/\\pi\b/g, 'pi')
    .replace(/\\neg|\\lnot/g, '¬')
    .replace(/\\,|\\;|\\:|\\!/g, ' ')
    .replace(/\^\{2\}|\^2\b/g, '²')
    .replace(/\^\{3\}|\^3\b/g, '³')
    .replace(/\^\{([^}]+)\}/g, '^($1)')
    .replace(/_\{([^}]+)\}/g, '_$1')
    .replace(/[{}]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleanPdfText(s);
};

// Reads a balanced `{...}` group starting at `startIdx`
const readBraceGroup = (str, startIdx) => {
  let i = startIdx;
  while (i < str.length && str[i] === ' ') i++;
  if (str[i] !== '{') {
    return { content: str[i] || '', end: i + 1 };
  }
  let depth = 0;
  let content = '';
  for (let j = i; j < str.length; j++) {
    const ch = str[j];
    if (ch === '{') {
      if (depth > 0) content += ch;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) return { content, end: j + 1 };
      content += ch;
    } else {
      content += ch;
    }
  }
  return { content, end: str.length };
};

// Parses LaTeX into vector-drawable atoms (fractions, superscripts, subscripts, overlines, plain text)
const parseMathAtoms = (latex = '') => {
  const atoms = [];
  const s = String(latex || '')
    .replace(/\\left|\\right/g, '')
    .replace(/\\,|\\;|\\:|\\!/g, ' ')
    .trim();
  let i = 0;
  let buf = '';

  const flushBuf = () => {
    if (buf) {
      atoms.push({ kind: 'text', value: cleanPdfText(buf) });
      buf = '';
    }
  };

  while (i < s.length) {
    // \frac{a}{b} or \dfrac{a}{b}
    if (s.startsWith('\\dfrac', i) || s.startsWith('\\frac', i)) {
      flushBuf();
      const cmdLen = s.startsWith('\\dfrac', i) ? 6 : 5;
      const g1 = readBraceGroup(s, i + cmdLen);
      const g2 = readBraceGroup(s, g1.end);
      atoms.push({
        kind: 'frac',
        numAtoms: parseMathAtoms(g1.content),
        denAtoms: parseMathAtoms(g2.content),
      });
      i = g2.end;
      continue;
    }

    // \overline{...} or \bar{...}
    if (s.startsWith('\\overline', i) || s.startsWith('\\bar', i)) {
      flushBuf();
      const cmdLen = s.startsWith('\\overline', i) ? 9 : 4;
      const g = readBraceGroup(s, i + cmdLen);
      atoms.push({ kind: 'overline', inner: parseMathAtoms(g.content) });
      i = g.end;
      continue;
    }

    // \text{...} / \mathrm{...}
    if (s.startsWith('\\text', i) || s.startsWith('\\mathrm', i)) {
      const cmdLen = s.startsWith('\\mathrm', i) ? 7 : 5;
      const g = readBraceGroup(s, i + cmdLen);
      buf += g.content;
      i = g.end;
      continue;
    }

    // Known symbol commands
    const cmdMatch = s.slice(i).match(/^\\([a-zA-Z]+)/);
    if (cmdMatch) {
      const cmd = cmdMatch[1];
      const symMap = {
        times: ' × ',
        cdot: ' · ',
        div: ' ÷ ',
        pm: ' ± ',
        cdots: ' ... ',
        ldots: ' ... ',
        dots: ' ... ',
        le: ' <= ',
        leq: ' <= ',
        ge: ' >= ',
        geq: ' >= ',
        ne: ' != ',
        neq: ' != ',
        to: ' -> ',
        rightarrow: ' -> ',
        oplus: ' XOR ',
        Sigma: 'Sum',
        Pi: 'Prod',
        pi: 'pi',
        sqrt: 'sqrt',
        neg: '¬',
      };
      buf += symMap[cmd] ?? cmd;
      i += cmdMatch[0].length;
      continue;
    }

    // Superscript ^ or Subscript _
    if ((s[i] === '^' || s[i] === '_') && i + 1 < s.length) {
      const isSup = s[i] === '^';
      const g = readBraceGroup(s, i + 1);
      // Pull the last character from buf as base if available
      if (buf.length > 0) {
        const baseChar = buf.slice(-1);
        buf = buf.slice(0, -1);
        flushBuf();
        atoms.push({
          kind: isSup ? 'sup' : 'sub',
          base: cleanPdfText(baseChar),
          script: simplifyInlineLatex(g.content),
        });
      } else {
        atoms.push({
          kind: isSup ? 'sup' : 'sub',
          base: '',
          script: simplifyInlineLatex(g.content),
        });
      }
      i = g.end;
      continue;
    }

    if (s[i] === '{' || s[i] === '}') {
      i++;
      continue;
    }

    buf += s[i];
    i++;
  }

  flushBuf();
  return atoms;
};

// Parses rich text (fenced code blocks, display/fraction math, bold, inline code) into drawable blocks
const parseRichBlocks = (raw = '') => {
  const blocks = [];
  const text = String(raw ?? '');

  // Step 1: Split around fenced code blocks
  const codeParts = text.split(/(```[a-zA-Z0-9_-]*\r?\n?[\s\S]*?```)/g);

  const parseInlineParagraph = (lineStr) => {
    const segments = [];
    const regex = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\$[^$\n]+?\$)/g;
    let last = 0;
    let match;
    while ((match = regex.exec(lineStr)) !== null) {
      if (match.index > last) {
        segments.push({ text: cleanPdfText(lineStr.slice(last, match.index)), style: 'normal' });
      }
      const tok = match[0];
      if (tok.startsWith('`')) {
        segments.push({ text: cleanPdfText(tok.slice(1, -1)), style: 'code' });
      } else if (tok.startsWith('**')) {
        segments.push({ text: cleanPdfText(tok.slice(2, -2)), style: 'bold' });
      } else if (tok.startsWith('$')) {
        const inner = tok.slice(1, -1);
        if (!inner.startsWith(' ') && !inner.endsWith(' ')) {
          segments.push({ text: simplifyInlineLatex(inner), style: 'math' });
        } else {
          segments.push({ text: cleanPdfText(tok), style: 'normal' });
        }
      }
      last = regex.lastIndex;
    }
    if (last < lineStr.length) {
      segments.push({ text: cleanPdfText(lineStr.slice(last)), style: 'normal' });
    }
    return segments.filter((seg) => seg.text.length > 0);
  };

  codeParts.forEach((part) => {
    if (!part) return;
    const fence = part.match(/^```[a-zA-Z0-9_-]*\r?\n?([\s\S]*?)```$/);
    if (fence) {
      blocks.push({ type: 'code', content: fence[1].replace(/\r?\n$/, '') });
      return;
    }

    // Step 2: Split around display math $$...$$
    const dispParts = part.split(/(\$\$[\s\S]+?\$\$)/g);
    dispParts.forEach((dp) => {
      if (!dp) return;
      if (dp.startsWith('$$') && dp.endsWith('$$')) {
        blocks.push({ type: 'formula', latex: dp.slice(2, -2).trim(), centered: true });
        return;
      }

      // Step 3: Split into lines; extract inline fraction math ($...\frac...$) onto clean formula rows
      const lines = dp.split(/\r?\n/);
      lines.forEach((ln) => {
        const trimmed = ln.trim();
        if (!trimmed) {
          if (blocks.length > 0 && blocks[blocks.length - 1].type !== 'spacer') {
            blocks.push({ type: 'spacer' });
          }
          return;
        }

        if (/\$[^$\n]*\\d?frac[^$\n]*\$/.test(ln)) {
          const fracParts = ln.split(/(\$[^$\n]*\\d?frac[^$\n]*\$)/g);
          fracParts.forEach((fp) => {
            if (!fp || !fp.trim()) return;
            if (fp.startsWith('$') && fp.endsWith('$') && /\\d?frac/.test(fp)) {
              blocks.push({ type: 'formula', latex: fp.slice(1, -1).trim(), centered: false });
            } else {
              const segs = parseInlineParagraph(fp.trim());
              if (segs.length) blocks.push({ type: 'paragraph', segments: segs });
            }
          });
        } else {
          const segs = parseInlineParagraph(ln);
          if (segs.length) blocks.push({ type: 'paragraph', segments: segs });
        }
      });
    });
  });

  // Trim trailing spacers
  while (blocks.length && blocks[blocks.length - 1].type === 'spacer') blocks.pop();
  return blocks;
};

/* ============================================================================
 * PURE-VECTOR jsPDF DOCUMENT BUILDER
 * ============================================================================ */

export const generateQuestionPaperPdfFile = async (paper, { classLabel = '' } = {}) => {
  const [jspdfMod, logoPng] = await Promise.all([
    import('jspdf'),
    loadCircularLogoPng(),
  ]);
  const JsPDF = jspdfMod.jsPDF || jspdfMod.default;

  // Capture & rasterize any SVG diagrams currently rendered on screen
  const rawDiagMap = captureRenderedDiagrams(paper.id);
  const diagImgMap = {};
  await Promise.all(
    Object.entries(rawDiagMap).map(async ([k, svgHtml]) => {
      const res = await rasterizeSvgForPdf(svgHtml);
      if (res) diagImgMap[k] = res;
    })
  );

  const doc = new JsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
  const PAGE_W = 210;
  const PAGE_H = 297;
  const M_X = 12;
  const M_TOP = 12;
  const M_BOT = 14;
  const CONTENT_W = PAGE_W - M_X * 2; // 186mm exact printable width
  const MAX_Y = PAGE_H - M_BOT;       // 283mm

  let y = M_TOP;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > MAX_Y && y > M_TOP + 2) {
      doc.addPage();
      y = M_TOP;
      return true;
    }
    return false;
  };

  // --- Rich Text Font Selector ---
  const applySegFont = (style, baseSize = 9.5, baseFont = 'helvetica') => {
    if (style === 'code') {
      doc.setFont('courier', 'normal');
      doc.setFontSize(Math.max(8, baseSize - 0.6));
    } else if (style === 'bold') {
      doc.setFont(baseFont, 'bold');
      doc.setFontSize(baseSize);
    } else if (style === 'math') {
      doc.setFont('times', 'italic');
      doc.setFontSize(baseSize + 0.5);
    } else {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(baseSize);
    }
  };

  // Wraps styled segments into lines that NEVER exceed maxW
  const layoutParagraphLines = (segments, maxW, baseSize = 9.5, baseFont = 'helvetica') => {
    const lines = [];
    let curLine = [];
    let curW = 0;

    const pushLine = () => {
      // Trim trailing whitespace token
      while (curLine.length && /^\s+$/.test(curLine[curLine.length - 1].text)) {
        curLine.pop();
      }
      if (curLine.length) {
        // Merge adjacent tokens of the same style so inline code pills are seamless
        const merged = [];
        curLine.forEach((t) => {
          const prev = merged[merged.length - 1];
          if (prev && prev.style === t.style) {
            prev.text += t.text;
            prev.width += t.width;
          } else {
            merged.push({ ...t });
          }
        });
        lines.push(merged);
      }
      curLine = [];
      curW = 0;
    };

    segments.forEach((seg) => {
      applySegFont(seg.style, baseSize, baseFont);
      const padExtra = seg.style === 'code' ? 1.4 : 0;
      const tokens = seg.text.match(/\S+|\s+/g) || [];

      tokens.forEach((tok) => {
        const isSpace = /^\s+$/.test(tok);
        if (isSpace && curLine.length === 0) return;

        let tw = doc.getTextWidth(tok);
        // Break ultra-long unspaced tokens (like URLs or arrays without spaces) cleanly
        if (!isSpace && tw + padExtra > maxW) {
          if (curLine.length > 0) pushLine();
          let chunk = '';
          for (const ch of tok) {
            const cw = doc.getTextWidth(chunk + ch);
            if (cw + padExtra > maxW && chunk.length > 0) {
              curLine.push({ text: chunk, style: seg.style, width: doc.getTextWidth(chunk) });
              pushLine();
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          if (chunk) {
            const cw = doc.getTextWidth(chunk);
            curLine.push({ text: chunk, style: seg.style, width: cw });
            curW = cw + padExtra;
          }
          return;
        }

        if (!isSpace && curW + tw + padExtra > maxW && curLine.length > 0) {
          pushLine();
        }
        if (isSpace && curLine.length === 0) return;

        curLine.push({ text: tok, style: seg.style, width: tw });
        curW += tw;
      });
    });

    pushLine();
    return lines;
  };

  // --- Vector Math Atom Measurer & Drawer (Supports Stacked Fractions, Powers, Subscripts, Overlines) ---
  const measureMathAtoms = (atoms, fontSize = 10.5) => {
    let totalW = 0;
    let hasFrac = false;

    atoms.forEach((a) => {
      if (a.kind === 'text') {
        doc.setFont('times', 'italic');
        doc.setFontSize(fontSize);
        totalW += doc.getTextWidth(a.value);
      } else if (a.kind === 'sup' || a.kind === 'sub') {
        doc.setFont('times', 'italic');
        doc.setFontSize(fontSize);
        const bw = doc.getTextWidth(a.base);
        doc.setFontSize(fontSize * 0.68);
        const sw = doc.getTextWidth(a.script);
        totalW += bw + sw + 0.4;
      } else if (a.kind === 'overline') {
        const inner = measureMathAtoms(a.inner, fontSize);
        totalW += inner.width + 0.6;
      } else if (a.kind === 'frac') {
        hasFrac = true;
        const nM = measureMathAtoms(a.numAtoms, fontSize * 0.88);
        const dM = measureMathAtoms(a.denAtoms, fontSize * 0.88);
        totalW += Math.max(nM.width, dM.width) + 3.2;
      }
    });

    return { width: totalW, hasFrac };
  };

  const drawMathAtoms = (atoms, startX, baselineY, fontSize = 10.5) => {
    let cx = startX;
    doc.setTextColor(15, 23, 42);

    atoms.forEach((a) => {
      if (a.kind === 'text') {
        doc.setFont('times', 'italic');
        doc.setFontSize(fontSize);
        doc.text(a.value, cx, baselineY);
        cx += doc.getTextWidth(a.value);
      } else if (a.kind === 'sup' || a.kind === 'sub') {
        doc.setFont('times', 'italic');
        doc.setFontSize(fontSize);
        if (a.base) {
          doc.text(a.base, cx, baselineY);
          cx += doc.getTextWidth(a.base);
        }
        doc.setFontSize(fontSize * 0.68);
        const yOff = a.kind === 'sup' ? -fontSize * 0.14 : fontSize * 0.1;
        doc.text(a.script, cx + 0.15, baselineY + yOff);
        cx += doc.getTextWidth(a.script) + 0.4;
      } else if (a.kind === 'overline') {
        const inner = measureMathAtoms(a.inner, fontSize);
        drawMathAtoms(a.inner, cx + 0.3, baselineY, fontSize);
        doc.setDrawColor(15, 23, 42);
        doc.setLineWidth(0.25);
        doc.line(cx + 0.2, baselineY - fontSize * 0.33, cx + inner.width + 0.4, baselineY - fontSize * 0.33);
        cx += inner.width + 0.6;
      } else if (a.kind === 'frac') {
        const subFont = fontSize * 0.88;
        const nM = measureMathAtoms(a.numAtoms, subFont);
        const dM = measureMathAtoms(a.denAtoms, subFont);
        const colW = Math.max(nM.width, dM.width) + 2.2;
        const barY = baselineY - fontSize * 0.11;

        // Numerator centered cleanly above bar
        drawMathAtoms(a.numAtoms, cx + 0.5 + (colW - nM.width) / 2, barY - 1.3, subFont);
        // Crisp horizontal fraction bar
        doc.setDrawColor(15, 23, 42);
        doc.setLineWidth(0.26);
        doc.line(cx + 0.5, barY, cx + 0.5 + colW, barY);
        // Denominator centered cleanly below bar
        drawMathAtoms(a.denAtoms, cx + 0.5 + (colW - dM.width) / 2, barY + subFont * 0.39, subFont);
        cx += colW + 1.0;
      }
    });

    return cx;
  };

  // --- Rich Blocks Measurer & Drawer ---
  const measureCodeBlock = (codeText, maxW) => {
    doc.setFont('courier', 'normal');
    doc.setFontSize(8.4);
    const innerW = Math.max(20, maxW - 7);
    const wrapped = [];
    String(codeText || '')
      .replace(/\t/g, '  ')
      .split(/\r?\n/)
      .forEach((rawLine) => {
        const cleaned = cleanPdfText(rawLine);
        if (!cleaned) {
          wrapped.push('');
        } else {
          const split = doc.splitTextToSize(cleaned, innerW);
          wrapped.push(...split);
        }
      });
    const lineH = 3.9;
    return { lines: wrapped, lineH, height: wrapped.length * lineH + 4.8 };
  };

  const drawCodeBlock = (codeText, x, startY, maxW) => {
    const { lines, lineH, height } = measureCodeBlock(codeText, maxW);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.roundedRect(x, startY, maxW, height, 1.5, 1.5, 'FD');

    // Left navy accent bar
    doc.setFillColor(30, 58, 138);
    doc.rect(x, startY, 1.1, height, 'F');

    doc.setFont('courier', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(15, 23, 42);
    lines.forEach((ln, idx) => {
      if (ln) doc.text(ln, x + 3.6, startY + 3.6 + idx * lineH);
    });
    return height;
  };

  const measureRichBlocks = (raw, maxW, baseSize = 9.5, baseFont = 'helvetica') => {
    const blocks = parseRichBlocks(raw);
    const lineH = baseSize * 0.46;
    let totalH = 0;

    const prepared = blocks.map((b) => {
      if (b.type === 'spacer') {
        totalH += 2.2;
        return { ...b, height: 2.2 };
      }
      if (b.type === 'code') {
        const m = measureCodeBlock(b.content, maxW);
        totalH += m.height + 2.2;
        return { ...b, ...m, height: m.height + 2.2 };
      }
      if (b.type === 'formula') {
        const atoms = parseMathAtoms(b.latex);
        let fSize = 10.5;
        let m = measureMathAtoms(atoms, fSize);
        if (m.width > maxW - 4 && m.width > 0) {
          fSize = Math.max(7.5, fSize * ((maxW - 4) / m.width));
          m = measureMathAtoms(atoms, fSize);
        }
        const h = m.hasFrac ? 11.5 : 6.2;
        totalH += h + 1.5;
        return { ...b, atoms, fSize, width: m.width, hasFrac: m.hasFrac, height: h + 1.5 };
      }
      // paragraph
      const lines = layoutParagraphLines(b.segments, maxW, baseSize, baseFont);
      const h = lines.length * lineH + 1.2;
      totalH += h;
      return { ...b, lines, lineH, height: h };
    });

    return { prepared, totalHeight: totalH };
  };

  const drawPreparedBlocks = (prepared, x, startY, maxW, baseSize = 9.5, baseFont = 'helvetica', textColor = [15, 23, 42]) => {
    let cy = startY;

    prepared.forEach((b) => {
      if (b.type === 'spacer') {
        cy += b.height;
        return;
      }
      if (b.type === 'code') {
        const h = drawCodeBlock(b.content, x, cy + 0.6, maxW);
        cy += h + 2.2;
        return;
      }
      if (b.type === 'formula') {
        const fx = b.centered ? x + Math.max(0, (maxW - b.width) / 2) : x + 1;
        const baseY = b.hasFrac ? cy + 6.4 : cy + 4.2;
        drawMathAtoms(b.atoms, fx, baseY, b.fSize);
        cy += b.height;
        return;
      }
      // paragraph
      b.lines.forEach((line) => {
        let lx = x;
        const baselineY = cy + b.lineH * 0.78;
        line.forEach((tok) => {
          applySegFont(tok.style, baseSize, baseFont);
          if (tok.style === 'code') {
            const padX = 0.8;
            doc.setFillColor(241, 245, 249);
            doc.roundedRect(lx, baselineY - 3.0, tok.width + padX * 2, 3.9, 0.7, 0.7, 'F');
            doc.setTextColor(15, 23, 42);
            doc.text(tok.text, lx + padX, baselineY);
            lx += tok.width + padX * 2 + 0.3;
          } else {
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            doc.text(tok.text, lx, baselineY);
            lx += tok.width;
          }
        });
        cy += b.lineH;
      });
      cy += 1.2;
    });

    return cy - startY;
  };

  // --- Table & K-Map Measurer / Drawer ---
  const prepareTable = (headers, rows, maxW, isKMap = false) => {
    const colCount = Math.max(
      headers.length,
      ...rows.map((r) => (Array.isArray(r) ? r.length : 1)),
      1
    );
    const tblW = isKMap ? Math.min(maxW, Math.max(66, colCount * 18)) : maxW;
    const colW = tblW / colCount;
    const fontSize = 8.5;
    const lineH = 3.8;

    const wrapRow = (cells, isHeader = false) => {
      doc.setFont('helvetica', isHeader ? 'bold' : 'normal');
      doc.setFontSize(fontSize);
      const wrappedCols = Array.from({ length: colCount }, (_, ci) => {
        const txt = simplifyInlineLatex(cleanPdfText(cells[ci] ?? ''));
        return doc.splitTextToSize(txt || ' ', Math.max(8, colW - 3.6));
      });
      const maxLines = Math.max(1, ...wrappedCols.map((c) => c.length));
      return { wrappedCols, height: maxLines * lineH + 2.8, isHeader };
    };

    const headRow = headers.length ? wrapRow(headers, true) : null;
    const bodyRows = rows.map((r) => wrapRow(Array.isArray(r) ? r : [r], false));
    const totalH = (headRow ? headRow.height : 0) + bodyRows.reduce((s, r) => s + r.height, 0);

    return { tblW, colW, colCount, headRow, bodyRows, totalH, fontSize, lineH, isKMap };
  };

  const drawPreparedTable = (tbl, x, startY) => {
    let cy = startY;
    const drawRow = (row) => {
      if (row.isHeader) {
        doc.setFillColor(241, 245, 249);
        doc.rect(x, cy, tbl.tblW, row.height, 'F');
      }
      doc.setDrawColor(100, 116, 139);
      doc.setLineWidth(0.22);
      row.wrappedCols.forEach((lines, ci) => {
        const cx = x + ci * tbl.colW;
        if (tbl.isKMap && ci === 0 && !row.isHeader) {
          doc.setFillColor(248, 250, 252);
          doc.rect(cx, cy, tbl.colW, row.height, 'FD');
        } else {
          doc.rect(cx, cy, tbl.colW, row.height, 'S');
        }
        const boldCell = row.isHeader || (tbl.isKMap && ci === 0);
        doc.setFont(tbl.isKMap && ci > 0 && !row.isHeader ? 'courier' : 'helvetica', boldCell ? 'bold' : 'normal');
        doc.setFontSize(tbl.fontSize);
        doc.setTextColor(15, 23, 42);
        lines.forEach((ln, li) => {
          const textX = tbl.isKMap ? cx + tbl.colW / 2 : cx + 1.8;
          doc.text(ln, textX, cy + 3.4 + li * tbl.lineH, {
            align: tbl.isKMap ? 'center' : 'left',
          });
        });
      });
      cy += row.height;
    };

    if (tbl.headRow) drawRow(tbl.headRow);
    tbl.bodyRows.forEach(drawRow);
    return tbl.totalH;
  };

  // --- MCQ 2-Column Options Measurer / Drawer ---
  const prepareOptions = (options, maxW) => {
    const gapX = 3.5;
    const gapY = 2.2;
    const colW = (maxW - gapX) / 2;
    const rows = [];
    let totalH = 0;

    for (let i = 0; i < options.length; i += 2) {
      const leftTxt = options[i];
      const rightTxt = i + 1 < options.length ? options[i + 1] : null;

      const leftM = measureRichBlocks(leftTxt, colW - 10, 8.8, 'helvetica');
      const rightM = rightTxt !== null ? measureRichBlocks(rightTxt, colW - 10, 8.8, 'helvetica') : null;
      const boxH = Math.max(leftM.totalHeight, rightM ? rightM.totalHeight : 0) + 3.2;

      rows.push({
        left: { letter: `(${String.fromCharCode(97 + i)})`, prepared: leftM.prepared },
        right: rightM ? { letter: `(${String.fromCharCode(97 + i + 1)})`, prepared: rightM.prepared } : null,
        boxH,
      });
      totalH += boxH + gapY;
    }

    return { rows, colW, gapX, gapY, totalH: Math.max(0, totalH - gapY) };
  };

  const drawPreparedOptions = (opts, x, startY) => {
    let cy = startY;
    opts.rows.forEach((row) => {
      const drawBox = (item, bx) => {
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.22);
        doc.roundedRect(bx, cy, opts.colW, row.boxH, 1.4, 1.4, 'FD');

        doc.setFont('courier', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        doc.text(item.letter, bx + 2.2, cy + 4.4);

        drawPreparedBlocks(item.prepared, bx + 8.6, cy + 1.4, opts.colW - 10, 8.8, 'helvetica');
      };

      drawBox(row.left, x);
      if (row.right) drawBox(row.right, x + opts.colW + opts.gapX);
      cy += row.boxH + opts.gapY;
    });
    return opts.totalH;
  };

  /* ==========================================================================
   * 1. BRANDED PI & PIXELS HEADER BAR + SOLUTION STRIP + CISCE MASTHEAD
   * ========================================================================== */
  const isPyq = paper.paperKind === 'pyq';
  const paperTypeBadge = isPyq ? '100% FREE BOARD PYQ' : '100% FREE SAMPLE PAPER';
  const paperTypeNoun = isPyq ? 'Board PYQ Papers' : 'Sample Papers';

  // Navy Brand Bar (186mm × 17mm)
  doc.setFillColor(22, 48, 128);
  doc.roundedRect(M_X, y, CONTENT_W, 17, 2.2, 2.2, 'F');
  doc.setFillColor(15, 23, 42);
  doc.rect(M_X, y, 64, 17, 'F');
  // Re-round left corners cleanly by overlaying a rounded rect on left half
  doc.setFillColor(22, 48, 128);
  doc.roundedRect(M_X, y, CONTENT_W, 17, 2.2, 2.2, 'F');

  if (logoPng) {
    doc.addImage(logoPng, 'PNG', M_X + 3.5, y + 2.5, 12, 12);
  } else {
    doc.setFillColor(30, 36, 156);
    doc.circle(M_X + 9.5, y + 8.5, 5.8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.text('Pi', M_X + 9.5, y + 8.8, { align: 'center', baseline: 'middle' });
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('Pi & Pixels — Academy of Computer Science', M_X + 18, y + 7.2);
  doc.setTextColor(186, 230, 253);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Guided by Subhasis Das • Computer Science For School & UG CS Students', M_X + 18, y + 12.2);

  // Right Emerald Pill (centered vertically via baseline: 'middle')
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  const pillW = doc.getTextWidth(paperTypeBadge) + 6;
  const pillX = M_X + CONTENT_W - pillW - 3.5;
  doc.setFillColor(16, 185, 129);
  doc.roundedRect(pillX, y + 2.8, pillW, 5.2, 2.6, 2.6, 'F');
  doc.setTextColor(255, 255, 255);
  doc.text(paperTypeBadge, pillX + pillW / 2, y + 5.5, { align: 'center', baseline: 'middle' });

  // Clickable website + phone under pill
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(224, 242, 254);
  const contactStr = 'piandpixels.in • 7449858122';
  const contactW = doc.getTextWidth(contactStr);
  doc.text(contactStr, M_X + CONTENT_W - 3.5, y + 12.6, { align: 'right' });
  doc.link(M_X + CONTENT_W - 3.5 - contactW, y + 9.8, 22, 4.5, { url: PI_PIXELS_WEBSITE_URL });

  y += 18.2;

  // Light Blue Solution Strip with clickable Portal + App links
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.setLineWidth(0.25);
  doc.roundedRect(M_X, y, CONTENT_W, 7.2, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(30, 58, 138);
  doc.text(
    `Question Paper Only (No Solutions). All ${paperTypeNoun} & Solutions are 100% Free.`,
    M_X + 3.2,
    y + 4.7
  );

  const appLinkLbl = 'Android App';
  const webLinkLbl = 'Free Solutions Portal';
  doc.setTextColor(29, 78, 216);
  const appW = doc.getTextWidth(appLinkLbl);
  const webW = doc.getTextWidth(webLinkLbl);
  const appX = M_X + CONTENT_W - 3.2 - appW;
  const webX = appX - 4.5 - webW;

  doc.text(webLinkLbl, webX, y + 4.7);
  doc.line(webX, y + 5.3, webX + webW, y + 5.3);
  doc.link(webX, y + 1, webW, 5.5, { url: PI_PIXELS_PORTAL_URL });

  doc.setTextColor(100, 116, 139);
  doc.text('|', appX - 2.6, y + 4.7);

  doc.setTextColor(29, 78, 216);
  doc.text(appLinkLbl, appX, y + 4.7);
  doc.line(appX, y + 5.3, appX + appW, y + 5.3);
  doc.link(appX, y + 1, appW, 5.5, { url: PI_PIXELS_APP_URL });

  y += 10.5;

  // CISCE Exam Paper Masthead
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(51, 65, 85);
  doc.text(cleanPdfText(paper.paperCode || '').toUpperCase(), M_X, y);
  const examRight = cleanPdfText(
    `${paper.examTitle || ''}${classLabel ? ` (${classLabel})` : ''}`
  ).toUpperCase();
  doc.text(examRight, M_X + CONTENT_W, y, { align: 'right' });
  y += 6.5;

  doc.setFont('times', 'bold');
  doc.setFontSize(15.5);
  doc.setTextColor(2, 6, 23);
  const subjLines = doc.splitTextToSize(cleanPdfText(paper.subject || '').toUpperCase(), CONTENT_W - 10);
  subjLines.forEach((sl) => {
    doc.text(sl, PAGE_W / 2, y, { align: 'center' });
    y += 5.8;
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(15, 23, 42);
  doc.text(
    `Maximum Marks: ${cleanPdfText(paper.maxMarks || '')}        |        Time allowed: ${cleanPdfText(
      paper.timeAllowed || ''
    )}`,
    PAGE_W / 2,
    y + 0.5,
    { align: 'center' }
  );
  y += 5.2;

  // Boxed Instructions
  const instrList = Array.isArray(paper.instructions) ? paper.instructions : [];
  if (instrList.length > 0) {
    const instrFontSize = 8.4;
    const instrLineH = 3.8;
    const wrappedInstr = instrList.map((ln, idx) => {
      doc.setFont('times', idx === 1 ? 'bolditalic' : 'normal');
      doc.setFontSize(instrFontSize);
      return {
        isEmph: idx === 1,
        lines: doc.splitTextToSize(cleanPdfText(ln), CONTENT_W - 8),
      };
    });
    const boxH =
      wrappedInstr.reduce((sum, it) => sum + it.lines.length * instrLineH + 0.8, 0) + 4.4;

    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.roundedRect(M_X, y, CONTENT_W, boxH, 1.8, 1.8, 'S');

    let iy = y + 4.2;
    wrappedInstr.forEach((it) => {
      doc.setFont('times', it.isEmph ? 'bolditalic' : 'normal');
      doc.setFontSize(instrFontSize);
      doc.setTextColor(it.isEmph ? 2 : 30, it.isEmph ? 6 : 41, it.isEmph ? 23 : 59);
      it.lines.forEach((l) => {
        doc.text(l, M_X + 4, iy);
        iy += instrLineH;
      });
      iy += 0.8;
    });

    y += boxH + 3.5;
  }

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.55);
  doc.line(M_X, y, M_X + CONTENT_W, y);
  y += 6;

  /* ==========================================================================
   * 2. SECTIONS, QUESTIONS & SUB-QUESTIONS
   * ========================================================================== */
  const prepareExtras = (obj, availW) => {
    const extras = [];
    let height = 0;

    if (obj.code) {
      const cm = measureCodeBlock(obj.code, availW);
      extras.push({ kind: 'code', content: obj.code, height: cm.height });
      height += cm.height + 2.2;
    }
    if (obj.table && (obj.table.headers?.length || obj.table.rows?.length)) {
      const tm = prepareTable(obj.table.headers || [], obj.table.rows || [], availW, false);
      extras.push({ kind: 'table', tbl: tm, height: tm.totalH });
      height += tm.totalH + 2.6;
    }
    if (obj.kmap && obj.kmap.grid?.length) {
      const kmHeaders = [obj.kmap.cornerLabel || '', ...(obj.kmap.colHeaders || [])];
      const kmRows = (obj.kmap.grid || []).map((row, ri) => [
        obj.kmap.rowHeaders?.[ri] ?? '',
        ...(Array.isArray(row) ? row : []),
      ]);
      const km = prepareTable(kmHeaders, kmRows, availW, true);
      const titleH = obj.kmap.title ? 4.8 : 0;
      extras.push({ kind: 'kmap', title: obj.kmap.title || '', tbl: km, height: km.totalH + titleH });
      height += km.totalH + titleH + 2.6;
    }
    const diagImg = diagImgMap[`${paper.id}:${obj.id}`];
    if (diagImg) {
      const maxDiagW = Math.min(availW - 6, 130);
      const maxDiagH = 58;
      const ratio = Math.min(maxDiagW / diagImg.width, maxDiagH / diagImg.height);
      const dw = diagImg.width * ratio;
      const dh = diagImg.height * ratio;
      extras.push({ kind: 'diagram', img: diagImg, w: dw, h: dh, height: dh + 4 });
      height += dh + 6.5;
    }
    return { extras, height };
  };

  const drawExtras = (extras, x, startY, availW) => {
    let cy = startY;
    extras.forEach((ex) => {
      if (ex.kind === 'code') {
        drawCodeBlock(ex.content, x, cy, availW);
        cy += ex.height + 2.2;
      } else if (ex.kind === 'table') {
        drawPreparedTable(ex.tbl, x, cy);
        cy += ex.height + 2.6;
      } else if (ex.kind === 'kmap') {
        if (ex.title) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.5);
          doc.setTextColor(15, 23, 42);
          doc.text(simplifyInlineLatex(cleanPdfText(ex.title)), x, cy + 3.4);
          cy += 4.8;
        }
        drawPreparedTable(ex.tbl, x, cy);
        cy += ex.tbl.totalH + 2.6;
      } else if (ex.kind === 'diagram') {
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.22);
        doc.roundedRect(x, cy, availW, ex.h + 4, 1.5, 1.5, 'S');
        doc.addImage(ex.img.dataUrl, 'PNG', x + (availW - ex.w) / 2, cy + 2, ex.w, ex.h);
        cy += ex.h + 6.5;
      }
    });
    return cy - startY;
  };

  const drawMarksBadge = (marksVal, rightX, topY) => {
    if (marksVal === null || marksVal === undefined) return;
    const txt = `[${marksVal}]`;
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.8);
    const bw = doc.getTextWidth(txt) + 4.4;
    const bx = rightX - bw;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.24);
    doc.roundedRect(bx, topY, bw, 5.4, 1.2, 1.2, 'FD');
    doc.setTextColor(15, 23, 42);
    doc.text(txt, bx + bw / 2, topY + 2.8, { align: 'center', baseline: 'middle' });
  };

  (paper.sections || []).forEach((sec) => {
    // Keep section banner together with at least the start of its first question
    ensureSpace(34);

    const bannerTop = y;
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.5);
    doc.line(M_X, bannerTop, M_X + CONTENT_W, bannerTop);
    y += 4.2;

    if (sec.partLabel) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(30, 58, 138);
      doc.text(cleanPdfText(sec.partLabel).toUpperCase(), PAGE_W / 2, y, { align: 'center' });
      y += 4.0;
    }

    doc.setFont('times', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(2, 6, 23);
    const secHead = cleanPdfText(`${sec.title || ''} ${sec.marksLabel || ''}`.trim()).toUpperCase();
    doc.text(secHead, PAGE_W / 2, y, { align: 'center' });
    y += 4.2;

    if (sec.subtitle) {
      doc.setFont('times', 'italic');
      doc.setFontSize(9.2);
      doc.setTextColor(51, 65, 85);
      const subLines = doc.splitTextToSize(cleanPdfText(sec.subtitle), CONTENT_W - 10);
      subLines.forEach((sl) => {
        doc.text(sl, PAGE_W / 2, y, { align: 'center' });
        y += 3.9;
      });
    }

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.5);
    doc.line(M_X, y - 1.2, M_X + CONTENT_W, y - 1.2);
    y += 3.2;

    if (sec.note) {
      const noteM = measureRichBlocks(sec.note, CONTENT_W - 8, 8.6, 'times');
      ensureSpace(noteM.totalHeight + 6);
      doc.setFillColor(255, 251, 235);
      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.24);
      doc.roundedRect(M_X, y, CONTENT_W, noteM.totalHeight + 3.6, 1.5, 1.5, 'FD');
      drawPreparedBlocks(noteM.prepared, M_X + 4, y + 1.8, CONTENT_W - 8, 8.6, 'times', [69, 26, 3]);
      y += noteM.totalHeight + 6.4;
    }

    // Render each Question
    (sec.questions || []).forEach((q) => {
      const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
      const innerPad = 4.2;
      const innerW = CONTENT_W - innerPad * 2;
      const headTextW = innerW - 18;

      const instrLines = q.instruction
        ? (() => {
            doc.setFont('helvetica', 'italic');
            doc.setFontSize(8.4);
            return doc.splitTextToSize(simplifyInlineLatex(cleanPdfText(q.instruction)), headTextW);
          })()
        : [];
      const headerH = 5.4 + (instrLines.length ? instrLines.length * 3.7 + 1.0 : 0) + 2.2;

      const promptM = q.prompt ? measureRichBlocks(q.prompt, innerW, 9.5, 'helvetica') : null;
      const qExtras = prepareExtras(q, innerW);

      if (!hasSub) {
        // SINGLE-BLOCK QUESTION CARD (e.g., Section B Programming Questions)
        // Never slices across pages if it fits on a single page!
        const cardH =
          innerPad * 2 +
          headerH +
          (promptM ? promptM.totalHeight + 1.5 : 0) +
          qExtras.height;

        if (cardH <= MAX_Y - M_TOP) {
          ensureSpace(cardH + 2);
        } else {
          ensureSpace(32);
        }

        const cardTop = y;
        let cy = cardTop + innerPad;

        // Draw card border first if it fits cleanly on current page
        if (cardTop + cardH <= MAX_Y + 1) {
          doc.setFillColor(255, 255, 255);
          doc.setDrawColor(203, 213, 225);
          doc.setLineWidth(0.28);
          doc.roundedRect(M_X, cardTop, CONTENT_W, cardH, 2.0, 2.0, 'FD');
        }

        // Question Header
        doc.setFont('times', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(2, 6, 23);
        doc.text(cleanPdfText(q.heading || ''), M_X + innerPad, cy + 3.8);
        drawMarksBadge(q.marks, M_X + CONTENT_W - innerPad, cy - 0.3);

        let hCur = cy + 5.6;
        if (instrLines.length) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8.4);
          doc.setTextColor(71, 85, 105);
          instrLines.forEach((l) => {
            doc.text(l, M_X + innerPad, hCur + 2.4);
            hCur += 3.7;
          });
          hCur += 1.0;
        }
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.24);
        doc.line(M_X + innerPad, hCur + 0.8, M_X + CONTENT_W - innerPad, hCur + 0.8);
        cy = hCur + 3.0;

        if (promptM) {
          // If card is taller than a full page, draw blocks page-aware
          if (cardTop + cardH > MAX_Y + 1) {
            y = cy;
            promptM.prepared.forEach((b) => {
              ensureSpace(b.height + 2);
              y += drawPreparedBlocks([b], M_X + innerPad, y, innerW, 9.5, 'helvetica');
            });
            cy = y + 1.5;
          } else {
            drawPreparedBlocks(promptM.prepared, M_X + innerPad, cy, innerW, 9.5, 'helvetica');
            cy += promptM.totalHeight + 1.5;
          }
        }

        if (qExtras.extras.length) {
          if (cardTop + cardH > MAX_Y + 1) {
            y = cy;
            qExtras.extras.forEach((ex) => {
              ensureSpace(ex.height + 4);
              y += drawExtras([ex], M_X + innerPad, y, innerW);
            });
            cy = y;
          } else {
            drawExtras(qExtras.extras, M_X + innerPad, cy, innerW);
            cy += qExtras.height;
          }
        }

        y = Math.max(cardTop + cardH, cy + innerPad) + 3.8;
      } else {
        // MULTI-PART QUESTION (e.g., Question 1 MCQs, Question 2 Short Answers)
        // Draws Question Header cleanly and flows each sub-question cleanly across pages with ZERO slicing
        const introH = headerH + (promptM ? promptM.totalHeight + 2 : 0) + qExtras.height + 16;
        ensureSpace(Math.min(introH, 48));

        // Subtle left-accent header bar for multi-part question
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.26);
        doc.roundedRect(M_X, y, CONTENT_W, headerH + 2.4, 1.6, 1.6, 'FD');

        doc.setFont('times', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(2, 6, 23);
        doc.text(cleanPdfText(q.heading || ''), M_X + innerPad, y + 5.2);
        drawMarksBadge(q.marks, M_X + CONTENT_W - innerPad, y + 1.2);

        if (instrLines.length) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8.4);
          doc.setTextColor(71, 85, 105);
          let iy = y + 9.2;
          instrLines.forEach((l) => {
            doc.text(l, M_X + innerPad, iy);
            iy += 3.7;
          });
        }

        y += headerH + 4.8;

        if (promptM) {
          ensureSpace(promptM.totalHeight + 3);
          drawPreparedBlocks(promptM.prepared, M_X + 2, y, CONTENT_W - 4, 9.5, 'helvetica');
          y += promptM.totalHeight + 2;
        }
        if (qExtras.extras.length) {
          ensureSpace(qExtras.height + 3);
          drawExtras(qExtras.extras, M_X + 2, y, CONTENT_W - 4);
          y += qExtras.height + 1.5;
        }

        // Render each sub-question atomically (never split mid-MCQ!)
        q.subQuestions.forEach((sq, sqIdx) => {
          const labelStr = cleanPdfText(sq.label || '');
          doc.setFont('times', 'bold');
          doc.setFontSize(9.6);
          const labelW = Math.max(9.5, doc.getTextWidth(labelStr) + 2.6);
          const marksSpace = sq.marks !== null && sq.marks !== undefined ? 10 : 0;
          const sqTextW = CONTENT_W - 4 - labelW - marksSpace;
          const sqBodyW = CONTENT_W - 4 - labelW;

          const sqPromptM = measureRichBlocks(sq.prompt || '', sqTextW, 9.3, 'helvetica');
          const sqExtras = prepareExtras(sq, sqBodyW);
          const sqOpts =
            Array.isArray(sq.options) && sq.options.length > 0
              ? prepareOptions(sq.options, sqBodyW)
              : null;

          const sqTotalH =
            sqPromptM.totalHeight +
            (sqExtras.height > 0 ? sqExtras.height + 1.2 : 0) +
            (sqOpts ? sqOpts.totalH + 1.6 : 0) +
            3.6;

          const didBreak = ensureSpace(Math.min(sqTotalH, MAX_Y - M_TOP - 4));

          if (sqIdx > 0 && !didBreak) {
            doc.setDrawColor(226, 232, 240);
            doc.setLineWidth(0.2);
            doc.line(M_X + 2, y - 1.2, M_X + CONTENT_W - 2, y - 1.2);
          }

          const rowTop = y + 0.6;
          doc.setFont('times', 'bold');
          doc.setFontSize(9.6);
          doc.setTextColor(2, 6, 23);
          doc.text(labelStr, M_X + 2, rowTop + 3.4);

          if (sq.marks !== null && sq.marks !== undefined) {
            doc.setFont('courier', 'bold');
            doc.setFontSize(8.5);
            doc.setTextColor(15, 23, 42);
            doc.text(`[${sq.marks}]`, M_X + CONTENT_W - 2, rowTop + 3.4, { align: 'right' });
          }

          let sqY = rowTop;
          drawPreparedBlocks(sqPromptM.prepared, M_X + 2 + labelW, sqY, sqTextW, 9.3, 'helvetica');
          sqY += sqPromptM.totalHeight;

          if (sqExtras.extras.length) {
            sqY += 1.0;
            drawExtras(sqExtras.extras, M_X + 2 + labelW, sqY, sqBodyW);
            sqY += sqExtras.height;
          }

          if (sqOpts) {
            sqY += 1.4;
            drawPreparedOptions(sqOpts, M_X + 2 + labelW, sqY);
            sqY += sqOpts.totalH;
          }

          y = sqY + 3.2;
        });

        y += 3.0;
      }
    });
  });

  /* ==========================================================================
   * 3. BOTTOM CTA BOX (CLICKABLE PORTAL + APP LINKS) & END-OF-PAPER FOOTER
   * ========================================================================== */
  const ctaH = 44;
  ensureSpace(ctaH + 14);

  const ctaTop = y + 2;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(29, 78, 216);
  doc.setLineWidth(0.55);
  doc.roundedRect(M_X, ctaTop, CONTENT_W, ctaH, 2.5, 2.5, 'FD');

  if (logoPng) {
    doc.addImage(logoPng, 'PNG', M_X + 4.5, ctaTop + 3.8, 8.5, 8.5);
  }
  const ctaBadge = 'FREE MODEL SOLUTIONS & JAVA PROGRAMS';
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  const cbW = doc.getTextWidth(ctaBadge) + 7;
  doc.setFillColor(29, 78, 216);
  doc.roundedRect(M_X + 15.2, ctaTop + 5.2, cbW, 5.4, 2.7, 2.7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.text(ctaBadge, M_X + 15.2 + cbW / 2, ctaTop + 8.0, { align: 'center', baseline: 'middle' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Want Complete Step-by-Step Solutions for This Paper?', M_X + 4.5, ctaTop + 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(30, 41, 59);
  const ctaDesc = doc.splitTextToSize(
    'Access full board-style answers, Java programs with Variable Description Tables (VDT), K-Map reductions, and chapter-wise MCQs on the Pi & Pixels Student Portal. Every paper and its complete solution are 100% free of cost.',
    CONTENT_W - 9
  );
  doc.text(ctaDesc, M_X + 4.5, ctaTop + 21.4);

  // Two side-by-side clickable cards
  const cardGap = 4;
  const cardW = (CONTENT_W - 9 - cardGap) / 2;
  const cardY = ctaTop + 29;
  const cardBoxH = 11.2;

  [
    {
      x: M_X + 4.5,
      label: 'VIEW SOLUTIONS ON WEBSITE (FREE)',
      linkText: PI_PIXELS_PORTAL_URL,
      url: PI_PIXELS_PORTAL_URL,
    },
    {
      x: M_X + 4.5 + cardW + cardGap,
      label: 'DOWNLOAD PI & PIXELS ANDROID APP',
      linkText: 'Get Pi & Pixels on Google Play ->',
      url: PI_PIXELS_APP_URL,
    },
  ].forEach((c) => {
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.24);
    doc.roundedRect(c.x, cardY, cardW, cardBoxH, 1.6, 1.6, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(30, 58, 138);
    doc.text(c.label, c.x + 2.8, cardY + 4.0);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(29, 78, 216);
    doc.text(c.linkText, c.x + 2.8, cardY + 8.6);
    const lw = doc.getTextWidth(c.linkText);
    doc.setDrawColor(29, 78, 216);
    doc.line(c.x + 2.8, cardY + 9.2, c.x + 2.8 + lw, cardY + 9.2);
    doc.link(c.x, cardY, cardW, cardBoxH, { url: c.url });
  });

  y = ctaTop + ctaH + 5;

  // End-of-Paper Footer
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.45);
  doc.line(M_X, y, M_X + CONTENT_W, y);
  doc.setFont('times', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(2, 6, 23);
  doc.text(
    `— End of Question Paper (${cleanPdfText(paper.paperCode || '')}) —`,
    PAGE_W / 2,
    y + 4.5,
    { align: 'center' }
  );
  doc.setFont('times', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'Shared freely by Pi & Pixels • Visit piandpixels.in/#/portal for Free Solutions • WhatsApp: 7449858122',
    PAGE_W / 2,
    y + 8.6,
    { align: 'center' }
  );

  // Add subtle page numbering footer to every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Pi & Pixels (piandpixels.in) • ${cleanPdfText(paper.paperCode || '')}`,
      M_X,
      PAGE_H - 6.5
    );
    doc.text(`Page ${p} of ${totalPages}`, PAGE_W - M_X, PAGE_H - 6.5, { align: 'right' });
  }

  const fileName = `${sanitizeFilename(
    `Pi-Pixels-${paper.paperCode || paper.id || 'Sample-Paper'}`
  )}.pdf`;
  const pdfBlob = doc.output('blob');
  const file = new File([pdfBlob], fileName, { type: 'application/pdf' });
  return { file, blob: pdfBlob, fileName };
};

/* ============================================================================
 * SHARE OPTIONS MODAL & NATIVE SHARE SHEET LAUNCHER
 * ============================================================================ */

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
        if (err?.name === 'AbortError') return true;
      }
    }

    showPdfShareOptionsModal({ paper, classLabel, file, blob, fileName, shareText });
    return true;
  } catch (err) {
    console.error('Vector PDF generation failed:', err);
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

/* ============================================================================
 * CLASSIC PRINT-MODE EXPORTER (HTML + LOCAL KATEX FOR BROWSER PRINT DIALOG)
 * ============================================================================ */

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
      // Skip cross-origin sheets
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
    stash(`<pre class="code-block"><code>${escapeHtml(code.replace(/\r?\n$/, ''))}</code></pre>`)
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
  html = html.replace(/(?:<br\/>)+(<pre class="code-block"|<div class="math-display")/g, '$1');
  html = html.replace(/(<\/pre>|<\/div>)(?:<br\/>)+/g, '$1');
  return html;
};

const renderTableHtml = (table) => {
  if (!table || typeof table !== 'object') return '';
  const headers = Array.isArray(table.headers) ? table.headers : [];
  const rows = Array.isArray(table.rows) ? table.rows : [];
  if (!headers.length && !rows.length) return '';
  return `<table class="q-table">${
    headers.length
      ? `<thead><tr>${headers.map((h) => `<th>${formatRichTextHtml(h)}</th>`).join('')}</tr></thead>`
      : ''
  }<tbody>${rows
    .map(
      (row) =>
        `<tr>${(Array.isArray(row) ? row : [row])
          .map((cell) => `<td>${formatRichTextHtml(cell)}</td>`)
          .join('')}</tr>`
    )
    .join('')}</tbody></table>`;
};

const renderKMapHtml = (kmap) => {
  if (!kmap || typeof kmap !== 'object' || !Array.isArray(kmap.grid) || !kmap.grid.length) return '';
  return `<div class="kmap-wrap">${
    kmap.title ? `<div class="kmap-title">${formatRichTextHtml(kmap.title)}</div>` : ''
  }<table class="q-table"><thead><tr><th>${escapeHtml(kmap.cornerLabel || '')}</th>${(
    kmap.colHeaders || []
  )
    .map((c) => `<th>${formatRichTextHtml(c)}</th>`)
    .join('')}</tr></thead><tbody>${kmap.grid
    .map(
      (row, ri) =>
        `<tr><th>${formatRichTextHtml(kmap.rowHeaders?.[ri] ?? '')}</th>${(Array.isArray(row)
          ? row
          : []
        )
          .map((cell) => `<td class="kmap-cell">${escapeHtml(cell)}</td>`)
          .join('')}</tr>`
    )
    .join('')}</tbody></table></div>`;
};

export const openBrandedQuestionPaperPdf = (paper, { classLabel = '' } = {}) => {
  if (!paper) return false;
  const popup = window.open('', '_blank', 'width=980,height=840');
  if (!popup) {
    alert('Pop-up blocked. Please allow pop-ups for piandpixels.in to open the Print View.');
    return false;
  }

  const isPyq = paper.paperKind === 'pyq';
  const badgeText = isPyq ? '100% Free Board PYQ' : '100% Free Sample Paper';
  const localKatexCss = collectLocalKatexCss();
  const diagramSvgMap = captureRenderedDiagrams(paper.id);
  const logoSrc = toAbsoluteUrl(PI_PIXELS_LOGO_PATH);

  const sectionsHtml = (paper.sections || [])
    .map(
      (sec) => `
      <section class="paper-section">
        <div class="section-banner">
          ${sec.partLabel ? `<div class="part-label">${escapeHtml(sec.partLabel)}</div>` : ''}
          <h2 class="section-title">${escapeHtml(sec.title)} <span>${escapeHtml(sec.marksLabel || '')}</span></h2>
          ${sec.subtitle ? `<p class="section-subtitle">${escapeHtml(sec.subtitle)}</p>` : ''}
        </div>
        ${sec.note ? `<div class="section-note">${formatRichTextHtml(sec.note)}</div>` : ''}
        ${(sec.questions || [])
          .map((q) => {
            const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
            const qDiag = diagramSvgMap[`${paper.id}:${q.id}`] || '';
            return `
            <div class="question-card ${hasSub ? 'multi-q' : 'single-q'}">
              <div class="q-header">
                <div>
                  <h3 class="q-title">${escapeHtml(q.heading)}</h3>
                  ${q.instruction ? `<p class="q-instruction">${formatRichTextHtml(q.instruction)}</p>` : ''}
                </div>
                ${q.marks != null ? `<span class="marks-box">[${escapeHtml(q.marks)}]</span>` : ''}
              </div>
              ${q.prompt ? `<div class="q-prompt">${formatRichTextHtml(q.prompt)}</div>` : ''}
              ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
              ${q.table ? renderTableHtml(q.table) : ''}
              ${q.kmap ? renderKMapHtml(q.kmap) : ''}
              ${qDiag ? `<div class="diagram-box">${qDiag}</div>` : ''}
              ${
                hasSub
                  ? q.subQuestions
                      .map((sq) => {
                        const sqDiag = diagramSvgMap[`${paper.id}:${sq.id}`] || '';
                        return `<div class="sub-item">
                          <div class="sub-row">
                            <div class="sub-body"><span class="sub-label">${escapeHtml(sq.label)}</span><div class="sub-prompt">${formatRichTextHtml(sq.prompt)}</div></div>
                            ${sq.marks != null ? `<span class="marks-badge">[${escapeHtml(sq.marks)}]</span>` : ''}
                          </div>
                          ${sq.code ? `<pre class="code-block"><code>${escapeHtml(sq.code)}</code></pre>` : ''}
                          ${sq.table ? renderTableHtml(sq.table) : ''}
                          ${sq.kmap ? renderKMapHtml(sq.kmap) : ''}
                          ${sqDiag ? `<div class="diagram-box">${sqDiag}</div>` : ''}
                          ${
                            sq.options?.length
                              ? `<div class="options-grid">${sq.options
                                  .map(
                                    (opt, oi) =>
                                      `<div class="option-item"><span class="opt-letter">(${String.fromCharCode(
                                        97 + oi
                                      )})</span><span>${formatRichTextHtml(opt)}</span></div>`
                                  )
                                  .join('')}</div>`
                              : ''
                          }
                        </div>`;
                      })
                      .join('')
                  : ''
              }
            </div>`;
          })
          .join('')}
      </section>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(paper.paperCode || paper.id)} — Pi &amp; Pixels</title>
  ${
    localKatexCss
      ? `<style>${localKatexCss}</style>`
      : `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />`
  }
  <style>
    @page { size: A4; margin: 14mm 14mm 16mm 14mm; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Segoe UI', system-ui, sans-serif; color: #0f172a; background: #f1f5f9; line-height: 1.5; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .no-print-bar { position: sticky; top: 0; z-index: 50; background: #0f172a; color: #fff; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .btn { border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .btn-primary { background: #2563eb; color: #fff; }
    .btn-secondary { background: #334155; color: #fff; margin-left: 6px; }
    .sheet { max-width: 820px; margin: 18px auto 36px; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; }
    .brand-bar { background: linear-gradient(135deg,#0f172a,#1e3a8a 65%,#1d4ed8); color: #fff; padding: 14px 22px; display: flex; justify-content: space-between; align-items: center; gap: 14px; }
    .brand-left { display: flex; align-items: center; gap: 12px; }
    .brand-logo { width: 44px; height: 44px; border-radius: 999px; overflow: hidden; border: 2px solid rgba(255,255,255,.85); flex-shrink: 0; }
    .brand-logo img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .free-pill { display: inline-block; background: #10b981; color: #fff; font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 3px 9px; border-radius: 999px; }
    .masthead { padding: 16px 24px; border-bottom: 2px solid #0f172a; }
    .masthead-meta { display: flex; justify-content: space-between; font-family: monospace; font-size: 11px; font-weight: 700; color: #334155; }
    .subject-title { text-align: center; font-family: Georgia, serif; font-size: 21px; font-weight: 900; text-transform: uppercase; margin: 6px 0; }
    .exam-specs { text-align: center; font-size: 12.5px; font-weight: 700; }
    .instructions-box { margin-top: 10px; padding: 10px 14px; border: 1px solid #94a3b8; border-radius: 8px; font-family: Georgia, serif; font-size: 11.5px; }
    .instructions-box p { margin: 2px 0; }
    .paper-body { padding: 16px 24px 24px; }
    .section-banner { text-align: center; border-y: 2px solid #0f172a; border-top: 2px solid #0f172a; border-bottom: 2px solid #0f172a; padding: 7px 10px; margin: 14px 0 12px; break-after: avoid; }
    .section-title { margin: 2px 0; font-family: Georgia, serif; font-size: 15px; font-weight: 900; text-transform: uppercase; }
    .section-subtitle { margin: 2px 0 0; font-size: 12px; font-style: italic; }
    .section-note { border: 1px solid #94a3b8; border-left: 3px solid #475569; border-radius: 6px; padding: 8px 12px; font-size: 11.5px; font-style: italic; margin-bottom: 12px; }
    .question-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 15px; margin-bottom: 14px; }
    .question-card.single-q { break-inside: avoid; }
    .q-header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #cbd5e1; padding-bottom: 7px; margin-bottom: 8px; break-after: avoid; }
    .q-title { margin: 0; font-family: Georgia, serif; font-size: 15px; font-weight: 900; }
    .q-instruction { margin: 3px 0 0; font-size: 11.5px; font-style: italic; color: #334155; }
    .marks-box { font-family: monospace; font-size: 12px; font-weight: 800; border: 1px solid #64748b; border-radius: 6px; padding: 2px 8px; }
    .sub-item { border-top: 1px solid #e2e8f0; margin-top: 9px; padding-top: 8px; break-inside: avoid; }
    .sub-item:first-child { border-top: none; margin-top: 0; padding-top: 0; }
    .sub-row { display: flex; justify-content: space-between; gap: 8px; }
    .sub-body { display: flex; gap: 7px; flex: 1; }
    .sub-label { font-family: Georgia, serif; font-weight: 700; }
    .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 12px; margin: 7px 0 0 22px; }
    .option-item { font-size: 12px; padding: 4px 8px; border: 1px solid #cbd5e1; border-radius: 6px; display: flex; gap: 6px; }
    .code-block { margin: 7px 0 7px 22px; padding: 8px 11px; border: 1px solid #cbd5e1; border-left: 3px solid #1e3a8a; border-radius: 6px; font-family: monospace; font-size: 11.5px; white-space: pre-wrap; break-inside: avoid; }
    .question-card > .code-block, .q-prompt .code-block { margin-left: 0; }
    .inline-code { font-family: monospace; background: #f1f5f9; padding: 1px 4px; border-radius: 4px; font-weight: 600; }
    .q-table { border-collapse: collapse; margin: 8px 0; font-size: 12px; break-inside: avoid; }
    .q-table th, .q-table td { border: 1px solid #64748b; padding: 5px 9px; text-align: left; }
    .kmap-cell { text-align: center !important; font-family: monospace; font-weight: 700; }
    .diagram-box { margin: 9px 0; text-align: center; break-inside: avoid; }
    .diagram-box svg { max-width: 100%; height: auto; }
    @media print { body { background: #fff; } .no-print-bar { display: none !important; } .sheet { max-width: 100%; margin: 0; border: none; border-radius: 0; overflow: visible; } .question-card.multi-q { border: none; padding: 4px 0; } }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <span><strong>Pi &amp; Pixels Print View (No Solutions)</strong></span>
    <div>
      <button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button>
      <button class="btn btn-secondary" onclick="window.close()">Close</button>
    </div>
  </div>
  <div class="sheet">
    <div class="brand-bar">
      <div class="brand-left">
        <span class="brand-logo"><img src="${escapeHtml(logoSrc)}" alt="Pi &amp; Pixels" /></span>
        <div>
          <div style="font-size:17px;font-weight:900;">Pi &amp; Pixels — Academy of Computer Science</div>
          <div style="font-size:11px;color:#bae6fd;">Guided by Subhasis Das • ICSE &amp; ISC Computer Science</div>
        </div>
      </div>
      <div style="text-align:right;font-size:11px;">
        <span class="free-pill">${badgeText}</span><br/>
        piandpixels.in • 7449858122
      </div>
    </div>
    <header class="masthead">
      <div class="masthead-meta">
        <span>${escapeHtml(paper.paperCode || '')}</span>
        <span>${escapeHtml(paper.examTitle || '')}${classLabel ? ` (${escapeHtml(classLabel)})` : ''}</span>
      </div>
      <h1 class="subject-title">${escapeHtml(paper.subject || '')}</h1>
      <div class="exam-specs">Maximum Marks: ${escapeHtml(paper.maxMarks || '')} &nbsp;&nbsp;|&nbsp;&nbsp; Time allowed: ${escapeHtml(paper.timeAllowed || '')}</div>
      <div class="instructions-box">${(paper.instructions || []).map((l) => `<p>${escapeHtml(l)}</p>`).join('')}</div>
    </header>
    <main class="paper-body">${sectionsHtml}</main>
  </div>
  <script>window.addEventListener('load', function(){ setTimeout(function(){ window.print(); }, 250); });</script>
</body>
</html>`;

  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  return true;
};