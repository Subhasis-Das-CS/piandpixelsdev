export const GATE_TYPES = {
  INPUT: {
    type: 'INPUT',
    label: 'Input',
    category: 'io',
    inputs: 0,
    outputs: 1,
    width: 86,
    height: 48,
    accent: '#2563eb',
    desc: 'Toggle switch (0 / 1)',
  },
  OUTPUT: {
    type: 'OUTPUT',
    label: 'Output',
    category: 'io',
    inputs: 1,
    outputs: 0,
    width: 96,
    height: 52,
    accent: '#059669',
    desc: 'Binary LED & Expression probe',
  },
  SEVEN_SEG: {
    type: 'SEVEN_SEG',
    label: '7-Seg LED',
    category: 'io',
    inputs: 7,
    outputs: 0,
    width: 136,
    height: 184,
    accent: '#dc2626',
    symbol: '8',
    desc: '7-Segment LED Display (pins a–g)',
  },
  AND: {
    type: 'AND',
    label: 'AND',
    category: 'basic',
    inputs: 2,
    outputs: 1,
    width: 112,
    height: 62,
    accent: '#1d4ed8',
    symbol: '·',
    desc: '1 only when all inputs are 1',
  },
  OR: {
    type: 'OR',
    label: 'OR',
    category: 'basic',
    inputs: 2,
    outputs: 1,
    width: 112,
    height: 62,
    accent: '#0284c7',
    symbol: '+',
    desc: '1 when at least one input is 1',
  },
  NOT: {
    type: 'NOT',
    label: 'NOT',
    category: 'basic',
    inputs: 1,
    outputs: 1,
    width: 104,
    height: 56,
    accent: '#7c3aed',
    symbol: "'",
    desc: 'Inverts input (0 ↔ 1)',
  },
  NAND: {
    type: 'NAND',
    label: 'NAND',
    category: 'universal',
    inputs: 2,
    outputs: 1,
    width: 118,
    height: 62,
    accent: '#6d28d9',
    symbol: "·'",
    desc: 'Universal gate — inverted AND',
  },
  NOR: {
    type: 'NOR',
    label: 'NOR',
    category: 'universal',
    inputs: 2,
    outputs: 1,
    width: 118,
    height: 62,
    accent: '#d97706',
    symbol: "+'",
    desc: 'Universal gate — inverted OR',
  },
  XOR: {
    type: 'XOR',
    label: 'XOR',
    category: 'derived',
    inputs: 2,
    outputs: 1,
    width: 116,
    height: 62,
    accent: '#0d9488',
    symbol: '⊕',
    desc: '1 when an odd number of inputs are 1',
  },
  XNOR: {
    type: 'XNOR',
    label: 'XNOR',
    category: 'derived',
    inputs: 2,
    outputs: 1,
    width: 122,
    height: 62,
    accent: '#be123c',
    symbol: '⊙',
    desc: '1 when an even number of inputs are 1',
  },
};

export const SEVEN_SEG_PIN_LABELS = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

const SEVEN_SEG_DIGIT_MAP = {
  '1111110': '0',
  '0110000': '1',
  '1101101': '2',
  '1111001': '3',
  '0110011': '4',
  '1011011': '5',
  '1011111': '6',
  '1110000': '7',
  '1111111': '8',
  '1111011': '9',
  '1110111': 'A',
  '0011111': 'b',
  '1001110': 'C',
  '0111101': 'd',
  '1001111': 'E',
  '1000111': 'F',
};

export const decodeSevenSegDigit = (bits = []) => {
  if (!Array.isArray(bits) || bits.length !== 7) return '—';
  if (bits.some((b) => b !== 0 && b !== 1)) return '?';
  const key = bits.join('');
  return SEVEN_SEG_DIGIT_MAP[key] ?? '•';
};

export const MULTI_INPUT_GATE_TYPES = new Set([
  'AND',
  'OR',
  'NAND',
  'NOR',
  'XOR',
  'XNOR',
]);

export const PALETTE_GROUPS = [
  { title: 'Terminals', items: ['INPUT', 'OUTPUT', 'SEVEN_SEG'] },
  { title: 'Basic Gates', items: ['AND', 'OR', 'NOT'] },
  { title: 'Universal Gates', items: ['NAND', 'NOR'] },
  { title: 'Derived Gates', items: ['XOR', 'XNOR'] },
];

export const getGateMeta = (type) => GATE_TYPES[type] || GATE_TYPES.AND;

export const supportsMultiInput = (type) => MULTI_INPUT_GATE_TYPES.has(type);

export const getNodeInputCount = (node) => {
  const meta = getGateMeta(node.type);
  if (!supportsMultiInput(node.type)) return meta.inputs;
  const count = Number(node.inputCount);
  if (count >= 2 && count <= 4) return count;
  return meta.inputs;
};

export const getNodeDimensions = (node) => {
  const meta = getGateMeta(node.type);
  const inputs = getNodeInputCount(node);
  let height = meta.height;
  if (supportsMultiInput(node.type)) {
    if (inputs === 3) height = 78;
    else if (inputs === 4) height = 96;
  }
  return { width: meta.width, height };
};

export const getInputPinPos = (node, pinIndex) => {
  const { height } = getNodeDimensions(node);
  const count = getNodeInputCount(node);

  if (count <= 1) {
    return { x: node.x, y: node.y + height / 2 };
  }
  if (count === 2) {
    const yOffset = pinIndex === 0 ? height * 0.29 : height * 0.71;
    return { x: node.x, y: node.y + yOffset };
  }
  if (node.type === 'SEVEN_SEG') {
    const pad = 0.12;
    const step = (1 - pad * 2) / (count - 1);
    return { x: node.x, y: node.y + height * (pad + pinIndex * step) };
  }
  const pad = count === 3 ? 0.2 : 0.16;
  const step = (1 - pad * 2) / (count - 1);
  return { x: node.x, y: node.y + height * (pad + pinIndex * step) };
};

export const getOutputPinPos = (node) => {
  const { width, height } = getNodeDimensions(node);
  return { x: node.x + width, y: node.y + height / 2 };
};

export const evaluateGateBinary = (type, vals) => {
  if (!vals.length || vals.some((v) => v === null || v === undefined)) return null;
  switch (type) {
    case 'AND':
      return vals.every((v) => v === 1) ? 1 : 0;
    case 'OR':
      return vals.some((v) => v === 1) ? 1 : 0;
    case 'NOT':
      return vals[0] ? 0 : 1;
    case 'NAND':
      return vals.every((v) => v === 1) ? 0 : 1;
    case 'NOR':
      return vals.some((v) => v === 1) ? 0 : 1;
    case 'XOR':
      return vals.reduce((acc, v) => acc ^ v, 0);
    case 'XNOR':
      return vals.reduce((acc, v) => acc ^ v, 0) === 0 ? 1 : 0;
    default:
      return null;
  }
};

const isAtomicExpr = (expr) => /^[A-Za-z0-9_]+'?$/.test(expr.trim());

export const stripOuterParens = (expr = '') => {
  let s = expr.trim();
  while (s.startsWith('(') && s.endsWith(')')) {
    let depth = 0;
    let wrapsEntire = true;
    for (let i = 0; i < s.length - 1; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') depth--;
      if (depth === 0) {
        wrapsEntire = false;
        break;
      }
    }
    if (wrapsEntire) {
      s = s.slice(1, -1).trim();
    } else {
      break;
    }
  }
  return s;
};

export const formatGateExpression = (type, exprs) => {
  const safe = exprs.map((e) => e || '?');
  const first = safe[0] || '?';

  switch (type) {
    case 'AND':
      return `(${safe.join(' · ')})`;
    case 'OR':
      return `(${safe.join(' + ')})`;
    case 'NOT':
      if (first === '?') return "(?)'";
      return isAtomicExpr(first) && !first.endsWith("'")
        ? `${first}'`
        : `(${stripOuterParens(first)})'`;
    case 'NAND':
      return `(${safe.join(' · ')})'`;
    case 'NOR':
      return `(${safe.join(' + ')})'`;
    case 'XOR':
      return `(${safe.join(' ⊕ ')})`;
    case 'XNOR':
      return `(${safe.join(' ⊙ ')})`;
    default:
      return '?';
  }
};
