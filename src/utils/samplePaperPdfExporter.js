// Branded Pi & Pixels Vector PDF Generator & Native Sharer (Questions ONLY — No Solutions)
// Pure-vector jsPDF with full vector math (stacked fractions, radicals, logic/Boolean/Greek symbols,
// superscripts/subscripts), vector Binary Trees, rich tables, clickable links, and Print View.
import katex from 'katex';
import { computeBinaryTreeLayout } from './binaryTreeLayout';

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

const isDynamicBinaryTreeDiagram = (diagram) =>
  Boolean(
    diagram &&
      (diagram.type === 'binary-tree' ||
        diagram.tree ||
        Array.isArray(diagram.nodes) ||
        (diagram.root !== undefined && Array.isArray(diagram.edges)))
  );

// Builds a standalone SVG string for dynamic Binary Tree diagrams (used in Print View)
const buildBinaryTreeSvgHtml = (diagram) => {
  const layout = computeBinaryTreeLayout(diagram);
  if (!layout) return '';

  const {
    width,
    height,
    radius,
    maxDepth,
    topMargin,
    rowStep,
    nodes,
    edges,
    showLevels,
    highlightRoles,
    highlightSet,
  } = layout;

  const levelsSvg = showLevels
    ? Array.from({ length: maxDepth + 1 })
        .map((_, lvl) => {
          const ly = topMargin + lvl * rowStep;
          return `<line x1="64" y1="${ly}" x2="${width - 18}" y2="${ly}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4 4" />
            <text x="14" y="${ly + 4}" font-size="10.5" font-weight="700" fill="#64748b" font-family="monospace">L${lvl}</text>`;
        })
        .join('')
    : '';

  const edgesSvg = edges
    .map(
      (e) =>
        `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="#334155" stroke-width="2.1" stroke-linecap="round" />`
    )
    .join('');

  const nodesSvg = nodes
    .map((n) => {
      let fill = '#ffffff';
      let stroke = '#1e293b';
      let txt = '#0f172a';
      let strokeW = 2.2;

      if (highlightSet.has(n.val)) {
        fill = '#fef3c7';
        stroke = '#d97706';
        txt = '#92400e';
        strokeW = 2.6;
      } else if (highlightRoles) {
        if (n.role === 'root') {
          fill = '#1e3a8a';
          stroke = '#1e3a8a';
          txt = '#ffffff';
        } else if (n.role === 'internal') {
          fill = '#dbeafe';
          stroke = '#1d4ed8';
          txt = '#1e3a8a';
        } else {
          fill = '#d1fae5';
          stroke = '#059669';
          txt = '#065f46';
        }
      }

      const fontSize = n.val.length >= 4 ? 10 : n.val.length === 3 ? 11.5 : 13.5;
      return `<g>
        <circle cx="${n.x}" cy="${n.y}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
        <text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-size="${fontSize}" font-weight="800" fill="${txt}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">${escapeHtml(n.val)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" style="max-width:460px;width:100%;height:auto;display:block;margin:0 auto;">
    <rect x="4" y="4" width="${width - 8}" height="${height - 8}" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
    ${levelsSvg}
    ${edgesSvg}
    ${nodesSvg}
  </svg>`;
};

const FALLBACK_LOGO_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="50" cy="50" r="49" fill="#1e249c"/>
  <path d="M22 48 C25 38, 32 36, 40 36 L68 36 L68 44 L58 44 L55 64 C54 70, 57 73, 62 72 C65 71, 67 68, 69 65 L72 68 C68 77, 61 81, 53 79 C47 77, 45 71, 46 62 L49 44 L38 44 C36 58, 33 70, 26 78 C24 80, 20 80, 19 77 C18 74, 21 71, 24 66 C28 60, 30 52, 31 44 C28 44, 25 46, 24 49 Z" fill="#f5f5ef"/>
  <rect x="68" y="29" width="7" height="7" fill="#f5f5ef"/>
  <rect x="75" y="22" width="7" height="7" fill="#f5f5ef"/>
</svg>`;

let cachedCircularLogoPng = undefined;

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
    const vbMatch = svgStr.match(
      /viewBox=["']\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*["']/i
    );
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
 * WIN-ANSI TEXT SANITIZER & UNIFIED VECTOR MATH PARSER FOR PURE-VECTOR jsPDF
 * ============================================================================ */

const cleanPdfText = (input = '') =>
  String(input ?? '')
    .replace(/\u20B9\s*/g, 'Rs. ')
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
    .replace(/\u21D2/g, '=>')
    .replace(/\u21D4/g, '<=>')
    .replace(/\u2261/g, '===')
    .replace(/\u2227/g, '^')
    .replace(/\u2228/g, 'v')
    .replace(/\u2295/g, ' XOR ')
    .replace(/\u2299/g, ' XNOR ')
    .replace(/\u221A/g, 'sqrt')
    .replace(/\u221E/g, 'infinity')
    .replace(/\u2211|\u03A3/g, 'Sigma')
    .replace(/\u220F|\u03A0/g, 'Pi')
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

// Reads a balanced `{...}` group or single LaTeX token/character starting at `startIdx`
const readBraceGroup = (str, startIdx) => {
  let i = startIdx;
  while (i < str.length && str[i] === ' ') i++;
  if (i >= str.length) return { content: '', end: str.length };
  if (str[i] !== '{') {
    if (str[i] === '\\') {
      const m = str.slice(i).match(/^\\[a-zA-Z]+|^\\./);
      if (m) return { content: m[0], end: i + m[0].length };
    }
    return { content: str[i], end: i + 1 };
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

// Reads an optional `[...]` argument (used for `\sqrt[3]{x}`)
const readBracketGroup = (str, startIdx) => {
  let i = startIdx;
  while (i < str.length && str[i] === ' ') i++;
  if (i >= str.length || str[i] !== '[') return null;
  let depth = 0;
  let content = '';
  for (let j = i; j < str.length; j++) {
    const ch = str[j];
    if (ch === '[') {
      if (depth > 0) content += ch;
      depth++;
    } else if (ch === ']') {
      depth--;
      if (depth === 0) return { content, end: j + 1 };
      content += ch;
    } else {
      content += ch;
    }
  }
  return { content, end: str.length };
};

const UNICODE_MATH_MAP = {
  '\u03A3': 'Sigma',
  '\u2211': 'Sigma',
  '\u03A0': 'Pi',
  '\u220F': 'Pi',
  '\u03C0': 'pi',
  '\u2227': 'and',
  '\u2228': 'or',
  '\u21D2': 'implies',
  '\u21D4': 'iff',
  '\u2192': 'to',
  '\u2295': 'xor',
  '\u2299': 'xnor',
  '\u2261': 'equiv',
  '\u2264': 'le',
  '\u2265': 'ge',
  '\u2260': 'ne',
  '\u221E': 'infty',
  '\u221A': 'sqrtChar',
};

const UNICODE_MATH_REGEX =
  /([\u03A3\u2211\u03A0\u220F\u03C0\u2227\u2228\u21D2\u21D4\u2192\u2295\u2299\u2261\u2264\u2265\u2260\u221E\u221A])/g;

// Parses LaTeX into pure-vector drawable atoms (fractions, radicals, overlines,
// superscripts/subscripts, upright bars/digits/operators, italic variables, vector symbols)
const parseMathAtoms = (latex = '', forceUpright = false) => {
  const atoms = [];
  const s = String(latex || '')
    .replace(/\\left|\\right/g, '')
    .replace(/\\displaystyle|\\textstyle/g, '')
    .trim();

  let i = 0;

  const pushText = (val, upright) => {
    const cleaned = cleanPdfText(val);
    if (!cleaned) return;
    const prev = atoms[atoms.length - 1];
    if (prev && prev.kind === 'text' && prev.upright === upright) {
      prev.value += cleaned;
    } else {
      atoms.push({ kind: 'text', value: cleaned, upright });
    }
  };

  while (i < s.length) {
    const ch = s[i];

    // Escaped punctuation & spacing commands
    if (ch === '\\' && i + 1 < s.length && !/[a-zA-Z]/.test(s[i + 1])) {
      const next = s[i + 1];
      if (next === ',' || next === ';' || next === ':' || next === ' ') {
        pushText(' ', true);
      } else if (next === '!') {
        // thin negative space — skip
      } else if (next === '\\') {
        pushText(' ', true);
      } else if (next === '|') {
        atoms.push({ kind: 'bar' });
      } else {
        pushText(next, true);
      }
      i += 2;
      continue;
    }

    // \frac{a}{b} or \dfrac{a}{b} or \tfrac{a}{b}
    if (s.startsWith('\\dfrac', i) || s.startsWith('\\tfrac', i) || s.startsWith('\\frac', i)) {
      const cmdLen = s.startsWith('\\frac', i) ? 5 : 6;
      const g1 = readBraceGroup(s, i + cmdLen);
      const g2 = readBraceGroup(s, g1.end);
      atoms.push({
        kind: 'frac',
        numAtoms: parseMathAtoms(g1.content, forceUpright),
        denAtoms: parseMathAtoms(g2.content, forceUpright),
      });
      i = g2.end;
      continue;
    }

    // \sqrt{...} or \sqrt[n]{...}
    if (s.startsWith('\\sqrt', i) && !/[a-zA-Z]/.test(s[i + 5] || '')) {
      let idxPos = i + 5;
      const br = readBracketGroup(s, idxPos);
      let indexAtoms = null;
      if (br) {
        indexAtoms = parseMathAtoms(br.content, forceUpright);
        idxPos = br.end;
      }
      const g = readBraceGroup(s, idxPos);
      atoms.push({
        kind: 'sqrt',
        indexAtoms,
        inner: parseMathAtoms(g.content, forceUpright),
      });
      i = g.end;
      continue;
    }

    // \overline{...} or \bar{...}
    if (
      (s.startsWith('\\overline', i) && !/[a-zA-Z]/.test(s[i + 9] || '')) ||
      (s.startsWith('\\bar', i) && !/[a-zA-Z]/.test(s[i + 4] || ''))
    ) {
      const cmdLen = s.startsWith('\\overline', i) ? 9 : 4;
      const g = readBraceGroup(s, i + cmdLen);
      atoms.push({
        kind: 'overline',
        inner: parseMathAtoms(g.content, forceUpright),
      });
      i = g.end;
      continue;
    }

    // \text{...}, \mathrm{...}, \mathbf{...}, \operatorname{...}
    const textCmdMatch = s.slice(i).match(/^\\(text|mathrm|mathbf|operatorname)\b/);
    if (textCmdMatch) {
      const g = readBraceGroup(s, i + textCmdMatch[0].length);
      atoms.push(...parseMathAtoms(g.content, true));
      i = g.end;
      continue;
    }

    // Named LaTeX symbol commands
    const cmdMatch = s.slice(i).match(/^\\([a-zA-Z]+)/);
    if (cmdMatch) {
      const cmd = cmdMatch[1];
      i += cmdMatch[0].length;

      const vectorCmds = {
        Sigma: 'Sigma',
        sum: 'Sigma',
        Pi: 'Pi',
        prod: 'Pi',
        pi: 'pi',
        wedge: 'and',
        land: 'and',
        vee: 'or',
        lor: 'or',
        Rightarrow: 'implies',
        implies: 'implies',
        Leftrightarrow: 'iff',
        iff: 'iff',
        to: 'to',
        rightarrow: 'to',
        oplus: 'xor',
        odot: 'xnor',
        sim: 'sim',
        equiv: 'equiv',
        le: 'le',
        leq: 'le',
        ge: 'ge',
        geq: 'ge',
        ne: 'ne',
        neq: 'ne',
        infty: 'infty',
        cdot: 'cdot',
      };

      if (vectorCmds[cmd]) {
        atoms.push({ kind: 'sym', name: vectorCmds[cmd] });
      } else if (cmd === 'times') {
        pushText(' × ', true);
      } else if (cmd === 'div') {
        pushText(' ÷ ', true);
      } else if (cmd === 'pm') {
        pushText(' ± ', true);
      } else if (cmd === 'neg' || cmd === 'lnot') {
        pushText('¬', true);
      } else if (cmd === 'circ') {
        pushText('°', true);
      } else if (cmd === 'cdots' || cmd === 'ldots' || cmd === 'dots') {
        pushText('...', true);
      } else if (cmd === 'quad' || cmd === 'qquad') {
        pushText('  ', true);
      } else if (cmd === 'vert' || cmd === 'mid') {
        atoms.push({ kind: 'bar' });
      } else {
        pushText(cmd, true);
      }
      continue;
    }

    // Superscripts ^ and Subscripts _ (handles stacked x_1^2 and 180^\circ cleanly)
    if (ch === '^' || ch === '_') {
      let sup = null;
      let sub = null;
      while (i < s.length && (s[i] === '^' || s[i] === '_')) {
        const isSup = s[i] === '^';
        const g = readBraceGroup(s, i + 1);
        const trimmed = g.content.trim();
        if (isSup && (trimmed === '\\circ' || trimmed === '°')) {
          pushText('°', true);
        } else if (isSup) {
          sup = parseMathAtoms(g.content, forceUpright);
        } else {
          sub = parseMathAtoms(g.content, forceUpright);
        }
        i = g.end;
      }
      if (sup && sub) {
        atoms.push({ kind: 'subsup', sup, sub });
      } else if (sup) {
        atoms.push({ kind: 'sup', inner: sup });
      } else if (sub) {
        atoms.push({ kind: 'sub', inner: sub });
      }
      continue;
    }

    if (ch === '{' || ch === '}') {
      i++;
      continue;
    }

    // Vertical absolute-value bar (drawn upright so italic never slants it like `/`)
    if (ch === '|') {
      atoms.push({ kind: 'bar' });
      i++;
      continue;
    }

    // Raw Unicode math symbol inside $...$
    if (UNICODE_MATH_MAP[ch]) {
      atoms.push({ kind: 'sym', name: UNICODE_MATH_MAP[ch] });
      i++;
      continue;
    }

    // Plain character: letters italicized (unless forceUpright), digits/operators/punctuation upright
    const isLetter = /[a-zA-Z]/.test(ch);
    pushText(ch, forceUpright || !isLetter);
    i++;
  }

  return atoms;
};

// Parses rich text (fenced code blocks, display math $$...$$, inline math $...$,
// bold **...**, inline `code`, and raw Unicode math glyphs)
const parseRichBlocks = (raw = '', defaultStyle = 'normal') => {
  const blocks = [];
  const text = String(raw ?? '');

  const pushPlainWithUnicodeMath = (segments, str, style) => {
    if (!str) return;
    const parts = str.split(UNICODE_MATH_REGEX);
    parts.forEach((p) => {
      if (!p) return;
      if (p.length === 1 && UNICODE_MATH_MAP[p]) {
        segments.push({
          style: 'math',
          atoms: [{ kind: 'sym', name: UNICODE_MATH_MAP[p] }],
        });
      } else {
        const cleaned = cleanPdfText(p);
        if (cleaned) segments.push({ text: cleaned, style });
      }
    });
  };

  const parseInlineParagraph = (lineStr) => {
    const segments = [];
    const regex = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+?\*|\$[^$\n]+?\$)/g;
    let last = 0;
    let match;

    while ((match = regex.exec(lineStr)) !== null) {
      const tok = match[0];
      const prevChar = match.index > 0 ? lineStr[match.index - 1] : '';
      const nextChar = lineStr[regex.lastIndex] || '';

      if (tok.startsWith('$')) {
        const inner = tok.slice(1, -1);
        if (inner.startsWith(' ') || inner.endsWith(' ')) {
          regex.lastIndex = match.index + 1;
          continue;
        }
      } else if (tok.startsWith('*') && !tok.startsWith('**')) {
        const inner = tok.slice(1, -1);
        const validBefore = !prevChar || /[\s([\u2014-]/.test(prevChar);
        const validAfter = !nextChar || /[\s.,;:!?)\]]/.test(nextChar);
        if (!validBefore || !validAfter || inner.startsWith(' ') || inner.endsWith(' ') || inner.startsWith('.')) {
          regex.lastIndex = match.index + 1;
          continue;
        }
      }

      if (match.index > last) {
        pushPlainWithUnicodeMath(segments, lineStr.slice(last, match.index), defaultStyle);
      }
      if (tok.startsWith('`')) {
        segments.push({ text: cleanPdfText(tok.slice(1, -1)), style: 'code' });
      } else if (tok.startsWith('**')) {
        pushPlainWithUnicodeMath(segments, tok.slice(2, -2), 'bold');
      } else if (tok.startsWith('*')) {
        pushPlainWithUnicodeMath(segments, tok.slice(1, -1), 'italic');
      } else if (tok.startsWith('$')) {
        const atoms = parseMathAtoms(tok.slice(1, -1));
        if (atoms.length) segments.push({ style: 'math', atoms });
      }
      last = regex.lastIndex;
    }

    if (last < lineStr.length) {
      pushPlainWithUnicodeMath(segments, lineStr.slice(last), defaultStyle);
    }

    return segments;
  };

  const codeParts = text.split(/(```[a-zA-Z0-9_-]*\r?\n?[\s\S]*?```)/g);
  codeParts.forEach((part) => {
    if (!part) return;
    const fence = part.match(/^```[a-zA-Z0-9_-]*\r?\n?([\s\S]*?)```$/);
    if (fence) {
      blocks.push({ type: 'code', content: fence[1].replace(/\r?\n$/, '') });
      return;
    }

    const dispParts = part.split(/(\$\$[\s\S]+?\$\$)/g);
    dispParts.forEach((dp) => {
      if (!dp) return;
      if (dp.startsWith('$$') && dp.endsWith('$$')) {
        blocks.push({
          type: 'formula',
          atoms: parseMathAtoms(dp.slice(2, -2).trim()),
          centered: true,
        });
        return;
      }

      const lines = dp.split(/\r?\n/);
      lines.forEach((ln) => {
        if (!ln.trim()) {
          if (blocks.length > 0 && blocks[blocks.length - 1].type !== 'spacer') {
            blocks.push({ type: 'spacer' });
          }
          return;
        }
        const segs = parseInlineParagraph(ln);
        if (segs.length) blocks.push({ type: 'paragraph', segments: segs });
      });
    });
  });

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

  const applySegFont = (style, baseSize = 9.5, baseFont = 'helvetica') => {
    if (style === 'code') {
      doc.setFont('courier', 'normal');
      doc.setFontSize(Math.max(7.6, baseSize - 0.6));
    } else if (style === 'bold') {
      doc.setFont(baseFont, 'bold');
      doc.setFontSize(baseSize);
    } else if (style === 'italic') {
      doc.setFont(baseFont, 'italic');
      doc.setFontSize(baseSize);
    } else {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(baseSize);
    }
  };

  /* ==========================================================================
   * VECTOR MATH SYMBOL & ATOM MEASURER / DRAWER
   * ========================================================================== */

  const measureVectorSym = (name, em) => {
    const widths = {
      Sigma: 0.72 * em,
      Pi: 0.76 * em,
      pi: 0.68 * em,
      and: 0.80 * em,
      or: 0.80 * em,
      implies: 1.15 * em,
      iff: 1.25 * em,
      to: 1.05 * em,
      xor: 0.92 * em,
      xnor: 0.92 * em,
      sim: 0.72 * em,
      equiv: 0.86 * em,
      le: 0.86 * em,
      ge: 0.86 * em,
      ne: 0.86 * em,
      infty: 1.05 * em,
      cdot: 0.44 * em,
      sqrtChar: 0.82 * em,
    };
    return {
      width: widths[name] ?? 0.7 * em,
      ascent: 0.76 * em,
      descent: 0.20 * em,
    };
  };

  const drawVectorSym = (name, x, baselineY, em, color = [15, 23, 42]) => {
    const { width: totalW } = measureVectorSym(name, em);
    const pad = totalW * 0.14;
    const gx = x + pad;
    const gw = totalW - pad * 2;
    const topY = baselineY - 0.68 * em;
    const midY = baselineY - 0.30 * em;
    const botY = baselineY - 0.02 * em;

    doc.setDrawColor(color[0], color[1], color[2]);
    doc.setFillColor(color[0], color[1], color[2]);
    doc.setLineWidth(Math.max(0.20, em * 0.072));

    switch (name) {
      case 'Sigma':
        doc.line(gx + gw, topY, gx, topY);
        doc.line(gx, topY, gx + gw * 0.52, midY);
        doc.line(gx + gw * 0.52, midY, gx, botY);
        doc.line(gx, botY, gx + gw, botY);
        doc.line(gx + gw, topY, gx + gw, topY + 0.11 * em);
        doc.line(gx + gw, botY, gx + gw, botY - 0.11 * em);
        break;
      case 'Pi':
        doc.line(gx, topY, gx + gw, topY);
        doc.line(gx + gw * 0.20, topY, gx + gw * 0.20, botY);
        doc.line(gx + gw * 0.80, topY, gx + gw * 0.80, botY);
        break;
      case 'pi': {
        const xTop = baselineY - 0.48 * em;
        doc.line(gx, xTop, gx + gw, xTop);
        doc.line(gx + gw * 0.28, xTop, gx + gw * 0.22, botY);
        doc.line(gx + gw * 0.72, xTop, gx + gw * 0.72, botY);
        doc.line(gx + gw * 0.72, botY, gx + gw * 0.90, botY - 0.05 * em);
        break;
      }
      case 'and':
        doc.line(gx, botY, gx + gw * 0.5, topY + 0.14 * em);
        doc.line(gx + gw * 0.5, topY + 0.14 * em, gx + gw, botY);
        break;
      case 'or':
        doc.line(gx, topY + 0.14 * em, gx + gw * 0.5, botY);
        doc.line(gx + gw * 0.5, botY, gx + gw, topY + 0.14 * em);
        break;
      case 'implies': {
        const off = 0.09 * em;
        doc.line(gx, midY - off, gx + gw * 0.76, midY - off);
        doc.line(gx, midY + off, gx + gw * 0.76, midY + off);
        doc.line(gx + gw * 0.62, midY - 0.24 * em, gx + gw, midY);
        doc.line(gx + gw * 0.62, midY + 0.24 * em, gx + gw, midY);
        break;
      }
      case 'iff': {
        const off = 0.09 * em;
        doc.line(gx + gw * 0.22, midY - off, gx + gw * 0.78, midY - off);
        doc.line(gx + gw * 0.22, midY + off, gx + gw * 0.78, midY + off);
        doc.line(gx + gw * 0.34, midY - 0.23 * em, gx, midY);
        doc.line(gx + gw * 0.34, midY + 0.23 * em, gx, midY);
        doc.line(gx + gw * 0.66, midY - 0.23 * em, gx + gw, midY);
        doc.line(gx + gw * 0.66, midY + 0.23 * em, gx + gw, midY);
        break;
      }
      case 'to':
        doc.line(gx, midY, gx + gw, midY);
        doc.line(gx + gw * 0.68, midY - 0.18 * em, gx + gw, midY);
        doc.line(gx + gw * 0.68, midY + 0.18 * em, gx + gw, midY);
        break;
      case 'xor': {
        const r = Math.min(gw * 0.46, 0.28 * em);
        const cx = x + totalW / 2;
        doc.circle(cx, midY, r, 'S');
        doc.line(cx - r, midY, cx + r, midY);
        doc.line(cx, midY - r, cx, midY + r);
        break;
      }
      case 'xnor': {
        const r = Math.min(gw * 0.46, 0.28 * em);
        const cx = x + totalW / 2;
        doc.circle(cx, midY, r, 'S');
        doc.circle(cx, midY, Math.max(0.24, r * 0.24), 'F');
        break;
      }
      case 'sim': {
        const amp = 0.10 * em;
        doc.line(gx, midY + amp * 0.5, gx + gw * 0.25, midY - amp);
        doc.line(gx + gw * 0.25, midY - amp, gx + gw * 0.50, midY);
        doc.line(gx + gw * 0.50, midY, gx + gw * 0.75, midY + amp);
        doc.line(gx + gw * 0.75, midY + amp, gx + gw, midY - amp * 0.5);
        break;
      }
      case 'equiv': {
        const off = 0.15 * em;
        doc.line(gx, midY - off, gx + gw, midY - off);
        doc.line(gx, midY, gx + gw, midY);
        doc.line(gx, midY + off, gx + gw, midY + off);
        break;
      }
      case 'le':
        doc.line(gx + gw, topY + 0.10 * em, gx, midY - 0.04 * em);
        doc.line(gx, midY - 0.04 * em, gx + gw, midY + 0.14 * em);
        doc.line(gx, botY, gx + gw, botY);
        break;
      case 'ge':
        doc.line(gx, topY + 0.10 * em, gx + gw, midY - 0.04 * em);
        doc.line(gx + gw, midY - 0.04 * em, gx, midY + 0.14 * em);
        doc.line(gx, botY, gx + gw, botY);
        break;
      case 'ne': {
        const off = 0.11 * em;
        doc.line(gx, midY - off, gx + gw, midY - off);
        doc.line(gx, midY + off, gx + gw, midY + off);
        doc.line(gx + gw * 0.22, botY, gx + gw * 0.78, topY + 0.06 * em);
        break;
      }
      case 'infty': {
        const r = Math.min(gw * 0.24, 0.20 * em);
        doc.circle(x + totalW / 2 - r, midY, r, 'S');
        doc.circle(x + totalW / 2 + r, midY, r, 'S');
        break;
      }
      case 'cdot':
        doc.circle(x + totalW / 2, midY, Math.max(0.24, 0.068 * em), 'F');
        break;
      case 'sqrtChar':
        doc.line(gx, midY + 0.02 * em, gx + gw * 0.18, midY - 0.06 * em);
        doc.line(gx + gw * 0.18, midY - 0.06 * em, gx + gw * 0.45, botY + 0.06 * em);
        doc.line(gx + gw * 0.45, botY + 0.06 * em, gx + gw, topY - 0.04 * em);
        break;
      default:
        break;
    }

    return totalW;
  };

  const measureMathAtoms = (atoms, fontSize = 10) => {
    const em = fontSize * 0.3528;
    let totalW = 0;
    let maxAsc = 0.72 * em;
    let maxDesc = 0.22 * em;
    let hasFrac = false;

    atoms.forEach((a) => {
      if (a.kind === 'text') {
        doc.setFont('times', a.upright ? 'normal' : 'italic');
        doc.setFontSize(fontSize);
        totalW += doc.getTextWidth(a.value);
      } else if (a.kind === 'bar') {
        totalW += 0.36 * em;
        maxAsc = Math.max(maxAsc, 0.80 * em);
        maxDesc = Math.max(maxDesc, 0.22 * em);
      } else if (a.kind === 'sym') {
        const m = measureVectorSym(a.name, em);
        totalW += m.width;
        maxAsc = Math.max(maxAsc, m.ascent);
        maxDesc = Math.max(maxDesc, m.descent);
      } else if (a.kind === 'sup') {
        const subFont = Math.max(5.8, fontSize * 0.68);
        const m = measureMathAtoms(a.inner, subFont);
        totalW += m.width + 0.25;
        maxAsc = Math.max(maxAsc, 0.38 * em + m.ascent);
        maxDesc = Math.max(maxDesc, Math.max(0, m.descent - 0.38 * em));
      } else if (a.kind === 'sub') {
        const subFont = Math.max(5.8, fontSize * 0.68);
        const m = measureMathAtoms(a.inner, subFont);
        totalW += m.width + 0.25;
        maxAsc = Math.max(maxAsc, Math.max(0.2 * em, m.ascent - 0.22 * em));
        maxDesc = Math.max(maxDesc, 0.22 * em + m.descent);
      } else if (a.kind === 'subsup') {
        const subFont = Math.max(5.8, fontSize * 0.68);
        const mSup = measureMathAtoms(a.sup, subFont);
        const mSub = measureMathAtoms(a.sub, subFont);
        totalW += Math.max(mSup.width, mSub.width) + 0.30;
        maxAsc = Math.max(maxAsc, 0.38 * em + mSup.ascent);
        maxDesc = Math.max(maxDesc, 0.22 * em + mSub.descent);
      } else if (a.kind === 'overline') {
        const m = measureMathAtoms(a.inner, fontSize);
        totalW += m.width + 0.50;
        maxAsc = Math.max(maxAsc, m.ascent + 0.78);
        maxDesc = Math.max(maxDesc, m.descent);
      } else if (a.kind === 'sqrt') {
        const inner = measureMathAtoms(a.inner, fontSize);
        const hookW = 0.76 * em;
        let idxPad = 0;
        let idxAsc = 0;
        if (a.indexAtoms && a.indexAtoms.length) {
          const idxM = measureMathAtoms(a.indexAtoms, Math.max(5.5, fontSize * 0.56));
          idxPad = Math.max(0, idxM.width - 0.30 * em);
          idxAsc = 0.44 * em + idxM.ascent;
        }
        totalW += idxPad + hookW + inner.width + 1.15;
        maxAsc = Math.max(maxAsc, inner.ascent + 0.95, idxAsc);
        maxDesc = Math.max(maxDesc, Math.max(0.22 * em, inner.descent + 0.14));
      } else if (a.kind === 'frac') {
        hasFrac = true;
        const subFont = Math.max(6.8, fontSize * 0.86);
        const nM = measureMathAtoms(a.numAtoms, subFont);
        const dM = measureMathAtoms(a.denAtoms, subFont);
        const colW = Math.max(nM.width, dM.width) + 2.0;
        const gap = 0.72;
        const barOff = 0.28 * em;
        totalW += colW + 1.2;
        maxAsc = Math.max(maxAsc, barOff + gap + nM.descent + nM.ascent);
        maxDesc = Math.max(maxDesc, Math.max(0.22 * em, -barOff + gap + dM.ascent + dM.descent));
      }
    });

    return { width: totalW, ascent: maxAsc, descent: maxDesc, hasFrac };
  };

  const drawMathAtoms = (atoms, startX, baselineY, fontSize = 10, color = [15, 23, 42]) => {
    const em = fontSize * 0.3528;
    let cx = startX;

    atoms.forEach((a) => {
      if (a.kind === 'text') {
        doc.setTextColor(color[0], color[1], color[2]);
        doc.setFont('times', a.upright ? 'normal' : 'italic');
        doc.setFontSize(fontSize);
        doc.text(a.value, cx, baselineY);
        cx += doc.getTextWidth(a.value);
      } else if (a.kind === 'bar') {
        const w = 0.36 * em;
        doc.setDrawColor(color[0], color[1], color[2]);
        doc.setLineWidth(Math.max(0.20, em * 0.068));
        doc.line(cx + w / 2, baselineY - 0.76 * em, cx + w / 2, baselineY + 0.18 * em);
        cx += w;
      } else if (a.kind === 'sym') {
        cx += drawVectorSym(a.name, cx, baselineY, em, color);
      } else if (a.kind === 'sup') {
        const subFont = Math.max(5.8, fontSize * 0.68);
        const m = measureMathAtoms(a.inner, subFont);
        drawMathAtoms(a.inner, cx + 0.12, baselineY - 0.38 * em, subFont, color);
        cx += m.width + 0.25;
      } else if (a.kind === 'sub') {
        const subFont = Math.max(5.8, fontSize * 0.68);
        const m = measureMathAtoms(a.inner, subFont);
        drawMathAtoms(a.inner, cx + 0.12, baselineY + 0.22 * em, subFont, color);
        cx += m.width + 0.25;
      } else if (a.kind === 'subsup') {
        const subFont = Math.max(5.8, fontSize * 0.68);
        const mSup = measureMathAtoms(a.sup, subFont);
        const mSub = measureMathAtoms(a.sub, subFont);
        drawMathAtoms(a.sup, cx + 0.14, baselineY - 0.38 * em, subFont, color);
        drawMathAtoms(a.sub, cx + 0.14, baselineY + 0.22 * em, subFont, color);
        cx += Math.max(mSup.width, mSub.width) + 0.30;
      } else if (a.kind === 'overline') {
        const m = measureMathAtoms(a.inner, fontSize);
        drawMathAtoms(a.inner, cx + 0.25, baselineY, fontSize, color);
        doc.setDrawColor(color[0], color[1], color[2]);
        doc.setLineWidth(Math.max(0.22, em * 0.068));
        const barY = baselineY - m.ascent - 0.42;
        doc.line(cx + 0.15, barY, cx + m.width + 0.35, barY);
        cx += m.width + 0.50;
      } else if (a.kind === 'sqrt') {
        const inner = measureMathAtoms(a.inner, fontSize);
        const hookW = 0.76 * em;
        let idxPad = 0;
        if (a.indexAtoms && a.indexAtoms.length) {
          const idxFont = Math.max(5.5, fontSize * 0.56);
          const idxM = measureMathAtoms(a.indexAtoms, idxFont);
          idxPad = Math.max(0, idxM.width - 0.30 * em);
          drawMathAtoms(a.indexAtoms, cx, baselineY - 0.44 * em, idxFont, color);
        }

        const rx = cx + idxPad;
        const topY = baselineY - inner.ascent - 0.60;
        const botY = baselineY + Math.max(0.16 * em, inner.descent);
        const overbarEndX = rx + hookW + inner.width + 0.85;

        doc.setDrawColor(color[0], color[1], color[2]);
        doc.setLineWidth(Math.max(0.22, em * 0.072));
        doc.line(rx + 0.05 * em, baselineY - 0.26 * em, rx + 0.20 * em, baselineY - 0.34 * em);
        doc.line(rx + 0.20 * em, baselineY - 0.34 * em, rx + 0.42 * em, botY);
        doc.line(rx + 0.42 * em, botY, rx + hookW, topY);
        doc.line(rx + hookW, topY, overbarEndX, topY);

        drawMathAtoms(a.inner, rx + hookW + 0.35, baselineY, fontSize, color);
        cx = overbarEndX + 0.30;
      } else if (a.kind === 'frac') {
        const subFont = Math.max(6.8, fontSize * 0.86);
        const nM = measureMathAtoms(a.numAtoms, subFont);
        const dM = measureMathAtoms(a.denAtoms, subFont);
        const colW = Math.max(nM.width, dM.width) + 2.0;
        const gap = 0.72;
        const barY = baselineY - 0.28 * em;
        const numBaseY = barY - gap - nM.descent;
        const denBaseY = barY + gap + dM.ascent;

        drawMathAtoms(a.numAtoms, cx + 0.6 + (colW - nM.width) / 2, numBaseY, subFont, color);
        doc.setDrawColor(color[0], color[1], color[2]);
        doc.setLineWidth(Math.max(0.24, em * 0.074));
        doc.line(cx + 0.6, barY, cx + 0.6 + colW, barY);
        drawMathAtoms(a.denAtoms, cx + 0.6 + (colW - dM.width) / 2, denBaseY, subFont, color);
        cx += colW + 1.2;
      }
    });

    return cx;
  };

  // --- Paragraph Wrapping with Inline Vector Math & Punctuation Glue ---
  const layoutParagraphLines = (segments, maxW, baseSize = 9.5, baseFont = 'helvetica') => {
    const baseEm = baseSize * 0.3528;
    const defaultAsc = 0.84 * baseEm;
    const defaultDesc = 0.26 * baseEm;

    const rawTokens = [];
    segments.forEach((seg) => {
      if (seg.style === 'math') {
        let mSize = baseSize + 0.4;
        let m = measureMathAtoms(seg.atoms, mSize);
        if (m.width > maxW - 1 && m.width > 0) {
          mSize = Math.max(6.5, mSize * ((maxW - 1) / m.width));
          m = measureMathAtoms(seg.atoms, mSize);
        }
        rawTokens.push({
          style: 'math',
          atoms: seg.atoms,
          fontSize: mSize,
          width: m.width,
          ascent: m.ascent,
          descent: m.descent,
          isSpace: false,
        });
        return;
      }

      applySegFont(seg.style, baseSize, baseFont);
      const padExtra = seg.style === 'code' ? 1.6 : 0;
      const pieces = seg.text.match(/\S+|\s+/g) || [];
      pieces.forEach((tok) => {
        const isSpace = /^\s+$/.test(tok);
        const tw = doc.getTextWidth(tok);
        if (!isSpace && tw + padExtra > maxW) {
          let chunk = '';
          for (const ch of tok) {
            const cw = doc.getTextWidth(chunk + ch);
            if (cw + padExtra > maxW && chunk.length > 0) {
              rawTokens.push({
                style: seg.style,
                text: chunk,
                width: doc.getTextWidth(chunk),
                padExtra,
                ascent: defaultAsc,
                descent: defaultDesc,
                isSpace: false,
              });
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          if (chunk) {
            rawTokens.push({
              style: seg.style,
              text: chunk,
              width: doc.getTextWidth(chunk),
              padExtra,
              ascent: defaultAsc,
              descent: defaultDesc,
              isSpace: false,
            });
          }
        } else {
          rawTokens.push({
            style: seg.style,
            text: tok,
            width: tw,
            padExtra,
            ascent: defaultAsc,
            descent: defaultDesc,
            isSpace,
          });
        }
      });
    });

    const lines = [];
    let curLine = [];
    let curW = 0;
    let lineAsc = defaultAsc;
    let lineDesc = defaultDesc;

    const pushLine = () => {
      while (curLine.length && curLine[curLine.length - 1].isSpace) {
        curLine.pop();
      }
      if (curLine.length) {
        const merged = [];
        curLine.forEach((t) => {
          const prev = merged[merged.length - 1];
          if (prev && prev.style !== 'math' && t.style !== 'math' && prev.style === t.style) {
            prev.text += t.text;
            prev.width += t.width;
          } else {
            merged.push({ ...t });
          }
        });
        lines.push({
          tokens: merged,
          ascent: lineAsc,
          descent: lineDesc,
          height: lineAsc + lineDesc + 0.75,
        });
      }
      curLine = [];
      curW = 0;
      lineAsc = defaultAsc;
      lineDesc = defaultDesc;
    };

    const isGluedPunct = (t) =>
      t && !t.isSpace && t.style !== 'math' && /^[.,;:!?)}\]]+$/.test(t.text);

    for (let idx = 0; idx < rawTokens.length; idx++) {
      const tok = rawTokens[idx];
      if (tok.isSpace && curLine.length === 0) continue;

      const tokW = tok.width + (tok.style === 'code' ? 1.6 : 0);
      const nextTok = rawTokens[idx + 1];
      const glueW = !tok.isSpace && isGluedPunct(nextTok) ? nextTok.width : 0;

      if (!tok.isSpace && curW + tokW + glueW > maxW && curLine.length > 0) {
        pushLine();
      }
      if (tok.isSpace && curLine.length === 0) continue;

      curLine.push(tok);
      curW += tokW;
      if (tok.ascent > lineAsc) lineAsc = tok.ascent;
      if (tok.descent > lineDesc) lineDesc = tok.descent;
    }

    pushLine();
    return lines;
  };

  // --- Code Block Measurer & Drawer ---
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

  const measureRichBlocks = (
    raw,
    maxW,
    baseSize = 9.5,
    baseFont = 'helvetica',
    defaultStyle = 'normal'
  ) => {
    const blocks = parseRichBlocks(raw, defaultStyle);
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
        let fSize = baseSize + 1.0;
        let m = measureMathAtoms(b.atoms, fSize);
        if (m.width > maxW - 4 && m.width > 0) {
          fSize = Math.max(6.8, fSize * ((maxW - 4) / m.width));
          m = measureMathAtoms(b.atoms, fSize);
        }
        const h = m.ascent + m.descent + 2.4;
        totalH += h;
        return { ...b, fSize, width: m.width, ascent: m.ascent, descent: m.descent, height: h };
      }
      const lines = layoutParagraphLines(b.segments, maxW, baseSize, baseFont);
      const h = lines.reduce((sum, ln) => sum + ln.height, 0) + 1.1;
      totalH += h;
      return { ...b, lines, height: h };
    });

    return { prepared, totalHeight: totalH };
  };

  const drawPreparedBlocks = (
    prepared,
    x,
    startY,
    maxW,
    baseSize = 9.5,
    baseFont = 'helvetica',
    textColor = [15, 23, 42]
  ) => {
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
        const baseY = cy + b.ascent + 1.0;
        drawMathAtoms(b.atoms, fx, baseY, b.fSize, textColor);
        cy += b.height;
        return;
      }
      b.lines.forEach((line) => {
        let lx = x;
        const baselineY = cy + line.ascent + 0.35;
        line.tokens.forEach((tok) => {
          if (tok.style === 'math') {
            drawMathAtoms(tok.atoms, lx, baselineY, tok.fontSize, textColor);
            lx += tok.width;
          } else if (tok.style === 'code') {
            applySegFont('code', baseSize, baseFont);
            const padX = 0.8;
            const pillH = baseSize * 0.41;
            doc.setFillColor(241, 245, 249);
            doc.roundedRect(
              lx,
              baselineY - baseSize * 0.31,
              tok.width + padX * 2,
              pillH,
              0.7,
              0.7,
              'F'
            );
            doc.setTextColor(15, 23, 42);
            doc.text(tok.text, lx + padX, baselineY);
            lx += tok.width + padX * 2 + 0.25;
          } else {
            applySegFont(tok.style, baseSize, baseFont);
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            doc.text(tok.text, lx, baselineY);
            lx += tok.width;
          }
        });
        cy += line.height;
      });
      cy += 1.1;
    });

    return cy - startY;
  };

  // --- Rich Table & K-Map Measurer / Drawer (supports **bold**, `code`, and full vector math!) ---
  const prepareTable = (headers, rows, maxW, isKMap = false) => {
    const colCount = Math.max(
      headers.length,
      ...rows.map((r) => (Array.isArray(r) ? r.length : 1)),
      1
    );
    const tblW = isKMap ? Math.min(maxW, Math.max(66, colCount * 18)) : maxW;

    let colWidths = Array.from({ length: colCount }, () => tblW / colCount);
    if (!isKMap && colCount === 2) {
      const firstHeader = String(headers[0] || '').toLowerCase();
      const isSpecTable = /member|method|function|term|field|input/.test(firstHeader);
      if (isSpecTable) {
        colWidths = [tblW * 0.35, tblW * 0.65];
      }
    }

    const fontSize = 8.4;
    const lineH = 3.8;

    const wrapRow = (cells, isHeader = false) => {
      if (isKMap) {
        const kCells = Array.from({ length: colCount }, (_, ci) => {
          const rawStr = String(cells[ci] ?? '');
          const m = measureRichBlocks(
            rawStr,
            Math.max(8, colWidths[ci] - 2.4),
            fontSize,
            ci > 0 && !isHeader ? 'courier' : 'helvetica',
            isHeader || ci === 0 ? 'bold' : 'normal'
          );
          return { raw: cleanPdfText(rawStr), prepared: m.prepared, height: m.totalHeight };
        });
        const maxH = Math.max(lineH + 2.4, ...kCells.map((c) => c.height + 1.8));
        return { kCells, height: maxH, isHeader };
      }

      const richCells = Array.from({ length: colCount }, (_, ci) => {
        const rawStr = String(cells[ci] ?? '');
        const maxCellW = Math.max(10, colWidths[ci] - 3.6);
        const m = measureRichBlocks(
          rawStr,
          maxCellW,
          fontSize,
          'helvetica',
          isHeader ? 'bold' : 'normal'
        );
        return { prepared: m.prepared, height: m.totalHeight };
      });
      const maxH = Math.max(5.6, ...richCells.map((c) => c.height + 2.0));
      return { richCells, height: maxH, isHeader };
    };

    const headRow = headers.length ? wrapRow(headers, true) : null;
    const bodyRows = rows.map((r) => wrapRow(Array.isArray(r) ? r : [r], false));
    const totalH = (headRow ? headRow.height : 0) + bodyRows.reduce((s, r) => s + r.height, 0);

    return { tblW, colWidths, colCount, headRow, bodyRows, totalH, fontSize, isKMap };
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

      let cx = x;
      if (tbl.isKMap) {
        row.kCells.forEach((cell, ci) => {
          const cw = tbl.colWidths[ci];
          if (ci === 0 && !row.isHeader) {
            doc.setFillColor(248, 250, 252);
            doc.rect(cx, cy, cw, row.height, 'FD');
          } else {
            doc.rect(cx, cy, cw, row.height, 'S');
          }
          if (ci > 0 && !row.isHeader) {
            doc.setFont('courier', 'bold');
            doc.setFontSize(tbl.fontSize);
            doc.setTextColor(15, 23, 42);
            doc.text(cell.raw, cx + cw / 2, cy + row.height / 2 + 0.3, {
              align: 'center',
              baseline: 'middle',
            });
          } else {
            drawPreparedBlocks(cell.prepared, cx + 1.4, cy + 1.1, cw - 2.4, tbl.fontSize, 'helvetica');
          }
          cx += cw;
        });
      } else {
        row.richCells.forEach((cell, ci) => {
          const cw = tbl.colWidths[ci];
          doc.rect(cx, cy, cw, row.height, 'S');
          drawPreparedBlocks(cell.prepared, cx + 1.8, cy + 1.2, cw - 3.6, tbl.fontSize, 'helvetica');
          cx += cw;
        });
      }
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
      const rightM =
        rightTxt !== null ? measureRichBlocks(rightTxt, colW - 10, 8.8, 'helvetica') : null;
      const boxH = Math.max(leftM.totalHeight, rightM ? rightM.totalHeight : 0) + 3.2;

      rows.push({
        left: { letter: `(${String.fromCharCode(97 + i)})`, prepared: leftM.prepared },
        right: rightM
          ? { letter: `(${String.fromCharCode(97 + i + 1)})`, prepared: rightM.prepared }
          : null,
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

        const firstBlock = item.prepared[0];
        const firstBase =
          firstBlock && firstBlock.type === 'paragraph' && firstBlock.lines?.length
            ? cy + 1.4 + firstBlock.lines[0].ascent + 0.35
            : cy + 4.4;

        doc.setFont('courier', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        doc.text(item.letter, bx + 2.2, firstBase);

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

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  const pillW = doc.getTextWidth(paperTypeBadge) + 6;
  const pillX = M_X + CONTENT_W - pillW - 3.5;
  doc.setFillColor(16, 185, 129);
  doc.roundedRect(pillX, y + 2.8, pillW, 5.2, 2.6, 2.6, 'F');
  doc.setTextColor(255, 255, 255);
  doc.text(paperTypeBadge, pillX + pillW / 2, y + 5.5, { align: 'center', baseline: 'middle' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(224, 242, 254);
  const contactStr = 'piandpixels.in • 7449858122';
  const contactW = doc.getTextWidth(contactStr);
  doc.text(contactStr, M_X + CONTENT_W - 3.5, y + 12.6, { align: 'right' });
  doc.link(M_X + CONTENT_W - 3.5 - contactW, y + 9.8, 22, 4.5, { url: PI_PIXELS_WEBSITE_URL });

  y += 18.2;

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
  const subjLines = doc.splitTextToSize(
    cleanPdfText(paper.subject || '').toUpperCase(),
    CONTENT_W - 10
  );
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
      const titleM = obj.kmap.title
        ? measureRichBlocks(obj.kmap.title, availW, 8.6, 'helvetica', 'bold')
        : null;
      const titleH = titleM ? titleM.totalHeight + 1.0 : 0;
      extras.push({ kind: 'kmap', titleM, tbl: km, height: km.totalH + titleH });
      height += km.totalH + titleH + 2.6;
    }

    if (isDynamicBinaryTreeDiagram(obj.diagram)) {
      const treeLayout = computeBinaryTreeLayout(obj.diagram);
      if (treeLayout) {
        const maxTreeW = Math.min(availW - 8, 138);
        const maxTreeH = 68;
        const scale = Math.min(maxTreeW / treeLayout.width, maxTreeH / treeLayout.height);
        const tw = treeLayout.width * scale;
        const th = treeLayout.height * scale;
        const capH = obj.diagram.caption ? 4.5 : 0;
        extras.push({
          kind: 'binary-tree',
          layout: treeLayout,
          scale,
          w: tw,
          h: th,
          caption: obj.diagram.caption || '',
          height: th + capH + 4,
        });
        height += th + capH + 6.5;
      }
    } else {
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
        if (ex.titleM) {
          drawPreparedBlocks(ex.titleM.prepared, x, cy, availW, 8.6, 'helvetica');
          cy += ex.titleM.totalHeight + 1.0;
        }
        drawPreparedTable(ex.tbl, x, cy);
        cy += ex.tbl.totalH + 2.6;
      } else if (ex.kind === 'binary-tree') {
        const { layout: tl, scale, w, h, caption } = ex;
        const boxH = h + (caption ? 4.5 : 0) + 4;
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.24);
        doc.roundedRect(x, cy, availW, boxH, 1.5, 1.5, 'FD');

        const ox = x + (availW - w) / 2;
        const oy = cy + 2;

        if (tl.showLevels) {
          doc.setDrawColor(226, 232, 240);
          doc.setLineWidth(0.2);
          doc.setFont('courier', 'bold');
          doc.setFontSize(6.8);
          doc.setTextColor(100, 116, 139);
          for (let lvl = 0; lvl <= tl.maxDepth; lvl++) {
            const ly = oy + (tl.topMargin + lvl * tl.rowStep) * scale;
            doc.line(ox + 16 * scale, ly, ox + (tl.width - 14) * scale, ly);
            doc.text(`L${lvl}`, ox + 4 * scale, ly + 0.8);
          }
        }

        doc.setDrawColor(51, 65, 85);
        doc.setLineWidth(0.35);
        tl.edges.forEach((e) => {
          doc.line(ox + e.x1 * scale, oy + e.y1 * scale, ox + e.x2 * scale, oy + e.y2 * scale);
        });

        const nr = tl.radius * scale;
        tl.nodes.forEach((n) => {
          const nx = ox + n.x * scale;
          const ny = oy + n.y * scale;

          let fill = [255, 255, 255];
          let stroke = [30, 41, 59];
          let txt = [15, 23, 42];
          if (tl.highlightSet.has(n.val)) {
            fill = [254, 243, 199];
            stroke = [217, 119, 6];
            txt = [146, 64, 14];
          } else if (tl.highlightRoles) {
            if (n.role === 'root') {
              fill = [30, 58, 138];
              stroke = [30, 58, 138];
              txt = [255, 255, 255];
            } else if (n.role === 'internal') {
              fill = [219, 234, 254];
              stroke = [29, 78, 216];
              txt = [30, 58, 138];
            } else {
              fill = [209, 250, 229];
              stroke = [5, 150, 105];
              txt = [6, 95, 70];
            }
          }

          doc.setFillColor(fill[0], fill[1], fill[2]);
          doc.setDrawColor(stroke[0], stroke[1], stroke[2]);
          doc.setLineWidth(0.35);
          doc.circle(nx, ny, nr, 'FD');

          const baseFs = Math.max(6.2, Math.min(9.5, nr * 2.1));
          const adjFs = n.val.length >= 4 ? baseFs * 0.78 : n.val.length === 3 ? baseFs * 0.88 : baseFs;
          doc.setFont('courier', 'bold');
          doc.setFontSize(adjFs);
          doc.setTextColor(txt[0], txt[1], txt[2]);
          doc.text(cleanPdfText(n.val), nx, ny + 0.3, { align: 'center', baseline: 'middle' });
        });

        if (caption) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(7.6);
          doc.setTextColor(71, 85, 105);
          doc.text(cleanPdfText(caption), x + availW / 2, cy + h + 5.2, { align: 'center' });
        }
        cy += boxH + 2.5;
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

    (sec.questions || []).forEach((q) => {
      const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
      const innerPad = 4.2;
      const innerW = CONTENT_W - innerPad * 2;
      const headTextW = innerW - 18;

      const instrM = q.instruction
        ? measureRichBlocks(q.instruction, headTextW, 8.4, 'helvetica', 'italic')
        : null;
      const headerH = 5.4 + (instrM ? instrM.totalHeight + 0.8 : 0) + 2.2;

      const promptM = q.prompt ? measureRichBlocks(q.prompt, innerW, 9.5, 'helvetica') : null;
      const qExtras = prepareExtras(q, innerW);

      if (!hasSub) {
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

        if (cardTop + cardH <= MAX_Y + 1) {
          doc.setFillColor(255, 255, 255);
          doc.setDrawColor(203, 213, 225);
          doc.setLineWidth(0.28);
          doc.roundedRect(M_X, cardTop, CONTENT_W, cardH, 2.0, 2.0, 'FD');
        }

        doc.setFont('times', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(2, 6, 23);
        doc.text(cleanPdfText(q.heading || ''), M_X + innerPad, cy + 3.8);
        drawMarksBadge(q.marks, M_X + CONTENT_W - innerPad, cy - 0.3);

        let hCur = cy + 5.6;
        if (instrM) {
          drawPreparedBlocks(
            instrM.prepared,
            M_X + innerPad,
            hCur,
            headTextW,
            8.4,
            'helvetica',
            [71, 85, 105]
          );
          hCur += instrM.totalHeight + 0.8;
        }
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.24);
        doc.line(M_X + innerPad, hCur + 0.8, M_X + CONTENT_W - innerPad, hCur + 0.8);
        cy = hCur + 3.0;

        if (promptM) {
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
        const introH = headerH + (promptM ? promptM.totalHeight + 2 : 0) + qExtras.height + 16;
        ensureSpace(Math.min(introH, 48));

        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.26);
        doc.roundedRect(M_X, y, CONTENT_W, headerH + 2.4, 1.6, 1.6, 'FD');

        doc.setFont('times', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(2, 6, 23);
        doc.text(cleanPdfText(q.heading || ''), M_X + innerPad, y + 5.2);
        drawMarksBadge(q.marks, M_X + CONTENT_W - innerPad, y + 1.2);

        if (instrM) {
          drawPreparedBlocks(
            instrM.prepared,
            M_X + innerPad,
            y + 6.8,
            headTextW,
            8.4,
            'helvetica',
            [71, 85, 105]
          );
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
          const firstBlock = sqPromptM.prepared[0];
          const firstLineBase =
            firstBlock && firstBlock.type === 'paragraph' && firstBlock.lines?.length
              ? rowTop + firstBlock.lines[0].ascent + 0.35
              : rowTop + 3.4;

          doc.setFont('times', 'bold');
          doc.setFontSize(9.6);
          doc.setTextColor(2, 6, 23);
          doc.text(labelStr, M_X + 2, firstLineBase);

          if (sq.marks !== null && sq.marks !== undefined) {
            doc.setFont('courier', 'bold');
            doc.setFontSize(8.5);
            doc.setTextColor(15, 23, 42);
            doc.text(`[${sq.marks}]`, M_X + CONTENT_W - 2, firstLineBase, { align: 'right' });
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
  html = html.replace(/(^|[\s([\u2014-])\*([^\s*\n](?:[^*\n]*?[^\s*\n])?)\*(?=[\s.,;:!?)\]]|$)/g, '$1<em>$2</em>');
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

const renderPrintDiagramHtml = (paperId, item, diagramSvgMap) => {
  if (!item?.diagram) return '';
  let svgHtml = '';
  if (isDynamicBinaryTreeDiagram(item.diagram)) {
    svgHtml = buildBinaryTreeSvgHtml(item.diagram);
  } else {
    svgHtml = diagramSvgMap[`${paperId}:${item.id}`] || '';
  }
  if (!svgHtml) return '';
  const captionHtml = item.diagram.caption
    ? `<div class="diagram-caption">${escapeHtml(item.diagram.caption)}</div>`
    : '';
  return `<div class="diagram-box">${svgHtml}${captionHtml}</div>`;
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
            const qDiagHtml = renderPrintDiagramHtml(paper.id, q, diagramSvgMap);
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
              ${qDiagHtml}
              ${
                hasSub
                  ? q.subQuestions
                      .map((sq) => {
                        const sqDiagHtml = renderPrintDiagramHtml(paper.id, sq, diagramSvgMap);
                        return `<div class="sub-item">
                          <div class="sub-row">
                            <div class="sub-body"><span class="sub-label">${escapeHtml(sq.label)}</span><div class="sub-prompt">${formatRichTextHtml(sq.prompt)}</div></div>
                            ${sq.marks != null ? `<span class="marks-badge">[${escapeHtml(sq.marks)}]</span>` : ''}
                          </div>
                          ${sq.code ? `<pre class="code-block"><code>${escapeHtml(sq.code)}</code></pre>` : ''}
                          ${sq.table ? renderTableHtml(sq.table) : ''}
                          ${sq.kmap ? renderKMapHtml(sq.kmap) : ''}
                          ${sqDiagHtml}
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
    .section-banner { text-align: center; border-top: 2px solid #0f172a; border-bottom: 2px solid #0f172a; padding: 7px 10px; margin: 14px 0 12px; break-after: avoid; }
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
    .diagram-caption { margin-top: 5px; font-size: 11px; font-style: italic; color: #475569; }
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
          <div style="font-size:11px;color:#bae6fd;">Guided by Subhasis Das • Computer Science For School &amp; UG CS Students</div>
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
