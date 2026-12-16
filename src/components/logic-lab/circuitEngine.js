import {
  getNodeInputCount,
  evaluateGateBinary,
  formatGateExpression,
  stripOuterParens,
  SEVEN_SEG_PIN_LABELS,
  decodeSevenSegDigit,
} from './gateDefinitions';

export const buildCanonicalAlgebraic = (inputLabels, indices, mode = 'SOP') => {
  if (!inputLabels.length) return '—';
  if (!indices.length) return mode === 'SOP' ? '0 (Contradiction)' : '1 (Tautology)';

  const n = inputLabels.length;
  const terms = indices.map((idx) => {
    const literals = [];
    for (let i = 0; i < n; i++) {
      const bit = (idx >> (n - 1 - i)) & 1;
      const name = inputLabels[i];
      if (mode === 'SOP') {
        literals.push(bit === 1 ? name : `${name}'`);
      } else {
        literals.push(bit === 0 ? name : `${name}'`);
      }
    }
    return mode === 'SOP' ? literals.join('·') : `(${literals.join(' + ')})`;
  });

  return mode === 'SOP' ? terms.join(' + ') : terms.join(' · ');
};

export const evaluateCircuit = (nodes = [], wires = []) => {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const incomingByNode = new Map();
  nodes.forEach((n) => incomingByNode.set(n.id, []));

  wires.forEach((w) => {
    if (nodeMap.has(w.fromNodeId) && nodeMap.has(w.toNodeId)) {
      const list = incomingByNode.get(w.toNodeId);
      list[w.toPin] = w;
    }
  });

  const nodeValues = {};
  const nodeExpressions = {};
  const sevenSegStates = {};
  const cycleNodeIds = new Set();
  const visiting = new Set();
  const visited = new Set();

  const resolveNode = (nodeId) => {
    if (visited.has(nodeId)) {
      return {
        val: nodeValues[nodeId],
        expr: nodeExpressions[nodeId],
      };
    }

    if (visiting.has(nodeId)) {
      cycleNodeIds.add(nodeId);
      return { val: null, expr: 'LOOP' };
    }

    const node = nodeMap.get(nodeId);
    if (!node) return { val: null, expr: '?' };

    visiting.add(nodeId);

    if (node.type === 'INPUT') {
      const val = node.value ? 1 : 0;
      const expr = (node.label || 'A').trim() || 'A';
      nodeValues[nodeId] = val;
      nodeExpressions[nodeId] = expr;
      visiting.delete(nodeId);
      visited.add(nodeId);
      return { val, expr };
    }

    const inputCount = getNodeInputCount(node);
    const incoming = incomingByNode.get(nodeId) || [];

    if (node.type === 'OUTPUT') {
      const w = incoming[0];
      if (!w) {
        nodeValues[nodeId] = null;
        nodeExpressions[nodeId] = 'Unconnected';
      } else {
        const src = resolveNode(w.fromNodeId);
        if (cycleNodeIds.has(w.fromNodeId)) cycleNodeIds.add(nodeId);
        nodeValues[nodeId] = src.val;
        nodeExpressions[nodeId] = src.expr ? stripOuterParens(src.expr) : '?';
      }
      visiting.delete(nodeId);
      visited.add(nodeId);
      return { val: nodeValues[nodeId], expr: nodeExpressions[nodeId] };
    }

    if (node.type === 'SEVEN_SEG') {
      const segBits = [];
      let partOfCycle = false;
      for (let i = 0; i < 7; i++) {
        const w = incoming[i];
        if (!w) {
          segBits.push(null);
        } else {
          const src = resolveNode(w.fromNodeId);
          if (cycleNodeIds.has(w.fromNodeId) || src.expr === 'LOOP') {
            partOfCycle = true;
          }
          segBits.push(src.val);
        }
      }
      if (partOfCycle) {
        cycleNodeIds.add(nodeId);
        sevenSegStates[nodeId] = [null, null, null, null, null, null, null];
        nodeValues[nodeId] = null;
        nodeExpressions[nodeId] = 'LOOP';
      } else {
        sevenSegStates[nodeId] = segBits;
        const digit = decodeSevenSegDigit(segBits);
        nodeValues[nodeId] = digit;
        const activeList = segBits
          .map((b, idx) => (b === 1 ? SEVEN_SEG_PIN_LABELS[idx] : null))
          .filter(Boolean);
        nodeExpressions[nodeId] =
          activeList.length > 0
            ? `Digit "${digit}" (segments: ${activeList.join(', ')})`
            : 'All segments OFF';
      }
      visiting.delete(nodeId);
      visited.add(nodeId);
      return { val: nodeValues[nodeId], expr: nodeExpressions[nodeId] };
    }

    const pinVals = [];
    const pinExprs = [];
    let partOfCycle = false;

    for (let i = 0; i < inputCount; i++) {
      const w = incoming[i];
      if (!w) {
        pinVals.push(null);
        pinExprs.push('?');
      } else {
        const res = resolveNode(w.fromNodeId);
        if (cycleNodeIds.has(w.fromNodeId) || res.expr === 'LOOP') {
          partOfCycle = true;
        }
        pinVals.push(res.val);
        pinExprs.push(res.expr);
      }
    }

    if (partOfCycle) {
      cycleNodeIds.add(nodeId);
      nodeValues[nodeId] = null;
      nodeExpressions[nodeId] = 'LOOP';
    } else {
      nodeValues[nodeId] = evaluateGateBinary(node.type, pinVals);
      nodeExpressions[nodeId] = formatGateExpression(node.type, pinExprs);
    }

    visiting.delete(nodeId);
    visited.add(nodeId);
    return { val: nodeValues[nodeId], expr: nodeExpressions[nodeId] };
  };

  nodes.forEach((n) => resolveNode(n.id));

  const wireValues = {};
  const wireExpressions = {};
  wires.forEach((w) => {
    wireValues[w.id] = nodeValues[w.fromNodeId] ?? null;
    wireExpressions[w.id] = nodeExpressions[w.fromNodeId]
      ? stripOuterParens(nodeExpressions[w.fromNodeId])
      : '?';
  });

  const outputs = nodes
    .filter((n) => n.type === 'OUTPUT')
    .sort((a, b) => a.y - b.y || a.x - b.x)
    .map((n) => {
      const expr = nodeExpressions[n.id] || 'Unconnected';
      return {
        id: n.id,
        label: n.label || 'F',
        value: nodeValues[n.id] ?? null,
        expression: expr,
        hasUnconnected: expr === 'Unconnected' || expr.includes('?'),
      };
    });

  const hasSevenSeg = nodes.some((n) => n.type === 'SEVEN_SEG');

  const warnings = [];
  if (cycleNodeIds.size > 0) {
    warnings.push(
      'Feedback loop detected! Combinational logic circuits cannot wire an output back into an earlier input.'
    );
  }
  if (outputs.length === 0 && !hasSevenSeg && nodes.length > 0) {
    warnings.push(
      'Add an Output probe (F) and connect your final gate to see the binary output and Boolean expression.'
    );
  } else if (outputs.some((o) => o.hasUnconnected)) {
    warnings.push(
      'One or more gate input pins are unconnected (shown as "?"). Wire every input pin to evaluate.'
    );
  }

  return {
    nodeValues,
    nodeExpressions,
    sevenSegStates,
    wireValues,
    wireExpressions,
    outputs,
    cycleNodeIds,
    hasCycle: cycleNodeIds.size > 0,
    warnings,
  };
};

export const generateTruthTable = (nodes = [], wires = []) => {
  const inputNodes = nodes
    .filter((n) => n.type === 'INPUT')
    .sort((a, b) => (a.label || '').localeCompare(b.label || '', undefined, { numeric: true }));

  const outputNodes = nodes
    .filter((n) => n.type === 'OUTPUT')
    .sort((a, b) => a.y - b.y || a.x - b.x);

  if (inputNodes.length === 0) {
    return { error: 'Add at least 1 Input switch (A, B...) to generate a Truth Table.' };
  }
  if (outputNodes.length === 0) {
    return { error: 'Add at least 1 Output probe (F) to generate a Truth Table.' };
  }
  if (inputNodes.length > 5) {
    return {
      error: `Truth Table supports up to 5 input variables (32 rows). Your circuit currently has ${inputNodes.length} inputs.`,
    };
  }

  const totalRows = 1 << inputNodes.length;
  const rows = [];
  const mintermsByOutput = Object.fromEntries(outputNodes.map((o) => [o.id, []]));
  const maxtermsByOutput = Object.fromEntries(outputNodes.map((o) => [o.id, []]));

  for (let mask = 0; mask < totalRows; mask++) {
    const bits = [];
    const overrideMap = {};
    for (let i = 0; i < inputNodes.length; i++) {
      const bit = (mask >> (inputNodes.length - 1 - i)) & 1;
      bits.push(bit);
      overrideMap[inputNodes[i].id] = bit;
    }

    const simulatedNodes = nodes.map((n) =>
      n.type === 'INPUT' ? { ...n, value: overrideMap[n.id] } : n
    );

    const result = evaluateCircuit(simulatedNodes, wires);
    if (result.hasCycle) {
      return { error: 'Cannot generate Truth Table while a feedback loop exists in the circuit.' };
    }

    const outVals = outputNodes.map((o) => {
      const val = result.nodeValues[o.id];
      if (val === 1) mintermsByOutput[o.id].push(mask);
      else if (val === 0) maxtermsByOutput[o.id].push(mask);
      return val;
    });

    rows.push({ index: mask, inputs: bits, outputs: outVals });
  }

  const finalEval = evaluateCircuit(nodes, wires);
  const inputLabels = inputNodes.map((n) => n.label || 'A');
  const varSig = `(${inputLabels.join(', ')})`;

  const outputSummaries = outputNodes.map((o) => {
    const minterms = mintermsByOutput[o.id];
    const maxterms = maxtermsByOutput[o.id];
    const lbl = o.label || 'F';
    return {
      id: o.id,
      label: lbl,
      expression: finalEval.nodeExpressions[o.id] || '?',
      minterms,
      maxterms,
      cardinalSop: `${lbl}${varSig} = Σ(${minterms.length ? minterms.join(', ') : '∅'})`,
      cardinalPos: `${lbl}${varSig} = Π(${maxterms.length ? maxterms.join(', ') : '∅'})`,
      canonicalSop:
        inputLabels.length <= 4 ? buildCanonicalAlgebraic(inputLabels, minterms, 'SOP') : null,
      canonicalPos:
        inputLabels.length <= 4 ? buildCanonicalAlgebraic(inputLabels, maxterms, 'POS') : null,
    };
  });

  return {
    error: null,
    inputs: inputNodes.map((n) => ({ id: n.id, label: n.label || 'A' })),
    outputs: outputSummaries,
    rows,
  };
};
