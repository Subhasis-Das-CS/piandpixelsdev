import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import PiLogoMark from '../components/PiLogoMark';
import LogicLabCanvas from '../components/logic-lab/LogicLabCanvas';
import SavedCircuitsBar from '../components/portal/SavedCircuitsBar';
import {
  saveLocalDraft,
  loadLocalDraft,
  clearLocalDraft,
} from '../services/logicCircuitsService';
import {
  GATE_TYPES,
  PALETTE_GROUPS,
  supportsMultiInput,
  getNodeInputCount,
  stripOuterParens,
} from '../components/logic-lab/gateDefinitions';
import {
  evaluateCircuit,
  generateTruthTable,
} from '../components/logic-lab/circuitEngine';
import { CIRCUIT_PRESETS } from '../components/logic-lab/circuitPresets';
import { mergeCircuitPresets } from '../components/logic-lab/extraCircuitPresets';
import { exportCircuitPdf } from '../components/logic-lab/exportCircuitPdf';
import {
  analyzeBooleanExpression,
  minimizeCanvasCircuit,
} from '../components/logic-lab/booleanExpressionEngine';
import {
  Play,
  Zap,
  Table2,
  Trash2,
  Undo2,
  Redo2,
  RotateCcw,
  ArrowLeft,
  Copy,
  Check,
  AlertTriangle,
  Sparkles,
  X,
  Plus,
  Cpu,
  GraduationCap,
  FileDown,
  Maximize2,
  Minimize2,
  Wand2,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';

const ALL_PRESETS = mergeCircuitPresets(CIRCUIT_PRESETS);

const PRESET_GROUPS = (() => {
  const groups = [];
  const byCategory = new Map();
  ALL_PRESETS.forEach((p) => {
    const cat = p.category || 'Core Presets';
    if (!byCategory.has(cat)) {
      const entry = { category: cat, items: [] };
      byCategory.set(cat, entry);
      groups.push(entry);
    }
    byCategory.get(cat).items.push(p);
  });
  return groups;
})();

const NEXT_INPUT_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const NEXT_OUTPUT_NAMES = ['F', 'Y', 'Z', 'S', 'C', 'Q'];

const EXPRESSION_EXAMPLES = [
  { label: "A'B + AB' + AB", expr: "A'B + AB' + AB" },
  { label: "A'B'C' + A'B'C + A'BC' + ABC", expr: "A'B'C' + A'B'C + A'BC' + ABC" },
  { label: '(A + B)(A + C)', expr: '(A + B)(A + C)' },
  { label: "(A·B)' + (C·D)'", expr: "(A·B)' + (C·D)'" },
  { label: 'A ⊕ B', expr: 'A ⊕ B' },
];

const QUICK_SYMBOLS = ["'", '·', '+', '⊕', '⊙', '(', ')'];

const cloneGraph = (nodes, wires) => ({
  nodes: nodes.map((n) => ({ ...n })),
  wires: wires.map((w) => ({ ...w })),
});

const LogicLabPage = ({
  onBackHome,
  embeddedInPortal = false,
  uid = null,
  studentName = '',
  classId = '',
  classLabel = '',
  onDirtyChange,
}) => {
  const initialPreset = ALL_PRESETS[0];

  const [fallbackUid, setFallbackUid] = useState(null);
  const effectiveUid = uid || fallbackUid;

  const [nodes, setNodes] = useState(() => cloneGraph(initialPreset.nodes, initialPreset.wires).nodes);
  const [wires, setWires] = useState(() => cloneGraph(initialPreset.nodes, initialPreset.wires).wires);
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);

  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);

  const [liveMode, setLiveMode] = useState(false);
  const [hasRun, setHasRun] = useState(true);
  const [runPulse, setRunPulse] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fitTrigger, setFitTrigger] = useState(0);

  const [truthTableOpen, setTruthTableOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Cloud Saved Circuits & Auto-Draft State
  const [activeCircuitId, setActiveCircuitId] = useState(null);
  const [activeCircuitName, setActiveCircuitName] = useState(initialPreset?.name || '');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [pendingDraft, setPendingDraft] = useState(null);

  // Expression-to-Circuit & Minimizer State
  const [exprOpen, setExprOpen] = useState(true);
  const [exprInput, setExprInput] = useState("A'B + AB' + AB");
  const [exprError, setExprError] = useState('');
  const [minimizerReport, setMinimizerReport] = useState(null);
  const [activeBuiltMode, setActiveBuiltMode] = useState(null);

  // Support cloud saving even when opened standalone outside PortalPage
  useEffect(() => {
    if (uid || !auth) return;
    const unsub = onAuthStateChanged(auth, (u) => {
      setFallbackUid(u?.uid || null);
    });
    return () => unsub();
  }, [uid]);

  useEffect(() => {
    if (!embeddedInPortal) {
      document.title = 'Logic Gate Lab (Interactive Simulator) — Pi & Pixels';
    }
  }, [embeddedInPortal]);

  // Sync unsaved state up to PortalPage tab guard
  useEffect(() => {
    onDirtyChange?.(hasUnsavedChanges);
  }, [hasUnsavedChanges, onDirtyChange]);

  useEffect(() => {
    return () => onDirtyChange?.(false);
  }, [onDirtyChange]);

  // Warn before closing/reloading browser tab with unsaved circuit edits
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  // Check for recoverable local draft on load / sign-in
  useEffect(() => {
    const draft = loadLocalDraft(effectiveUid);
    if (draft && Array.isArray(draft.nodes) && draft.nodes.length > 0) {
      setPendingDraft(draft);
    } else {
      setPendingDraft(null);
    }
  }, [effectiveUid]);

  // Debounced local auto-draft so accidental refreshes never lose unsaved work
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const timer = setTimeout(() => {
      if (nodes.length === 0) {
        clearLocalDraft(effectiveUid);
        return;
      }
      saveLocalDraft(effectiveUid, {
        id: activeCircuitId,
        name: activeCircuitName,
        nodes,
        wires,
        exprInput,
        liveMode,
        savedAt: new Date().toISOString(),
      });
    }, 600);
    return () => clearTimeout(timer);
  }, [
    hasUnsavedChanges,
    effectiveUid,
    activeCircuitId,
    activeCircuitName,
    nodes,
    wires,
    exprInput,
    liveMode,
  ]);

  const pushHistory = useCallback(() => {
    setPast((prev) => [...prev.slice(-29), cloneGraph(nodes, wires)]);
    setFuture([]);
  }, [nodes, wires]);

  const markDirtyIfManual = useCallback(() => {
    if (!liveMode) {
      setHasRun(false);
    }
  }, [liveMode]);

  const applyGeneratedGraph = useCallback(
    (graph, modeTag = null) => {
      pushHistory();
      setNodes(graph.nodes);
      setWires(graph.wires);
      setSelectedNodeId(null);
      setSelectedWireId(null);
      setHasRun(true);
      setActiveBuiltMode(modeTag);
      setHasUnsavedChanges(true);
      setFitTrigger((n) => n + 1);
    },
    [pushHistory]
  );

  const handleBuildFromExpression = (mode = 'original') => {
    setExprError('');
    try {
      const analysis = analyzeBooleanExpression(exprInput);
      setMinimizerReport({
        source: 'expression',
        outputLabel: analysis.outputLabel,
        originalFormatted: analysis.originalFormatted,
        originalGateCount: analysis.originalCircuit.gateCount,
        originalCircuit: analysis.originalCircuit,
        minResult: analysis.minResult,
        sopCircuit: analysis.sopCircuit,
        posCircuit: analysis.posCircuit,
      });

      if (mode === 'sop') {
        applyGeneratedGraph(analysis.sopCircuit, 'sop');
      } else if (mode === 'pos') {
        applyGeneratedGraph(analysis.posCircuit, 'pos');
      } else {
        applyGeneratedGraph(analysis.originalCircuit, 'original');
      }
    } catch (err) {
      setExprError(err.message || 'Could not parse Boolean expression.');
    }
  };

  const handleMinimizeCurrentCanvas = () => {
    setExprOpen(true);
    setExprError('');
    const result = minimizeCanvasCircuit(nodes, wires);
    if (result.error) {
      setExprError(result.error);
      return;
    }

    setExprInput(result.originalFormatted);
    setMinimizerReport({
      source: 'canvas',
      outputLabel: result.outputLabel,
      originalFormatted: result.originalFormatted,
      originalGateCount: result.currentGateCount,
      originalCircuit: cloneGraph(nodes, wires),
      minResult: result.minResult,
      sopCircuit: result.sopCircuit,
      posCircuit: result.posCircuit,
    });
    setActiveBuiltMode('original');
  };

  const handleRunCircuit = () => {
    setHasRun(true);
    setRunPulse(true);
    setTimeout(() => setRunPulse(false), 420);
  };

  const handleUndo = useCallback(() => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [...f.slice(-29), cloneGraph(nodes, wires)]);
    setPast((p) => p.slice(0, -1));
    setNodes(prev.nodes);
    setWires(prev.wires);
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setHasUnsavedChanges(true);
  }, [past, nodes, wires]);

  const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[future.length - 1];
    setPast((p) => [...p.slice(-29), cloneGraph(nodes, wires)]);
    setFuture((f) => f.slice(0, -1));
    setNodes(next.nodes);
    setWires(next.wires);
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setHasUnsavedChanges(true);
  }, [future, nodes, wires]);

  const handleClearCanvas = () => {
    if (nodes.length === 0) return;
    pushHistory();
    setNodes([]);
    setWires([]);
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setHasRun(false);
    setMinimizerReport(null);
    setHasUnsavedChanges(true);
  };

  const handleLoadPreset = (presetId) => {
    const preset = ALL_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    if (
      hasUnsavedChanges &&
      !window.confirm('You have unsaved changes. Load this preset anyway?')
    ) {
      return;
    }
    pushHistory();
    const cloned = cloneGraph(preset.nodes, preset.wires);
    setNodes(cloned.nodes);
    setWires(cloned.wires);
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setMinimizerReport(null);
    setActiveBuiltMode(null);
    setActiveCircuitId(null);
    setActiveCircuitName(preset.name);
    setHasUnsavedChanges(false);
    clearLocalDraft(effectiveUid);
    setPendingDraft(null);
    setHasRun(true);
    setFitTrigger((n) => n + 1);
  };

  // Cloud Circuit Save / Load / New / Draft Handlers
  const getCircuitSnapshot = useCallback(
    () => ({
      circuitState: {
        nodes: nodes.map((n) => ({ ...n })),
        wires: wires.map((w) => ({ ...w })),
        exprInput,
        liveMode,
        classId: classId || '',
      },
      gateCount: nodes.filter((n) => n.type !== 'INPUT' && n.type !== 'OUTPUT').length,
      wireCount: wires.length,
    }),
    [nodes, wires, exprInput, liveMode, classId]
  );

  const handleCircuitLoaded = useCallback(
    ({ id, name, circuitState }) => {
      const loadedNodes = Array.isArray(circuitState?.nodes)
        ? circuitState.nodes.map((n) => ({ ...n }))
        : [];
      const loadedWires = Array.isArray(circuitState?.wires)
        ? circuitState.wires.map((w) => ({ ...w }))
        : [];

      pushHistory();
      setNodes(loadedNodes);
      setWires(loadedWires);
      if (typeof circuitState?.exprInput === 'string') {
        setExprInput(circuitState.exprInput);
      }
      if (typeof circuitState?.liveMode === 'boolean') {
        setLiveMode(circuitState.liveMode);
      }
      setSelectedNodeId(null);
      setSelectedWireId(null);
      setMinimizerReport(null);
      setActiveBuiltMode(null);
      setHasRun(true);
      setActiveCircuitId(id);
      setActiveCircuitName(name);
      setHasUnsavedChanges(false);
      clearLocalDraft(effectiveUid);
      setPendingDraft(null);
      setFitTrigger((n) => n + 1);
    },
    [pushHistory, effectiveUid]
  );

  const handleCircuitSaved = useCallback(
    ({ id, name }) => {
      setActiveCircuitId(id);
      setActiveCircuitName(name);
      setHasUnsavedChanges(false);
      clearLocalDraft(effectiveUid);
      setPendingDraft(null);
    },
    [effectiveUid]
  );

  const handleNewCircuit = useCallback(() => {
    pushHistory();
    setNodes([]);
    setWires([]);
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setMinimizerReport(null);
    setActiveBuiltMode(null);
    setHasRun(false);
    setActiveCircuitId(null);
    setActiveCircuitName('');
    setHasUnsavedChanges(false);
    clearLocalDraft(effectiveUid);
    setPendingDraft(null);
  }, [pushHistory, effectiveUid]);

  const handleRestoreDraft = () => {
    if (!pendingDraft) return;
    pushHistory();
    setNodes(pendingDraft.nodes.map((n) => ({ ...n })));
    setWires((pendingDraft.wires || []).map((w) => ({ ...w })));
    if (typeof pendingDraft.exprInput === 'string') {
      setExprInput(pendingDraft.exprInput);
    }
    if (typeof pendingDraft.liveMode === 'boolean') {
      setLiveMode(pendingDraft.liveMode);
    }
    setActiveCircuitId(pendingDraft.id || null);
    setActiveCircuitName(pendingDraft.name || '');
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setMinimizerReport(null);
    setActiveBuiltMode(null);
    setHasRun(true);
    setHasUnsavedChanges(true);
    setPendingDraft(null);
    setFitTrigger((n) => n + 1);
  };

  const handleDiscardDraft = () => {
    clearLocalDraft(effectiveUid);
    setPendingDraft(null);
  };

  const handleAddComponent = (type) => {
    pushHistory();
    const existingCount = nodes.length;
    const sameTypeCount = nodes.filter((n) => n.type === type).length;

    let label = undefined;
    let x = 260 + (sameTypeCount % 4) * 90;
    let y = 70 + ((existingCount * 58) % 340);

    if (type === 'INPUT') {
      const used = new Set(nodes.filter((n) => n.type === 'INPUT').map((n) => n.label));
      label = NEXT_INPUT_LETTERS.find((l) => !used.has(l)) || `X${sameTypeCount + 1}`;
      x = 50;
      y = 60 + (sameTypeCount % 6) * 70;
    } else if (type === 'OUTPUT') {
      const used = new Set(nodes.filter((n) => n.type === 'OUTPUT').map((n) => n.label));
      label = NEXT_OUTPUT_NAMES.find((l) => !used.has(l)) || `F${sameTypeCount + 1}`;
      x = 730;
      y = 90 + (sameTypeCount % 5) * 85;
    } else if (type === 'SEVEN_SEG') {
      label = sameTypeCount === 0 ? '7-SEG' : `DSP${sameTypeCount + 1}`;
      x = 740;
      y = 120 + (sameTypeCount % 3) * 190;
    }

    const newNode = {
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      label,
      value: type === 'INPUT' ? 0 : undefined,
      inputCount: supportsMultiInput(type) ? 2 : undefined,
      x,
      y,
    };

    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
    setSelectedWireId(null);
    setHasUnsavedChanges(true);
    markDirtyIfManual();
  };

  const handleDuplicateSelected = useCallback(() => {
    const target = nodes.find((n) => n.id === selectedNodeId);
    if (!target) return;
    pushHistory();

    let nextLabel = target.label;
    if (target.type === 'INPUT') {
      const used = new Set(nodes.filter((n) => n.type === 'INPUT').map((n) => n.label));
      nextLabel = NEXT_INPUT_LETTERS.find((l) => !used.has(l)) || `X${nodes.length + 1}`;
    } else if (target.type === 'OUTPUT') {
      const used = new Set(nodes.filter((n) => n.type === 'OUTPUT').map((n) => n.label));
      nextLabel = NEXT_OUTPUT_NAMES.find((l) => !used.has(l)) || `F${nodes.length + 1}`;
    }

    const clone = {
      ...target,
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: nextLabel,
      x: target.x + 40,
      y: target.y + 40,
    };
    setNodes((prev) => [...prev, clone]);
    setSelectedNodeId(clone.id);
    setHasUnsavedChanges(true);
    markDirtyIfManual();
  }, [nodes, selectedNodeId, pushHistory, markDirtyIfManual]);

  const handleChangeGateInputs = (nodeId, nextCount) => {
    pushHistory();
    setNodes((prev) =>
      prev.map((n) => (n.id === nodeId ? { ...n, inputCount: nextCount } : n))
    );
    setWires((prev) =>
      prev.filter((w) => !(w.toNodeId === nodeId && w.toPin >= nextCount))
    );
    setHasUnsavedChanges(true);
    markDirtyIfManual();
  };

  const handleMoveNode = useCallback((nodeId, x, y) => {
    setNodes((prev) => prev.map((n) => (n.id === nodeId ? { ...n, x, y } : n)));
    setHasUnsavedChanges(true);
  }, []);

  const handleToggleInput = useCallback(
    (nodeId) => {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === nodeId && n.type === 'INPUT' ? { ...n, value: n.value ? 0 : 1 } : n
        )
      );
      if (!liveMode) {
        setHasRun(false);
      }
    },
    [liveMode]
  );

  const handleApplyTruthTableRow = (inputDefs, bitRow) => {
    const valById = Object.fromEntries(inputDefs.map((inp, idx) => [inp.id, bitRow[idx]]));
    setNodes((prev) =>
      prev.map((n) =>
        n.type === 'INPUT' && valById[n.id] !== undefined
          ? { ...n, value: valById[n.id] }
          : n
      )
    );
    setHasRun(true);
    setTruthTableOpen(false);
  };

  const handleConnectWire = useCallback(
    (fromNodeId, toNodeId, toPin) => {
      pushHistory();
      setWires((prev) => {
        const filtered = prev.filter(
          (w) => !(w.toNodeId === toNodeId && w.toPin === toPin)
        );
        return [
          ...filtered,
          {
            id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            fromNodeId,
            toNodeId,
            toPin,
          },
        ];
      });
      setHasUnsavedChanges(true);
      markDirtyIfManual();
    },
    [pushHistory, markDirtyIfManual]
  );

  const handleDeleteSelected = useCallback(() => {
    if (selectedNodeId) {
      pushHistory();
      setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId));
      setWires((prev) =>
        prev.filter(
          (w) => w.fromNodeId !== selectedNodeId && w.toNodeId !== selectedNodeId
        )
      );
      setSelectedNodeId(null);
      setHasUnsavedChanges(true);
      markDirtyIfManual();
    } else if (selectedWireId) {
      pushHistory();
      setWires((prev) => prev.filter((w) => w.id !== selectedWireId));
      setSelectedWireId(null);
      setHasUnsavedChanges(true);
      markDirtyIfManual();
    }
  }, [selectedNodeId, selectedWireId, pushHistory, markDirtyIfManual]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
        return;
      }

      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
        return;
      }
      if ((mod && e.key.toLowerCase() === 'y') || (mod && e.shiftKey && e.key.toLowerCase() === 'z')) {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (mod && e.key.toLowerCase() === 'd' && selectedNodeId) {
        e.preventDefault();
        handleDuplicateSelected();
        return;
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId || selectedWireId) {
          e.preventDefault();
          handleDeleteSelected();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isFullscreen,
    selectedNodeId,
    selectedWireId,
    handleUndo,
    handleRedo,
    handleDuplicateSelected,
    handleDeleteSelected,
  ]);

  const handleRenameNode = (nodeId, nextLabel) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId ? { ...n, label: nextLabel.slice(0, 6) } : n
      )
    );
    setHasUnsavedChanges(true);
  };

  const handleCopyExpr = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleExportPdf = () => {
    setHasRun(true);
    exportCircuitPdf({
      nodes,
      wires,
      studentName,
      classLabel,
    });
  };

  const evaluation = useMemo(() => evaluateCircuit(nodes, wires), [nodes, wires]);
  const showResults = liveMode || hasRun;

  const truthTableData = useMemo(() => {
    if (!truthTableOpen) return null;
    return generateTruthTable(nodes, wires);
  }, [truthTableOpen, nodes, wires]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || null;
  const selectedWire = wires.find((w) => w.id === selectedWireId) || null;
  const inputSwitches = nodes
    .filter((n) => n.type === 'INPUT')
    .sort((a, b) => (a.label || '').localeCompare(b.label || '', undefined, { numeric: true }));

  return (
    <div
      className={`${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-slate-100 overflow-y-auto p-3 sm:p-4'
          : embeddedInPortal
          ? ''
          : 'min-h-screen bg-slate-100'
      } text-gray-900 font-sans flex flex-col`}
    >
      {!embeddedInPortal && !isFullscreen && (
        <header className="sticky top-0 z-30 bg-slate-950 text-white border-b border-slate-800 shadow-md">
          <div className="max-w-[1780px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
                <PiLogoMark className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="font-extrabold text-sm sm:text-base leading-none truncate">
                  Pi &amp; Pixels <span className="text-sky-400">Logic Gate Lab</span>
                </p>
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5 hidden sm:block">
                  Interactive Boolean Circuit Simulator &amp; Minimizer
                </p>
              </div>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#/portal"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-sky-200 transition-colors"
              >
                <GraduationCap className="h-3.5 w-3.5" /> Student Portal
              </a>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Home
              </button>
            </div>
          </div>
        </header>
      )}

      <div
        className={
          embeddedInPortal || isFullscreen
            ? 'w-full space-y-3.5'
            : 'max-w-[1780px] w-full mx-auto flex-1 p-3 sm:p-5 lg:px-6 space-y-4'
        }
      >
        {/* Cloud Saved Circuits Bar (Signed-In) or Sign-In Prompt (Public Standalone) */}
        {effectiveUid ? (
          <SavedCircuitsBar
            uid={effectiveUid}
            activeCircuitId={activeCircuitId}
            activeCircuitName={activeCircuitName}
            hasUnsavedChanges={hasUnsavedChanges}
            getCircuitSnapshot={getCircuitSnapshot}
            onCircuitLoaded={handleCircuitLoaded}
            onCircuitSaved={handleCircuitSaved}
            onNewCircuit={handleNewCircuit}
          />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white text-xs">
            <span className="flex items-center gap-2 text-slate-200 font-semibold">
              <Cpu className="h-4 w-4 text-sky-400 shrink-0" />
              Sign in to the Student Portal to save your named circuits and continue them anytime on phone or laptop.
            </span>
            <a
              href="#/portal"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold shrink-0"
            >
              <GraduationCap className="h-3.5 w-3.5" /> Sign In to Save
            </a>
          </div>
        )}

        {/* Recoverable Unsaved Local Draft Banner */}
        {pendingDraft && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
            <span className="flex items-center gap-2 font-semibold">
              <RotateCcw className="h-4 w-4 text-amber-600 shrink-0" />
              Unsaved local draft found
              {pendingDraft.name ? (
                <>
                  {' '}for <strong>&ldquo;{pendingDraft.name}&rdquo;</strong>
                </>
              ) : null}{' '}
              ({pendingDraft.nodes.length} components).
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRestoreDraft}
                className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold"
              >
                Restore Draft
              </button>
              <button
                type="button"
                onClick={handleDiscardDraft}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold"
              >
                Discard
              </button>
            </div>
          </div>
        )}

        {/* Main Control Toolbar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-3 sm:p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRunCircuit}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold shadow-sm transition-all ${
                !showResults
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white ring-2 ring-emerald-300 ring-offset-1'
                  : 'bg-blue-700 hover:bg-blue-800 text-white'
              } ${runPulse ? 'scale-95' : ''}`}
            >
              <Play className="h-4 w-4 fill-current" />
              {showResults ? 'Run Circuit' : 'Run (Updated)'}
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !liveMode;
                setLiveMode(next);
                if (next) setHasRun(true);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                liveMode
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
              title="Auto-evaluate whenever inputs or wires change"
            >
              <Zap
                className={`h-3.5 w-3.5 ${
                  liveMode ? 'text-emerald-600 fill-emerald-600' : 'text-gray-500'
                }`}
              />
              Auto-Run: {liveMode ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={() => setExprOpen((o) => !o)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-colors ${
                exprOpen
                  ? 'bg-blue-700 border-blue-700 text-white shadow-xs'
                  : 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
              }`}
              title="Type a Boolean expression to auto-generate & minimize its circuit"
            >
              <Wand2 className="h-3.5 w-3.5" /> Expr → Circuit
            </button>

            <button
              type="button"
              onClick={handleMinimizeCurrentCanvas}
              disabled={nodes.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-extrabold transition-colors disabled:opacity-40"
              title="Minimize the circuit currently on the canvas using Quine-McCluskey"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Minimize Canvas
            </button>

            <button
              type="button"
              onClick={() => setTruthTableOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-extrabold transition-colors"
            >
              <Table2 className="h-4 w-4" /> Truth Table
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              disabled={nodes.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs transition-colors disabled:opacity-40"
              title="Export Vector Diagram, Boolean Expressions, Cardinal SOP/POS & Truth Table as PDF"
            >
              <FileDown className="h-4 w-4 text-sky-300" /> Export PDF
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Grouped Preset Selector (Unioned Core + Extended Combinational Library) */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              <select
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    handleLoadPreset(e.target.value);
                    e.target.value = '';
                  }
                }}
                aria-label="Load preset circuit"
                className="bg-transparent text-xs font-extrabold text-amber-950 outline-none cursor-pointer pr-1 max-w-[230px]"
              >
                <option value="">Load Preset ({ALL_PRESETS.length})...</option>
                {PRESET_GROUPS.map((grp) => (
                  <optgroup key={grp.category} label={grp.category}>
                    {grp.items.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={past.length === 0}
              onClick={handleUndo}
              className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40"
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
            >
              <Undo2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              disabled={future.length === 0}
              onClick={handleRedo}
              className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40"
              title="Redo (Ctrl+Y)"
              aria-label="Redo"
            >
              <Redo2 className="h-4 w-4" />
            </button>

            {(selectedNodeId || selectedWireId) && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            )}

            <button
              type="button"
              onClick={handleClearCanvas}
              disabled={nodes.length === 0}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-rose-50 hover:text-rose-700 text-xs font-bold text-gray-600 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Clear
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                isFullscreen
                  ? 'bg-blue-700 border-blue-700 text-white'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
              title={isFullscreen ? 'Exit Classroom Fullscreen (Esc)' : 'Classroom Fullscreen Mode'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" /> Exit
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" /> Expand
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expression -> Circuit Auto-Builder & Quine-McCluskey Minimizer Strip (Light Theme) */}
        {exprOpen && (
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <Wand2 className="h-4 w-4 text-blue-700" />
                </span>
                <div>
                  <h2 className="text-xs sm:text-sm font-extrabold text-gray-900 leading-tight">
                    Boolean Expression → Auto Circuit &amp; Exact Minimizer (SOP / POS)
                  </h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Supports{' '}
                    <code className="px-1 py-0.5 rounded bg-gray-100 text-blue-800 font-semibold">
                      A&apos;B + CD
                    </code>
                    ,{' '}
                    <code className="px-1 py-0.5 rounded bg-gray-100 text-blue-800 font-semibold">
                      (A+B)(A+C)
                    </code>
                    , operators{' '}
                    <code className="px-1 py-0.5 rounded bg-gray-100 text-gray-800 font-semibold">
                      &apos; ! ~ · * + ^ ⊕ ⊙
                    </code>{' '}
                    or keywords{' '}
                    <code className="px-1 py-0.5 rounded bg-gray-100 text-gray-800 font-semibold">
                      AND OR NOT NAND NOR XOR
                    </code>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExprOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                title="Hide Expression Bar"
                aria-label="Hide Expression Bar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleBuildFromExpression('original');
              }}
              className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5"
            >
              <div className="flex-1 flex items-center gap-2 bg-gray-50 border border-gray-300 focus-within:bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 rounded-xl px-3 py-1.5 transition-all">
                <span className="font-mono text-xs sm:text-sm font-extrabold text-blue-700 shrink-0">
                  F =
                </span>
                <input
                  type="text"
                  value={exprInput}
                  onChange={(e) => {
                    setExprInput(e.target.value);
                    if (exprError) setExprError('');
                  }}
                  placeholder="e.g. A'B + AB' + AB  or  (A + B') · (C + D)"
                  className="w-full bg-transparent font-mono text-xs sm:text-sm font-bold text-gray-900 placeholder-gray-400 outline-none py-1"
                />
                <div className="hidden sm:flex items-center gap-1 shrink-0">
                  {QUICK_SYMBOLS.map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => setExprInput((prev) => `${prev}${sym}`)}
                      className="h-7 min-w-[26px] px-1.5 rounded-lg bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800 text-gray-700 font-mono text-xs font-extrabold border border-gray-200 shadow-2xs transition-colors"
                      title={`Insert ${sym}`}
                    >
                      {sym}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold shadow-xs transition-colors"
                >
                  <Cpu className="h-3.5 w-3.5" /> Build Circuit
                </button>
                <button
                  type="button"
                  onClick={() => handleBuildFromExpression('sop')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Minimize &amp; Build
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-gray-500 font-bold mr-1">Try:</span>
              {EXPRESSION_EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => {
                    setExprInput(ex.expr);
                    setExprError('');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-800 border border-gray-200 font-mono text-gray-700 font-semibold transition-colors"
                >
                  {ex.label}
                </button>
              ))}
            </div>

            {exprError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                <span>{exprError}</span>
              </div>
            )}

            {minimizerReport && (
              <div className="rounded-xl bg-slate-50 border border-gray-200 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-gray-600 font-semibold">
                      Original ({minimizerReport.originalGateCount} gates):{' '}
                      <strong className="text-gray-900">{minimizerReport.originalFormatted}</strong>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-emerald-600 hidden sm:inline shrink-0" />
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-extrabold">
                      Minimized SOP ({minimizerReport.sopCircuit.gateCount} gates):{' '}
                      {minimizerReport.outputLabel} = {minimizerReport.minResult.minimizedSop}
                    </span>
                  </div>

                  {minimizerReport.originalGateCount > minimizerReport.sopCircuit.gateCount && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10.5px] font-extrabold uppercase tracking-wide">
                      Saved {minimizerReport.originalGateCount - minimizerReport.sopCircuit.gateCount}{' '}
                      {minimizerReport.originalGateCount - minimizerReport.sopCircuit.gateCount === 1
                        ? 'Gate'
                        : 'Gates'}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-gray-200/80 text-[11.5px] font-mono">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-gray-700">
                    <span>
                      <strong className="text-blue-800">Min POS:</strong> {minimizerReport.outputLabel} ={' '}
                      <strong className="text-gray-900">{minimizerReport.minResult.minimizedPos}</strong>{' '}
                      <span className="text-gray-500">({minimizerReport.posCircuit.gateCount} gates)</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/80">
                      {minimizerReport.minResult.cardinalSop}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-800 font-bold border border-rose-200/80">
                      {minimizerReport.minResult.cardinalPos}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 font-sans">
                    <button
                      type="button"
                      onClick={() =>
                        applyGeneratedGraph(minimizerReport.originalCircuit, 'original')
                      }
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition-colors ${
                        activeBuiltMode === 'original'
                          ? 'bg-blue-700 border-blue-700 text-white shadow-2xs'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Show Original
                    </button>
                    <button
                      type="button"
                      onClick={() => applyGeneratedGraph(minimizerReport.sopCircuit, 'sop')}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition-colors ${
                        activeBuiltMode === 'sop'
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs'
                          : 'bg-white border-emerald-200 text-emerald-800 hover:bg-emerald-50'
                      }`}
                    >
                      Build Minimized SOP
                    </button>
                    <button
                      type="button"
                      onClick={() => applyGeneratedGraph(minimizerReport.posCircuit, 'pos')}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition-colors ${
                        activeBuiltMode === 'pos'
                          ? 'bg-rose-600 border-rose-600 text-white shadow-2xs'
                          : 'bg-white border-rose-200 text-rose-800 hover:bg-rose-50'
                      }`}
                    >
                      Build Minimized POS
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3-Column Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <aside className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-3.5 shadow-sm space-y-3.5">
            <div className="flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <Cpu className="h-4 w-4 text-blue-700" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-800">
                Components
              </h2>
            </div>

            {PALETTE_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                  {group.title}
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
                  {group.items.map((type) => {
                    const meta = GATE_TYPES[type];
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleAddComponent(type)}
                        title={meta.desc}
                        className="group w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-blue-50 hover:border-blue-300 text-left transition-all"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-6 w-6 rounded-lg flex items-center justify-center text-[10px] font-black text-white shrink-0"
                            style={{ backgroundColor: meta.accent }}
                          >
                            {meta.symbol || (type === 'INPUT' ? '0/1' : 'LED')}
                          </span>
                          <span className="text-xs font-extrabold text-gray-800 group-hover:text-blue-900 truncate">
                            {meta.label}
                          </span>
                        </div>
                        <Plus className="h-3.5 w-3.5 text-gray-400 group-hover:text-blue-700 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </aside>

          <div className="lg:col-span-7 space-y-2.5">
            <LogicLabCanvas
              nodes={nodes}
              wires={wires}
              evaluation={evaluation}
              showResults={showResults}
              selectedNodeId={selectedNodeId}
              selectedWireId={selectedWireId}
              isFullscreen={isFullscreen}
              onToggleFullscreen={() => setIsFullscreen((f) => !f)}
              onSelectNode={setSelectedNodeId}
              onSelectWire={setSelectedWireId}
              onMoveNode={handleMoveNode}
              onToggleInput={handleToggleInput}
              onConnectWire={handleConnectWire}
              fitTrigger={fitTrigger}
            />

            <div className="bg-white rounded-xl border border-gray-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-gray-600">
              <span>
                <strong className="text-blue-800">Wire:</strong> Click/drag{' '}
                <span className="text-blue-600 font-extrabold">right pin</span> →{' '}
                <span className="text-emerald-700 font-extrabold">left pin</span>
              </span>
              <span>
                <strong className="text-blue-800">3/4 Inputs:</strong> Select any gate → choose pin count on right
              </span>
              <span>
                <strong className="text-blue-800">Export PDF:</strong> Diagram + Expression + Σ/Π + Truth Table
              </span>
            </div>
          </div>

          <aside className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3.5">
              <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
                <h2 className="text-sm font-extrabold text-gray-900">
                  Final Output &amp; Expression
                </h2>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    showResults
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {showResults ? 'Simulated' : 'Click Run'}
                </span>
              </div>

              {evaluation.warnings.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold space-y-1">
                  {evaluation.warnings.map((w, idx) => (
                    <p key={idx} className="flex items-start gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </p>
                  ))}
                </div>
              )}

              {inputSwitches.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                    Active Inputs (Click to Toggle)
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                    {inputSwitches.map((inp) => (
                      <button
                        key={inp.id}
                        type="button"
                        onClick={() => handleToggleInput(inp.id)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold border transition-all ${
                          inp.value
                            ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                        }`}
                      >
                        {inp.label || 'A'} = {inp.value ? 1 : 0}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {evaluation.outputs.length === 0 ? (
                <p className="text-xs text-gray-500 py-4 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  Add an <strong>Output</strong> probe and wire your final gate to it.
                </p>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {evaluation.outputs.map((out) => {
                    const displayVal = showResults ? out.value : null;
                    const exprFull = `${out.label} = ${out.expression}`;

                    return (
                      <div
                        key={out.id}
                        className={`rounded-xl border p-3.5 space-y-2.5 transition-all ${
                          displayVal === 1
                            ? 'bg-emerald-50/70 border-emerald-300'
                            : 'bg-slate-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                              Output Terminal
                            </p>
                            <p className="text-base font-black text-gray-900 font-mono">
                              {out.label}
                            </p>
                          </div>

                          <div
                            className={`h-12 w-12 rounded-xl flex flex-col items-center justify-center font-mono font-black shadow-sm ${
                              displayVal === 1
                                ? 'bg-emerald-600 text-white'
                                : displayVal === 0
                                ? 'bg-slate-900 text-slate-200'
                                : 'bg-gray-200 text-gray-500'
                            }`}
                          >
                            <span className="text-xl leading-none">
                              {displayVal === null ? '—' : displayVal}
                            </span>
                            <span className="text-[8px] font-bold uppercase tracking-wider opacity-80 mt-0.5">
                              {displayVal === 1 ? 'HIGH' : displayVal === 0 ? 'LOW' : 'WAIT'}
                            </span>
                          </div>
                        </div>

                        <div className="rounded-lg bg-slate-950 text-sky-300 px-3 py-2 font-mono text-xs sm:text-sm font-bold flex items-center justify-between gap-2 overflow-x-auto">
                          <span className="break-all">{exprFull}</span>
                          <button
                            type="button"
                            onClick={() => handleCopyExpr(out.id, exprFull)}
                            className="p-1 rounded bg-white/10 hover:bg-white/20 text-white shrink-0"
                            title="Copy Boolean expression"
                          >
                            {copiedId === out.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                Selected Element Inspector
              </h3>

              {selectedNode ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-blue-900">
                      {GATE_TYPES[selectedNode.type]?.label || selectedNode.type}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleDuplicateSelected}
                        className="text-xs font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
                        title="Duplicate (Ctrl+D)"
                      >
                        <Copy className="h-3.5 w-3.5" /> Clone
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteSelected}
                        className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>

                  {supportsMultiInput(selectedNode.type) && (
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold text-gray-500">
                        Input Pins (Great for 3 &amp; 4-variable K-Maps)
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[2, 3, 4].map((cnt) => {
                          const active = getNodeInputCount(selectedNode) === cnt;
                          return (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() => handleChangeGateInputs(selectedNode.id, cnt)}
                              className={`py-1.5 rounded-lg text-xs font-extrabold border transition-colors ${
                                active
                                  ? 'bg-blue-700 text-white border-blue-700 shadow-xs'
                                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-blue-50'
                              }`}
                            >
                              {cnt} Inputs
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {(selectedNode.type === 'INPUT' ||
                    selectedNode.type === 'OUTPUT' ||
                    selectedNode.type === 'SEVEN_SEG') && (
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">
                        Rename Label (e.g. A, B, Cin, Sum)
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={selectedNode.label || ''}
                        onChange={(e) => handleRenameNode(selectedNode.id, e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-300 font-mono text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  )}

                  {selectedNode.type === 'INPUT' && (
                    <button
                      type="button"
                      onClick={() => handleToggleInput(selectedNode.id)}
                      className="w-full py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-extrabold"
                    >
                      Toggle Value ({selectedNode.value ? '1 → 0' : '0 → 1'})
                    </button>
                  )}

                  <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs space-y-1">
                    <p className="text-gray-500 font-bold">
                      {selectedNode.type === 'SEVEN_SEG'
                        ? 'Active Display Readout:'
                        : 'Expression at Output Pin:'}
                    </p>
                    <p className="font-mono font-extrabold text-gray-900 break-all">
                      {stripOuterParens(evaluation.nodeExpressions[selectedNode.id] || '?')}
                    </p>
                    {showResults &&
                      selectedNode.type !== 'SEVEN_SEG' &&
                      evaluation.nodeValues[selectedNode.id] !== null && (
                        <p className="font-mono text-[11px] font-bold text-emerald-700">
                          Current Binary Value: {evaluation.nodeValues[selectedNode.id]}
                        </p>
                      )}
                  </div>
                </div>
              ) : selectedWire ? (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-blue-900">Connection Wire</span>
                    <button
                      type="button"
                      onClick={handleDeleteSelected}
                      className="font-bold text-rose-600 hover:underline inline-flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Disconnect
                    </button>
                  </div>
                  <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 font-mono font-bold text-gray-800 break-all">
                    Signal: {evaluation.wireExpressions[selectedWire.id] || '?'}
                    {showResults && evaluation.wireValues[selectedWire.id] !== null
                      ? ` = ${evaluation.wireValues[selectedWire.id]}`
                      : ''}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500 leading-relaxed">
                  Click any gate to adjust <strong>2 / 3 / 4 input pins</strong>, clone, inspect intermediate expressions, or delete.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Truth Table + Cardinals Modal */}
      {truthTableOpen && truthTableData && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setTruthTableOpen(false)}
        >
          <div
            className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-slate-950 text-white flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <Table2 className="h-4 w-4 text-sky-400" />
                  Truth Table, Cardinals (Σ / Π) &amp; Canonical Forms
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Click any row below to load those binary inputs directly onto your circuit
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold"
                >
                  <FileDown className="h-3.5 w-3.5" /> Export PDF
                </button>
                <button
                  type="button"
                  onClick={() => setTruthTableOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {truthTableData.error ? (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-bold flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                  {truthTableData.error}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-3">
                    {truthTableData.outputs.map((out) => (
                      <div
                        key={out.id}
                        className="p-3.5 rounded-xl bg-slate-50 border border-gray-200 space-y-1.5"
                      >
                        <p className="text-xs sm:text-sm font-extrabold text-blue-900 font-mono">
                          {out.label} = {stripOuterParens(out.expression)}
                        </p>
                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono">
                          <span className="text-emerald-800 font-extrabold">
                            Cardinal SOP: {out.cardinalSop}
                          </span>
                          <span className="text-rose-800 font-extrabold">
                            Cardinal POS: {out.cardinalPos}
                          </span>
                        </div>
                        {out.canonicalSop && (
                          <p className="text-[11px] font-mono text-gray-700 break-words">
                            <strong className="text-blue-800">Canonical SOP:</strong> {out.label} = {out.canonicalSop}
                          </p>
                        )}
                        {out.canonicalPos && (
                          <p className="text-[11px] font-mono text-gray-700 break-words">
                            <strong className="text-blue-800">Canonical POS:</strong> {out.label} = {out.canonicalPos}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200 text-xs sm:text-sm font-mono text-center">
                      <thead className="bg-blue-50 text-blue-900">
                        <tr>
                          <th className="px-3 py-2.5 font-extrabold text-gray-500">#</th>
                          {truthTableData.inputs.map((inp) => (
                            <th key={inp.id} className="px-3 py-2.5 font-extrabold">
                              {inp.label}
                            </th>
                          ))}
                          {truthTableData.outputs.map((out) => (
                            <th
                              key={out.id}
                              className="px-3 py-2.5 font-extrabold bg-emerald-50 text-emerald-900 border-l border-emerald-200"
                            >
                              {out.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {truthTableData.rows.map((row) => (
                          <tr
                            key={row.index}
                            onClick={() => handleApplyTruthTableRow(truthTableData.inputs, row.inputs)}
                            title="Click to test these input values on the canvas"
                            className="hover:bg-blue-50/70 cursor-pointer transition-colors"
                          >
                            <td className="px-3 py-2 text-gray-400 font-bold">{row.index}</td>
                            {row.inputs.map((bit, i) => (
                              <td
                                key={i}
                                className={`px-3 py-2 font-bold ${
                                  bit === 1 ? 'text-blue-700' : 'text-gray-500'
                                }`}
                              >
                                {bit}
                              </td>
                            ))}
                            {row.outputs.map((bit, i) => (
                              <td
                                key={i}
                                className={`px-3 py-2 font-black border-l border-gray-100 ${
                                  bit === 1
                                    ? 'bg-emerald-50/70 text-emerald-700'
                                    : bit === 0
                                    ? 'text-gray-700'
                                    : 'text-amber-600'
                                }`}
                              >
                                {bit === null ? '?' : bit}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogicLabPage;