import { getNodeDimensions, stripOuterParens } from './gateDefinitions';
import { evaluateCircuit, generateTruthTable } from './circuitEngine';

/* ============================================================================
   1. TOKENIZER & RECURSIVE-DESCENT BOOLEAN EXPRESSION PARSER
   Supports:
     - Variables: A..Z (or A1, X0), implicit AND like AB, A'B, (A+B)(C+D)
     - Constants: 0, 1
     - Complement / NOT: ', ’, ′ (postfix) and ~, !, ¬, NOT (prefix)
     - Operators: AND (·, •, ., *, &, &&, ∧), OR (+, |, ||, ∨),
                  XOR (^, ⊕), XNOR (⊙, ≡), NAND (↑), NOR (↓)
   ============================================================================ */

const KEYWORDS = new Map([
  ['XNOR', 'XNOR'],
  ['NAND', 'NAND'],
  ['XOR', 'XOR'],
  ['NOR', 'NOR'],
  ['AND', 'AND'],
  ['NOT', 'PREFIX_NOT'],
  ['OR', 'OR'],
]);

const tokenizeBoolean = (raw = '') => {
  const input = String(raw || '').trim();
  if (!input) {
    throw new Error('Enter a Boolean expression first (for example: A\'B + C\'D).');
  }

  const rawTokens = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === '(' || ch === '[' || ch === '{') {
      rawTokens.push({ type: 'LPAREN', value: '(' });
      i++;
      continue;
    }
    if (ch === ')' || ch === ']' || ch === '}') {
      rawTokens.push({ type: 'RPAREN', value: ')' });
      i++;
      continue;
    }

    // Postfix complement
    if (ch === "'" || ch === '’' || ch === '′') {
      rawTokens.push({ type: 'POSTFIX_NOT', value: "'" });
      i++;
      continue;
    }

    // Prefix NOT
    if (ch === '~' || ch === '!' || ch === '¬') {
      rawTokens.push({ type: 'PREFIX_NOT', value: '!' });
      i++;
      continue;
    }

    // Multi-char ASCII operators &&, ||
    if (ch === '&' && input[i + 1] === '&') {
      rawTokens.push({ type: 'AND', value: '·' });
      i += 2;
      continue;
    }
    if (ch === '|' && input[i + 1] === '|') {
      rawTokens.push({ type: 'OR', value: '+' });
      i += 2;
      continue;
    }

    // Single-char operators
    if (ch === '·' || ch === '•' || ch === '.' || ch === '*' || ch === '&' || ch === '∧') {
      rawTokens.push({ type: 'AND', value: '·' });
      i++;
      continue;
    }
    if (ch === '+' || ch === '|' || ch === '∨') {
      rawTokens.push({ type: 'OR', value: '+' });
      i++;
      continue;
    }
    if (ch === '^' || ch === '⊕') {
      rawTokens.push({ type: 'XOR', value: '⊕' });
      i++;
      continue;
    }
    if (ch === '⊙' || ch === '≡') {
      rawTokens.push({ type: 'XNOR', value: '⊙' });
      i++;
      continue;
    }
    if (ch === '↑') {
      rawTokens.push({ type: 'NAND', value: 'NAND' });
      i++;
      continue;
    }
    if (ch === '↓') {
      rawTokens.push({ type: 'NOR', value: 'NOR' });
      i++;
      continue;
    }

    // Constants 0 / 1
    if (ch === '0' || ch === '1') {
      rawTokens.push({ type: 'CONST', value: Number(ch) });
      i++;
      continue;
    }

    // Letters / Keywords / Indexed variables (e.g. A, AB, X0, AND, NOT)
    if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < input.length && /[A-Za-z0-9_]/.test(input[j])) j++;
      const word = input.slice(i, j);
      const upper = word.toUpperCase();

      if (KEYWORDS.has(upper)) {
        rawTokens.push({ type: KEYWORDS.get(upper), value: upper });
      } else if (/^[A-Za-z][0-9]+$/.test(word)) {
        rawTokens.push({ type: 'VAR', value: upper });
      } else {
        // Split implicit product runs like "ABC" or "A0B1" cleanly
        let k = 0;
        while (k < upper.length) {
          const c = upper[k];
          if (/[A-Z]/.test(c)) {
            let m = k + 1;
            while (m < upper.length && /[0-9]/.test(upper[m])) m++;
            rawTokens.push({ type: 'VAR', value: upper.slice(k, m) });
            k = m;
          } else {
            throw new Error(`Unexpected character "${word[k]}" in "${word}".`);
          }
        }
      }
      i = j;
      continue;
    }

    throw new Error(`Unexpected symbol "${ch}" at position ${i + 1}.`);
  }

  // Insert implicit AND between adjacent operands (e.g. AB, A'B, A(B+C), (A+B)(C+D))
  const tokens = [];
  const endsOperand = (t) =>
    t && (t.type === 'VAR' || t.type === 'CONST' || t.type === 'RPAREN' || t.type === 'POSTFIX_NOT');
  const startsOperand = (t) =>
    t && (t.type === 'VAR' || t.type === 'CONST' || t.type === 'LPAREN' || t.type === 'PREFIX_NOT');

  for (let idx = 0; idx < rawTokens.length; idx++) {
    const prev = tokens[tokens.length - 1];
    const curr = rawTokens[idx];
    if (endsOperand(prev) && startsOperand(curr)) {
      tokens.push({ type: 'AND', value: '·' });
    }
    tokens.push(curr);
  }

  return tokens;
};

export const parseBooleanExpression = (rawExpr) => {
  // Strip optional leading "F = " or "Y ="
  let cleaned = String(rawExpr || '').trim();
  let detectedOutputLabel = null;
  const assignMatch = cleaned.match(/^([A-Za-z][A-Za-z0-9]{0,5})\s*(?:\([^)]*\))?\s*=\s*(.+)$/);
  if (assignMatch) {
    detectedOutputLabel = assignMatch[1];
    cleaned = assignMatch[2].trim();
  }

  const tokens = tokenizeBoolean(cleaned);
  let pos = 0;
  const varSet = new Set();

  const peek = () => tokens[pos] || null;
  const consume = () => tokens[pos++];

  // Precedence (low -> high): OR/NOR -> XOR/XNOR -> AND/NAND -> NOT -> Primary
  const parseOr = () => {
    let left = parseXor();
    while (peek() && (peek().type === 'OR' || peek().type === 'NOR')) {
      const op = consume().type;
      const right = parseXor();
      left = { type: op, children: [left, right] };
    }
    return left;
  };

  const parseXor = () => {
    let left = parseAnd();
    while (peek() && (peek().type === 'XOR' || peek().type === 'XNOR')) {
      const op = consume().type;
      const right = parseAnd();
      left = { type: op, children: [left, right] };
    }
    return left;
  };

  const parseAnd = () => {
    let left = parseUnary();
    while (peek() && (peek().type === 'AND' || peek().type === 'NAND')) {
      const op = consume().type;
      const right = parseUnary();
      left = { type: op, children: [left, right] };
    }
    return left;
  };

  const parseUnary = () => {
    if (peek() && peek().type === 'PREFIX_NOT') {
      consume();
      const child = parseUnary();
      return { type: 'NOT', children: [child] };
    }
    let node = parsePrimary();
    while (peek() && peek().type === 'POSTFIX_NOT') {
      consume();
      node = { type: 'NOT', children: [node] };
    }
    return node;
  };

  const parsePrimary = () => {
    const tok = peek();
    if (!tok) {
      throw new Error('Expression ended unexpectedly. Check for a missing operand.');
    }
    if (tok.type === 'VAR') {
      consume();
      varSet.add(tok.value);
      return { type: 'VAR', name: tok.value };
    }
    if (tok.type === 'CONST') {
      consume();
      return { type: 'CONST', value: tok.value };
    }
    if (tok.type === 'LPAREN') {
      consume();
      const inner = parseOr();
      if (!peek() || peek().type !== 'RPAREN') {
        throw new Error('Missing closing parenthesis ")".');
      }
      consume();
      return inner;
    }
    throw new Error(`Unexpected "${tok.value}" where a variable or "(" was expected.`);
  };

  const ast = parseOr();
  if (pos < tokens.length) {
    throw new Error(`Unexpected token "${tokens[pos].value}" near the end of the expression.`);
  }

  const variables = Array.from(varSet).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  );

  return { ast, variables, detectedOutputLabel };
};

export const evalAst = (node, env) => {
  if (!node) return 0;
  switch (node.type) {
    case 'VAR':
      return env[node.name] ? 1 : 0;
    case 'CONST':
      return node.value ? 1 : 0;
    case 'NOT':
      return evalAst(node.children[0], env) ? 0 : 1;
    case 'AND':
      return node.children.every((c) => evalAst(c, env) === 1) ? 1 : 0;
    case 'OR':
      return node.children.some((c) => evalAst(c, env) === 1) ? 1 : 0;
    case 'NAND':
      return node.children.every((c) => evalAst(c, env) === 1) ? 0 : 1;
    case 'NOR':
      return node.children.some((c) => evalAst(c, env) === 1) ? 0 : 1;
    case 'XOR':
      return node.children.reduce((acc, c) => acc ^ evalAst(c, env), 0);
    case 'XNOR':
      return node.children.reduce((acc, c) => acc ^ evalAst(c, env), 0) === 0 ? 1 : 0;
    default:
      return 0;
  }
};

export const formatAstExpression = (node, isRoot = true) => {
  if (!node) return '?';
  let out = '';
  switch (node.type) {
    case 'VAR':
      return node.name;
    case 'CONST':
      return String(node.value);
    case 'NOT': {
      const c = node.children[0];
      if (c.type === 'VAR') return `${c.name}'`;
      if (c.type === 'CONST') return `${c.value}'`;
      return `(${stripOuterParens(formatAstExpression(c, true))})'`;
    }
    case 'AND':
      out = node.children.map((c) => formatAstExpression(c, false)).join(' · ');
      return isRoot ? out : `(${out})`;
    case 'OR':
      out = node.children.map((c) => formatAstExpression(c, false)).join(' + ');
      return isRoot ? out : `(${out})`;
    case 'NAND':
      return `(${node.children.map((c) => formatAstExpression(c, false)).join(' · ')})'`;
    case 'NOR':
      return `(${node.children.map((c) => formatAstExpression(c, false)).join(' + ')})'`;
    case 'XOR':
      out = node.children.map((c) => formatAstExpression(c, false)).join(' ⊕ ');
      return isRoot ? out : `(${out})`;
    case 'XNOR':
      out = node.children.map((c) => formatAstExpression(c, false)).join(' ⊙ ');
      return isRoot ? out : `(${out})`;
    default:
      return '?';
  }
};

/* ============================================================================
   2. QUINE-MCCLUSKEY + PETRICK'S METHOD EXACT BOOLEAN MINIMIZER
   Supports up to 6 variables (64 rows), outputting both Minimal SOP & POS.
   ============================================================================ */

const countBits = (n) => {
  let c = 0;
  let x = n;
  while (x > 0) {
    x &= x - 1;
    c++;
  }
  return c;
};

const runQuineMcCluskey = (numVars, targetTerms) => {
  const uniqueTerms = Array.from(new Set(targetTerms)).sort((a, b) => a - b);
  const maxRows = 1 << numVars;

  if (uniqueTerms.length === 0) return [];
  if (uniqueTerms.length === maxRows) {
    return [{ val: 0, mask: maxRows - 1 }]; // Constant covers all rows
  }

  let current = new Map();
  uniqueTerms.forEach((m) => current.set(`${m}:0`, { val: m, mask: 0 }));

  const primes = new Map();

  while (current.size > 0) {
    const groups = new Map();
    current.forEach((imp) => {
      const ones = countBits(imp.val);
      const gk = `${imp.mask}:${ones}`;
      if (!groups.has(gk)) groups.set(gk, []);
      groups.get(gk).push(imp);
    });

    const usedKeys = new Set();
    const nextLevel = new Map();

    groups.forEach((items, gk) => {
      const [maskStr, onesStr] = gk.split(':');
      const partnerKey = `${maskStr}:${Number(onesStr) + 1}`;
      const partners = groups.get(partnerKey);
      if (!partners) return;

      for (let i = 0; i < items.length; i++) {
        const a = items[i];
        for (let j = 0; j < partners.length; j++) {
          const b = partners[j];
          const diff = a.val ^ b.val;
          if (diff !== 0 && (diff & (diff - 1)) === 0) {
            usedKeys.add(`${a.val}:${a.mask}`);
            usedKeys.add(`${b.val}:${b.mask}`);
            const newVal = a.val & ~diff;
            const newMask = a.mask | diff;
            nextLevel.set(`${newVal}:${newMask}`, { val: newVal, mask: newMask });
          }
        }
      }
    });

    current.forEach((imp, key) => {
      if (!usedKeys.has(key)) {
        primes.set(key, imp);
      }
    });

    current = nextLevel;
  }

  const primeList = Array.from(primes.values());
  const covers = (imp, m) => (m & ~imp.mask) === imp.val;

  const remaining = new Set(uniqueTerms);
  const selected = [];
  const usedPrimeIdx = new Set();

  // Step 1: Select Essential Prime Implicants iteratively
  let changed = true;
  while (changed && remaining.size > 0) {
    changed = false;
    for (const m of Array.from(remaining)) {
      const covering = [];
      for (let i = 0; i < primeList.length; i++) {
        if (!usedPrimeIdx.has(i) && covers(primeList[i], m)) {
          covering.push(i);
        }
      }
      if (covering.length === 1) {
        const idx = covering[0];
        usedPrimeIdx.add(idx);
        selected.push(primeList[idx]);
        for (const rm of Array.from(remaining)) {
          if (covers(primeList[idx], rm)) remaining.delete(rm);
        }
        changed = true;
        break;
      }
    }
  }

  // Step 2: Petrick's Method for any cyclic remaining terms
  if (remaining.size > 0) {
    const remList = Array.from(remaining).sort((a, b) => a - b);
    const clauses = remList.map((m) => {
      const opts = [];
      for (let i = 0; i < primeList.length; i++) {
        if (!usedPrimeIdx.has(i) && covers(primeList[i], m)) {
          opts.push([i]);
        }
      }
      return opts;
    });

    let products = clauses[0] || [];
    for (let c = 1; c < clauses.length; c++) {
      const clause = clauses[c];
      const nextMap = new Map();

      for (let p = 0; p < products.length; p++) {
        for (let q = 0; q < clause.length; q++) {
          const merged = Array.from(new Set([...products[p], ...clause[q]])).sort((a, b) => a - b);
          nextMap.set(merged.join(','), merged);
        }
      }

      // Sort by size and absorb supersets
      const sorted = Array.from(nextMap.values()).sort((a, b) => a.length - b.length);
      const pruned = [];
      for (let k = 0; k < sorted.length; k++) {
        const cand = sorted[k];
        const isSuperset = pruned.some(
          (prev) => prev.length <= cand.length && prev.every((x) => cand.includes(x))
        );
        if (!isSuperset) pruned.push(cand);
        if (pruned.length >= 200) break;
      }
      products = pruned;
    }

    if (products.length > 0) {
      const literalCost = (idxArr) =>
        idxArr.reduce((sum, idx) => sum + (numVars - countBits(primeList[idx].mask)), 0);

      products.sort((a, b) => {
        if (a.length !== b.length) return a.length - b.length;
        return literalCost(a) - literalCost(b);
      });

      products[0].forEach((idx) => selected.push(primeList[idx]));
    }
  }

  return selected;
};

const implicantsToAstAndText = (variables, implicants, mode = 'SOP') => {
  const n = variables.length;

  if (implicants.length === 0) {
    const val = mode === 'SOP' ? 0 : 1;
    return { text: String(val), ast: { type: 'CONST', value: val }, termCount: 0, literalCount: 0 };
  }

  const allDontCare = implicants.some((imp) => imp.mask === (1 << n) - 1);
  if (allDontCare) {
    const val = mode === 'SOP' ? 1 : 0;
    return { text: String(val), ast: { type: 'CONST', value: val }, termCount: 0, literalCount: 0 };
  }

  let totalLiterals = 0;
  const termEntries = implicants.map((imp) => {
    const litNodes = [];
    const litTexts = [];

    for (let i = 0; i < n; i++) {
      const bitPos = n - 1 - i;
      if ((imp.mask >> bitPos) & 1) continue;
      const bit = (imp.val >> bitPos) & 1;
      const vName = variables[i];
      totalLiterals++;

      // SOP: bit 1 -> A, bit 0 -> A'  |  POS: bit 0 -> A, bit 1 -> A'
      const isComplemented = mode === 'SOP' ? bit === 0 : bit === 1;
      if (isComplemented) {
        litNodes.push({ type: 'NOT', children: [{ type: 'VAR', name: vName }] });
        litTexts.push(`${vName}'`);
      } else {
        litNodes.push({ type: 'VAR', name: vName });
        litTexts.push(vName);
      }
    }

    const innerOp = mode === 'SOP' ? 'AND' : 'OR';
    const termAst = litNodes.length === 1 ? litNodes[0] : { type: innerOp, children: litNodes };
    const termText =
      mode === 'SOP'
        ? litTexts.join('·')
        : litTexts.length === 1
        ? litTexts[0]
        : `(${litTexts.join(' + ')})`;

    return { termAst, termText };
  });

  // Sort terms alphabetically for clean, textbook-grade display
  termEntries.sort((a, b) => a.termText.localeCompare(b.termText));

  const outerOp = mode === 'SOP' ? 'OR' : 'AND';
  const ast =
    termEntries.length === 1
      ? termEntries[0].termAst
      : { type: outerOp, children: termEntries.map((t) => t.termAst) };

  const text =
    mode === 'SOP'
      ? termEntries.map((t) => t.termText).join(' + ')
      : termEntries.map((t) => t.termText).join(' · ');

  return {
    text,
    ast,
    termCount: termEntries.length,
    literalCount: totalLiterals,
  };
};

export const minimizeFromMinterms = (variables, minterms, outputLabel = 'F') => {
  const n = variables.length;
  if (n > 6) {
    throw new Error(
      `Boolean minimization supports up to 6 variables (64 truth-table rows). Your expression has ${n} variables.`
    );
  }

  const totalRows = 1 << n;
  const minSet = new Set(minterms);
  const sortedMinterms = [];
  const sortedMaxterms = [];

  for (let i = 0; i < totalRows; i++) {
    if (minSet.has(i)) sortedMinterms.push(i);
    else sortedMaxterms.push(i);
  }

  const sopImplicants = runQuineMcCluskey(n, sortedMinterms);
  const posImplicants = runQuineMcCluskey(n, sortedMaxterms);

  const sop = implicantsToAstAndText(variables, sopImplicants, 'SOP');
  const pos = implicantsToAstAndText(variables, posImplicants, 'POS');

  const varSig = n > 0 ? `(${variables.join(', ')})` : '';
  const cardinalSop = `${outputLabel}${varSig} = Σ(${sortedMinterms.length ? sortedMinterms.join(', ') : '∅'})`;
  const cardinalPos = `${outputLabel}${varSig} = Π(${sortedMaxterms.length ? sortedMaxterms.join(', ') : '∅'})`;

  const isConstant = sortedMinterms.length === 0 || sortedMinterms.length === totalRows;
  const constantValue = sortedMinterms.length === 0 ? 0 : sortedMinterms.length === totalRows ? 1 : null;

  return {
    variables,
    minterms: sortedMinterms,
    maxterms: sortedMaxterms,
    cardinalSop,
    cardinalPos,
    minimizedSop: sop.text,
    minimizedPos: pos.text,
    sopAst: sop.ast,
    posAst: pos.ast,
    sopLiteralCount: sop.literalCount,
    posLiteralCount: pos.literalCount,
    isConstant,
    constantValue,
  };
};

/* ============================================================================
   3. AST -> CLEAN AUTO-LAYOUT LOGIC CIRCUIT BUILDER
   Produces snap-aligned nodes & wires ready for LogicLabCanvas (2/3/4-input).
   ============================================================================ */

const flattenAssociative = (ast) => {
  if (!ast || !ast.children) return ast;
  const children = ast.children.map(flattenAssociative);
  if (ast.type === 'AND' || ast.type === 'OR' || ast.type === 'XOR') {
    const flat = [];
    children.forEach((c) => {
      if (c.type === ast.type) flat.push(...c.children);
      else flat.push(c);
    });
    return { type: ast.type, children: flat };
  }
  return { ...ast, children };
};

export const buildCircuitFromAst = (
  rawAst,
  variables = [],
  { outputLabel = 'F', collapseUniversal = true, initialValues = {} } = {}
) => {
  let ast = flattenAssociative(rawAst);

  // If the entire expression simplifies to a constant (0 or 1) while variables exist,
  // realize it cleanly as A·A' (0) or A+A' (1) so truth table keeps real variables.
  if (ast.type === 'CONST' && variables.length > 0) {
    const v = variables[0];
    ast = {
      type: ast.value === 1 ? 'OR' : 'AND',
      children: [
        { type: 'VAR', name: v },
        { type: 'NOT', children: [{ type: 'VAR', name: v }] },
      ],
    };
  }

  let seq = 1;
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${seq++}`;

  const nodes = [];
  const wires = [];
  const inputNodeByVar = new Map();
  const notNodeByVar = new Map();
  const depthByNodeId = new Map();
  const parentsByNodeId = new Map();

  const registerNode = (node, depth, parentIds = []) => {
    nodes.push(node);
    depthByNodeId.set(node.id, depth);
    parentsByNodeId.set(node.id, parentIds);
    return node.id;
  };

  // 1. Spawn all Input switches in alphabetical order on column 0
  const effectiveVars =
    variables.length > 0
      ? variables
      : ast.type === 'CONST'
      ? [String(ast.value)]
      : [];

  effectiveVars.forEach((vName) => {
    const defaultVal =
      initialValues[vName] !== undefined
        ? initialValues[vName]
        : vName === '1'
        ? 1
        : 0;
    const node = {
      id: uid('in'),
      type: 'INPUT',
      label: vName,
      value: defaultVal,
      x: 50,
      y: 60,
    };
    registerNode(node, 0, []);
    inputNodeByVar.set(vName, node.id);
  });

  const getOrCreateConstNode = (val) => {
    const key = String(val);
    if (inputNodeByVar.has(key)) return inputNodeByVar.get(key);
    const node = {
      id: uid('const'),
      type: 'INPUT',
      label: key,
      value: val ? 1 : 0,
      x: 50,
      y: 60,
    };
    registerNode(node, 0, []);
    inputNodeByVar.set(key, node.id);
    return node.id;
  };

  // Build balanced tree of 2/3/4-input gates for associative operators
  const buildMultiGate = (gateType, sourceIds) => {
    if (sourceIds.length === 1) return sourceIds[0];

    // If > 4 inputs for NAND/NOR/XNOR, combine inner layers with base op then finalize with top gateType
    if (sourceIds.length > 4) {
      const innerType =
        gateType === 'NAND'
          ? 'AND'
          : gateType === 'NOR'
          ? 'OR'
          : gateType === 'XNOR'
          ? 'XOR'
          : gateType;

      const chunkSize = sourceIds.length <= 6 ? Math.ceil(sourceIds.length / 2) : 4;
      const reduced = [];
      for (let i = 0; i < sourceIds.length; i += chunkSize) {
        const slice = sourceIds.slice(i, i + chunkSize);
        reduced.push(slice.length === 1 ? slice[0] : buildMultiGate(innerType, slice));
      }
      return buildMultiGate(gateType, reduced);
    }

    const maxParentDepth = Math.max(...sourceIds.map((id) => depthByNodeId.get(id) || 0));
    const gateNode = {
      id: uid('g'),
      type: gateType,
      inputCount: sourceIds.length,
      x: 0,
      y: 0,
    };
    const gateId = registerNode(gateNode, maxParentDepth + 1, sourceIds);

    sourceIds.forEach((srcId, pinIdx) => {
      wires.push({
        id: uid('w'),
        fromNodeId: srcId,
        toNodeId: gateId,
        toPin: pinIdx,
      });
    });

    return gateId;
  };

  const buildNode = (exprNode) => {
    if (exprNode.type === 'VAR') {
      return inputNodeByVar.get(exprNode.name);
    }

    if (exprNode.type === 'CONST') {
      return getOrCreateConstNode(exprNode.value);
    }

    if (exprNode.type === 'NOT') {
      const child = exprNode.children[0];

      // Double negation cancels cleanly: A'' -> A
      if (child.type === 'NOT') {
        return buildNode(child.children[0]);
      }

      // Share a single NOT gate per complemented variable (keeps canvas super tidy!)
      if (child.type === 'VAR') {
        if (notNodeByVar.has(child.name)) {
          return notNodeByVar.get(child.name);
        }
        const srcId = inputNodeByVar.get(child.name);
        const notGate = { id: uid('not'), type: 'NOT', x: 0, y: 0 };
        const notId = registerNode(notGate, 1, [srcId]);
        wires.push({ id: uid('w'), fromNodeId: srcId, toNodeId: notId, toPin: 0 });
        notNodeByVar.set(child.name, notId);
        return notId;
      }

      // Collapse NOT(AND/OR/XOR) -> NAND/NOR/XNOR when building raw user expressions
      if (collapseUniversal) {
        if (child.type === 'AND') {
          const srcs = child.children.map(buildNode);
          return buildMultiGate('NAND', srcs);
        }
        if (child.type === 'OR') {
          const srcs = child.children.map(buildNode);
          return buildMultiGate('NOR', srcs);
        }
        if (child.type === 'XOR') {
          const srcs = child.children.map(buildNode);
          return buildMultiGate('XNOR', srcs);
        }
      }

      const srcId = buildNode(child);
      const parentDepth = depthByNodeId.get(srcId) || 0;
      const notGate = { id: uid('not'), type: 'NOT', x: 0, y: 0 };
      const notId = registerNode(notGate, parentDepth + 1, [srcId]);
      wires.push({ id: uid('w'), fromNodeId: srcId, toNodeId: notId, toPin: 0 });
      return notId;
    }

    // Binary or n-ary gates: AND, OR, NAND, NOR, XOR, XNOR
    const childSourceIds = exprNode.children.map(buildNode);
    return buildMultiGate(exprNode.type, childSourceIds);
  };

  const finalSrcId = buildNode(ast);
  const maxGateDepth = Math.max(0, ...Array.from(depthByNodeId.values()));

  // Final Output Probe
  const outNode = {
    id: uid('out'),
    type: 'OUTPUT',
    label: (outputLabel || 'F').slice(0, 6),
    x: 0,
    y: 0,
  };
  const outId = registerNode(outNode, maxGateDepth + 1, [finalSrcId]);
  wires.push({ id: uid('w'), fromNodeId: finalSrcId, toNodeId: outId, toPin: 0 });

  // 2. Clean Topological Column Auto-Layout (barycenter vertical ordering)
  const columns = new Map();
  nodes.forEach((n) => {
    const col = depthByNodeId.get(n.id) || 0;
    if (!columns.has(col)) columns.set(col, []);
    columns.get(col).push(n);
  });

  const sortedCols = Array.from(columns.keys()).sort((a, b) => a - b);
  const xStart = 50;
  const xStep = 195;
  const centerY = 260;
  const yCenterById = new Map();

  sortedCols.forEach((colIdx) => {
    const colNodes = columns.get(colIdx);

    // Order column nodes by average Y of their feeding parents to minimize wire crossings
    if (colIdx > 0) {
      colNodes.sort((a, b) => {
        const pa = parentsByNodeId.get(a.id) || [];
        const pb = parentsByNodeId.get(b.id) || [];
        const avgA = pa.length
          ? pa.reduce((s, id) => s + (yCenterById.get(id) ?? centerY), 0) / pa.length
          : centerY;
        const avgB = pb.length
          ? pb.reduce((s, id) => s + (yCenterById.get(id) ?? centerY), 0) / pb.length
          : centerY;
        return avgA - avgB;
      });
    }

    const gap = colIdx === 0 ? 34 : 32;
    const totalHeight =
      colNodes.reduce((sum, n) => sum + getNodeDimensions(n).height, 0) +
      Math.max(0, colNodes.length - 1) * gap;

    let cursorY = Math.round((centerY - totalHeight / 2) / 10) * 10;
    if (cursorY < 30) cursorY = 30;

    colNodes.forEach((n) => {
      const { height } = getNodeDimensions(n);
      n.x = xStart + colIdx * xStep;
      n.y = cursorY;
      yCenterById.set(n.id, n.y + height / 2);
      cursorY += Math.round((height + gap) / 10) * 10;
    });
  });

  const gateCount = nodes.filter((n) => n.type !== 'INPUT' && n.type !== 'OUTPUT').length;
  return { nodes, wires, gateCount };
};

/* ============================================================================
   4. HIGH-LEVEL ENTRY POINTS FOR LOGIC LAB UI
   ============================================================================ */

export const analyzeBooleanExpression = (rawExpr, preferredOutputLabel = 'F') => {
  const { ast, variables, detectedOutputLabel } = parseBooleanExpression(rawExpr);
  const outputLabel = detectedOutputLabel || preferredOutputLabel || 'F';

  if (variables.length > 6) {
    throw new Error(
      `Expression uses ${variables.length} variables (${variables.join(', ')}). Keep it to 6 or fewer variables for auto-generation & minimization.`
    );
  }

  const originalFormatted = formatAstExpression(ast, true);
  const originalCircuit = buildCircuitFromAst(ast, variables, {
    outputLabel,
    collapseUniversal: true,
  });

  // Compute exact truth table minterms for minimization
  const n = variables.length;
  const totalRows = 1 << n;
  const minterms = [];

  for (let mask = 0; mask < totalRows; mask++) {
    const env = {};
    for (let i = 0; i < n; i++) {
      env[variables[i]] = (mask >> (n - 1 - i)) & 1;
    }
    if (evalAst(ast, env) === 1) {
      minterms.push(mask);
    }
  }

  const minResult = minimizeFromMinterms(variables, minterms, outputLabel);

  const sopCircuit = buildCircuitFromAst(minResult.sopAst, variables, {
    outputLabel,
    collapseUniversal: false,
  });

  const posCircuit = buildCircuitFromAst(minResult.posAst, variables, {
    outputLabel,
    collapseUniversal: false,
  });

  return {
    outputLabel,
    variables,
    originalFormatted,
    originalCircuit,
    minResult,
    sopCircuit,
    posCircuit,
  };
};

export const minimizeCanvasCircuit = (nodes = [], wires = [], targetOutputId = null) => {
  const tt = generateTruthTable(nodes, wires);
  if (tt.error) {
    return { error: tt.error };
  }

  const targetOut =
    (targetOutputId && tt.outputs.find((o) => o.id === targetOutputId)) || tt.outputs[0];

  if (!targetOut) {
    return { error: 'No connected Output terminal found on the canvas.' };
  }

  // Check for unconnected pins producing null outputs
  const outIdx = tt.outputs.findIndex((o) => o.id === targetOut.id);
  const hasIncomplete = tt.rows.some((r) => r.outputs[outIdx] === null);
  if (hasIncomplete) {
    return {
      error: `Output "${targetOut.label}" has unconnected gate pins. Wire all inputs before minimizing.`,
    };
  }

  const variables = tt.inputs.map((i) => i.label);
  const initialValues = {};
  nodes
    .filter((n) => n.type === 'INPUT')
    .forEach((n) => {
      initialValues[n.label || 'A'] = n.value ? 1 : 0;
    });

  const currentEval = evaluateCircuit(nodes, wires);
  const currentGateCount = nodes.filter(
    (n) => n.type !== 'INPUT' && n.type !== 'OUTPUT'
  ).length;

  const minResult = minimizeFromMinterms(variables, targetOut.minterms, targetOut.label);

  const sopCircuit = buildCircuitFromAst(minResult.sopAst, variables, {
    outputLabel: targetOut.label,
    collapseUniversal: false,
    initialValues,
  });

  const posCircuit = buildCircuitFromAst(minResult.posAst, variables, {
    outputLabel: targetOut.label,
    collapseUniversal: false,
    initialValues,
  });

  return {
    error: null,
    outputLabel: targetOut.label,
    variables,
    originalFormatted: stripOuterParens(currentEval.nodeExpressions[targetOut.id] || targetOut.expression),
    currentGateCount,
    minResult,
    sopCircuit,
    posCircuit,
  };
};
