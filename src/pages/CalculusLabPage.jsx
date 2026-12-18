import { useState, useMemo, useEffect, useRef } from 'react';
import CalculusCanvas from '../components/calculus/CalculusCanvas';
import MathText from '../components/MathText';
import MathBlock from '../components/MathBlock';
import PiLogoMark from '../components/PiLogoMark';
import {
  CALCULUS_PRESETS,
  parseCalculusFunction,
  buildDifferentiationSteps,
  inspectDifferentiability,
  computeAreaUnderCurve,
  computeAreaBetweenCurves,
  computeRiemannSum,
  findRootsInRange,
  analyzeFunctionWindow,
  runGradientDescent,
  formatNum,
} from '../utils/calculusEngine';
import { exportCalculusLabPdf } from '../utils/calculusPdfExporter';
import {
  ArrowLeft,
  ArrowRight,
  TrendingUp,
  Layers,
  Activity,
  Cpu,
  Play,
  Pause,
  RotateCcw,
  Share2,
  Check,
  FileDown,
  Sparkles,
  BookOpen,
  FileCheck2,
  FileText,
  LayoutDashboard,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  Target,
  Zap,
} from 'lucide-react';

const SITE_URL = 'https://piandpixels.in';

const MODES = [
  { id: 'derivative', label: 'Derivative & Slope', icon: TrendingUp },
  { id: 'integral', label: 'Integral & Area', icon: Activity },
  { id: 'between', label: 'Area Between Curves', icon: Layers },
  { id: 'gradient', label: 'AI Gradient Descent', icon: Cpu },
];

const KEYPAD_TOKENS = [
  { label: 'x²', insert: 'x^2' },
  { label: 'x³', insert: 'x^3' },
  { label: '√(x)', insert: 'sqrt(x)' },
  { label: 'sin(x)', insert: 'sin(x)' },
  { label: 'cos(x)', insert: 'cos(x)' },
  { label: 'tan(x)', insert: 'tan(x)' },
  { label: 'eˣ', insert: 'exp(x)' },
  { label: 'ln(x)', insert: 'ln(x)' },
  { label: '|x|', insert: 'abs(x)' },
  { label: 'π', insert: 'pi' },
];

const readInitialParams = () => {
  if (typeof window === 'undefined') return {};
  try {
    const sp = new URLSearchParams(window.location.search);
    const mode = sp.get('mode');
    return {
      mode: ['derivative', 'integral', 'between', 'gradient'].includes(mode) ? mode : 'derivative',
      f: sp.get('f') || '',
      g: sp.get('g') || '',
      x0: sp.has('x0') && sp.get('x0') !== '' ? Number(sp.get('x0')) : null,
      dx: sp.has('dx') && sp.get('dx') !== '' ? Number(sp.get('dx')) : null,
      a: sp.has('a') && sp.get('a') !== '' ? Number(sp.get('a')) : null,
      b: sp.has('b') && sp.get('b') !== '' ? Number(sp.get('b')) : null,
      lr: sp.has('lr') && sp.get('lr') !== '' ? Number(sp.get('lr')) : null,
    };
  } catch {
    return {};
  }
};

const CalculusLabPage = ({
  onBackHome = null,
  onOpenNotes = null,
  onOpenSamplePapers = null,
  onOpenPyqs = null,
  onOpenLogicLab = null,
  onOpenPortal = null,
}) => {
  const initialParams = useMemo(() => readInitialParams(), []);

  const [mode, setMode] = useState(initialParams.mode || 'derivative');
  const [fInput, setFInput] = useState(initialParams.f || 'x^3 - 3*x');
  const [gInput, setGInput] = useState(initialParams.g || 'x^2');
  const [activeInputTarget, setActiveInputTarget] = useState('f');

  // Derivative Studio controls
  const [x0, setX0] = useState(Number.isFinite(initialParams.x0) ? initialParams.x0 : 1.2);
  const [dx, setDx] = useState(Number.isFinite(initialParams.dx) ? initialParams.dx : 0.8);
  const [showTangent, setShowTangent] = useState(true);
  const [showNormal, setShowNormal] = useState(false);
  const [showSecant, setShowSecant] = useState(true);
  const [showFirstDeriv, setShowFirstDeriv] = useState(true);
  const [showSecondDeriv, setShowSecondDeriv] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [animatingDx, setAnimatingDx] = useState(false);

  // Integral & Between-Curves controls
  const [boundA, setBoundA] = useState(Number.isFinite(initialParams.a) ? initialParams.a : -2);
  const [boundB, setBoundB] = useState(Number.isFinite(initialParams.b) ? initialParams.b : 2);
  const [riemannEnabled, setRiemannEnabled] = useState(true);
  const [riemannN, setRiemannN] = useState(12);
  const [riemannMethod, setRiemannMethod] = useState('midpoint');
  const [animatingN, setAnimatingN] = useState(false);
  const [showAntiderivFamily, setShowAntiderivFamily] = useState(false);
  const [constantC, setConstantC] = useState(0);

  // AI Gradient Descent controls
  const [learningRate, setLearningRate] = useState(
    Number.isFinite(initialParams.lr) ? initialParams.lr : 0.12
  );
  const [gdActiveStep, setGdActiveStep] = useState(0);
  const [gdPlaying, setGdPlaying] = useState(false);

  // Theory Lens ('math' | 'physics') & UX feedback
  const [theoryLens, setTheoryLens] = useState('math');
  const [shareCopied, setShareCopied] = useState(false);
  const canvasElRef = useRef(null);

  useEffect(() => {
    document.title =
      'Interactive Calculus Lab — Derivatives, Integrals, Area & AI Gradient Descent | Pi & Pixels';
  }, []);

  const fParsed = useMemo(() => parseCalculusFunction(fInput), [fInput]);
  const gParsed = useMemo(
    () => (mode === 'between' ? parseCalculusFunction(gInput) : { ok: false }),
    [mode, gInput]
  );

  // Derivative Live Metrics
  const derivMetrics = useMemo(() => {
    if (mode !== 'derivative' || !fParsed.ok) return null;
    const y0 = fParsed.fFn(x0);
    const x1 = x0 + dx;
    const y1 = fParsed.fFn(x1);
    const dy = Number.isFinite(y1) && Number.isFinite(y0) ? y1 - y0 : NaN;
    const secantSlope = Math.abs(dx) > 1e-9 && Number.isFinite(dy) ? dy / dx : NaN;
    const diffCheck = inspectDifferentiability(fParsed.fFn, x0);
    const exactSlope = diffCheck.differentiable ? fParsed.d1Fn(x0) : NaN;
    const secondDeriv = diffCheck.differentiable ? fParsed.d2Fn(x0) : NaN;

    let slopeErrorPct = NaN;
    if (Number.isFinite(secantSlope) && Number.isFinite(exactSlope)) {
      slopeErrorPct =
        Math.abs(exactSlope) > 1e-4
          ? (Math.abs(secantSlope - exactSlope) / Math.abs(exactSlope)) * 100
          : Math.abs(secantSlope - exactSlope) * 100;
    }

    let tangentLatex = '';
    if (Number.isFinite(y0) && Number.isFinite(exactSlope)) {
      const intercept = y0 - exactSlope * x0;
      const sign = intercept >= 0 ? '+' : '-';
      tangentLatex = `y = ${formatNum(exactSlope, 3)}x ${sign} ${formatNum(Math.abs(intercept), 3)}`;
    }

    return {
      y0,
      x1,
      y1,
      dy,
      secantSlope,
      exactSlope,
      secondDeriv,
      diffCheck,
      slopeErrorPct,
      tangentLatex,
    };
  }, [mode, fParsed, x0, dx]);

  const diffSteps = useMemo(
    () => (mode === 'derivative' && fParsed.ok ? buildDifferentiationSteps(fParsed) : []),
    [mode, fParsed]
  );

  const fnAnalysis = useMemo(() => {
    if (!fParsed.ok || mode !== 'derivative') return null;
    return analyzeFunctionWindow(fParsed.fFn, fParsed.d1Fn, fParsed.d2Fn, -8, 8);
  }, [fParsed, mode]);

  const integralMetrics = useMemo(() => {
    if (!fParsed.ok || mode !== 'integral') return null;
    const areas = computeAreaUnderCurve(fParsed.fFn, boundA, boundB);
    const riemann = computeRiemannSum(fParsed.fFn, boundA, boundB, riemannN, riemannMethod);
    const approxErr = Math.abs(riemann.sum - areas.signedArea);
    return { ...areas, riemann, approxErr };
  }, [fParsed, mode, boundA, boundB, riemannN, riemannMethod]);

  const betweenMetrics = useMemo(() => {
    if (mode !== 'between' || !fParsed.ok || !gParsed.ok) return null;
    const roots = findRootsInRange((x) => fParsed.fFn(x) - gParsed.fFn(x), -10, 10, 400);
    const intersections = roots.map((rx) => ({ x: rx, y: fParsed.fFn(rx) }));
    const areas = computeAreaBetweenCurves(fParsed.fFn, gParsed.fFn, boundA, boundB);
    return { intersections, ...areas };
  }, [mode, fParsed, gParsed, boundA, boundB]);

  const gdSimulation = useMemo(() => {
    if (mode !== 'gradient' || !fParsed.ok) return { path: [], status: 'idle' };
    return runGradientDescent(fParsed.fFn, fParsed.d1Fn, x0, learningRate, 32);
  }, [mode, fParsed, x0, learningRate]);

  useEffect(() => {
    if (!animatingDx) return undefined;
    const timer = setInterval(() => {
      setDx((prev) => {
        const next = Number((prev * 0.84).toFixed(3));
        if (Math.abs(next) <= 0.015) {
          setAnimatingDx(false);
          return 0.01;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(timer);
  }, [animatingDx]);

  useEffect(() => {
    if (!animatingN) return undefined;
    const timer = setInterval(() => {
      setRiemannN((prev) => {
        if (prev >= 120) {
          setAnimatingN(false);
          return 120;
        }
        return Math.min(120, prev + (prev < 20 ? 2 : 6));
      });
    }, 110);
    return () => clearInterval(timer);
  }, [animatingN]);

  useEffect(() => {
    if (!gdPlaying) return undefined;
    const maxIdx = Math.max(0, gdSimulation.path.length - 1);
    const timer = setInterval(() => {
      setGdActiveStep((prev) => {
        if (prev >= maxIdx) {
          setGdPlaying(false);
          return maxIdx;
        }
        return prev + 1;
      });
    }, 260);
    return () => clearInterval(timer);
  }, [gdPlaying, gdSimulation.path.length]);

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setAnimatingDx(false);
    setAnimatingN(false);
    setGdPlaying(false);

    if (nextMode === 'between') {
      const p = CALCULUS_PRESETS.between[0];
      setFInput(p.f);
      setGInput(p.g);
      setBoundA(p.a);
      setBoundB(p.b);
    } else if (nextMode === 'gradient') {
      const p = CALCULUS_PRESETS.gradient[0];
      setFInput(p.expr);
      setX0(p.x0);
      setLearningRate(p.lr);
      setGdActiveStep(0);
    } else if (nextMode === 'integral') {
      const p = CALCULUS_PRESETS.integral[0];
      setFInput(p.expr);
      setBoundA(p.a);
      setBoundB(p.b);
    }
  };

  const applyPreset = (preset) => {
    setAnimatingDx(false);
    setAnimatingN(false);
    setGdPlaying(false);
    if (mode === 'between') {
      setFInput(preset.f);
      setGInput(preset.g);
      setBoundA(preset.a);
      setBoundB(preset.b);
    } else if (mode === 'gradient') {
      setFInput(preset.expr);
      setX0(preset.x0);
      setLearningRate(preset.lr);
      setGdActiveStep(0);
    } else if (mode === 'integral') {
      setFInput(preset.expr);
      setBoundA(preset.a);
      setBoundB(preset.b);
    } else {
      setFInput(preset.expr);
      setX0(preset.x0);
      setDx(preset.dx);
    }
  };

  const handleKeypadInsert = (token) => {
    if (mode === 'between' && activeInputTarget === 'g') {
      setGInput((prev) => (prev.trim() ? `${prev} + ${token}` : token));
    } else {
      setFInput((prev) => (prev.trim() ? `${prev} + ${token}` : token));
    }
  };

  const buildShareLink = () => {
    const params = new URLSearchParams();
    params.set('mode', mode);
    params.set('f', fInput.trim());
    if (mode === 'between') {
      params.set('g', gInput.trim());
      params.set('a', String(boundA));
      params.set('b', String(boundB));
    } else if (mode === 'integral') {
      params.set('a', String(boundA));
      params.set('b', String(boundB));
    } else if (mode === 'gradient') {
      params.set('x0', String(x0));
      params.set('lr', String(learningRate));
    } else {
      params.set('x0', String(x0));
      params.set('dx', String(dx));
    }
    return `${SITE_URL}/calculus-lab/?${params.toString()}`;
  };

  const handleCopyShareLink = async () => {
    const url = buildShareLink();
    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2200);
    } catch {
      window.prompt('Copy this Calculus Lab classroom link:', url);
    }
  };

  const handleExportPdf = () => {
    const modeObj = MODES.find((m) => m.id === mode);
    const equations = [];
    const metrics = [];
    let theoryHeading = '';
    let theoryPoints = [];

    if (fParsed.ok) {
      equations.push({ label: 'Function f(x)', latex: `f(x) = ${fParsed.fTex}` });
    }

    if (mode === 'derivative' && fParsed.ok && derivMetrics) {
      if (fParsed.d1Tex) equations.push({ label: 'First Derivative', latex: `f'(x) = ${fParsed.d1Tex}` });
      if (fParsed.d2Tex) equations.push({ label: 'Second Derivative', latex: `f''(x) = ${fParsed.d2Tex}` });
      if (derivMetrics.tangentLatex) {
        equations.push({ label: `Tangent at x = ${formatNum(x0, 2)}`, latex: derivMetrics.tangentLatex });
      }

      metrics.push(
        { label: 'Point (x₀, f(x₀))', value: `(${formatNum(x0, 2)}, ${formatNum(derivMetrics.y0, 3)})` },
        { label: 'Δx / Δy', value: `${formatNum(dx, 3)} / ${formatNum(derivMetrics.dy, 3)}` },
        { label: 'Secant Slope (Δy/Δx)', value: formatNum(derivMetrics.secantSlope, 4) },
        {
          label: "Exact Slope f'(x₀)",
          value: derivMetrics.diffCheck.differentiable ? formatNum(derivMetrics.exactSlope, 4) : 'Does Not Exist',
        },
        { label: "Curvature f''(x₀)", value: formatNum(derivMetrics.secondDeriv, 4) },
        {
          label: 'Behavior',
          value: !derivMetrics.diffCheck.differentiable
            ? 'Corner / Discontinuity'
            : derivMetrics.exactSlope > 1e-3
            ? 'Increasing'
            : derivMetrics.exactSlope < -1e-3
            ? 'Decreasing'
            : 'Stationary',
        }
      );
      theoryHeading = 'What the Derivative Means in Theory';
      theoryPoints = [
        `The average rate of change over [x₀, x₀ + Δx] is the secant slope Δy/Δx = ${formatNum(derivMetrics.secantSlope, 4)}.`,
        `Shrinking Δx → 0 takes the limit lim(Δx→0) [f(x₀+Δx) - f(x₀)]/Δx, yielding the exact instantaneous rate of change f'(x₀) = ${formatNum(derivMetrics.exactSlope, 4)}.`,
        "Where f'(x) > 0 the curve rises; where f'(x) < 0 it falls; where f'(x) = 0 we get a horizontal tangent (local maximum, minimum, or saddle).",
      ];
    } else if (mode === 'integral' && fParsed.ok && integralMetrics) {
      if (fParsed.isElementaryIntegral && fParsed.intTex) {
        equations.push({
          label: 'Indefinite Integral (Antiderivative)',
          latex: `\\int f(x)\\,dx = ${fParsed.intTex} + C`,
        });
      }
      equations.push({
        label: 'Definite Integral',
        latex: `\\int_{${formatNum(boundA, 2)}}^{${formatNum(boundB, 2)}} f(x)\\,dx = ${formatNum(integralMetrics.signedArea, 4)}`,
      });
      metrics.push(
        { label: 'Bounds [a, b]', value: `[${formatNum(boundA, 2)}, ${formatNum(boundB, 2)}]` },
        { label: 'Net Signed Integral', value: formatNum(integralMetrics.signedArea, 4) },
        { label: 'Total Geometric Area', value: formatNum(integralMetrics.totalGeometricArea, 4) },
        { label: 'Positive Area (above x)', value: formatNum(integralMetrics.positiveArea, 4) },
        { label: 'Negative Area (below x)', value: formatNum(integralMetrics.negativeArea, 4) },
        { label: `Riemann Sum (n=${riemannN})`, value: formatNum(integralMetrics.riemann.sum, 4) }
      );
      theoryHeading = 'What Integration Means in Theory';
      theoryPoints = [
        'Integration accumulates infinitely thin vertical strips f(x)·dx across [a, b].',
        'Regions above the x-axis contribute positively, while regions below the x-axis subtract from the Net Signed Integral.',
        "By the Fundamental Theorem of Calculus, if F'(x) = f(x), then the exact net area equals F(b) - F(a), and adding any constant +C shifts F(x) vertically without changing its slope.",
      ];
    } else if (mode === 'between' && fParsed.ok && gParsed.ok && betweenMetrics) {
      equations.push({ label: 'Second Curve g(x)', latex: `g(x) = ${gParsed.fTex}` });
      equations.push({
        label: 'Enclosed Area Between Curves',
        latex: `\\int_{${formatNum(boundA, 2)}}^{${formatNum(boundB, 2)}} |f(x) - g(x)|\\,dx = ${formatNum(betweenMetrics.enclosedArea, 4)}`,
      });
      metrics.push(
        { label: 'Bounds [a, b]', value: `[${formatNum(boundA, 2)}, ${formatNum(boundB, 2)}]` },
        { label: 'Enclosed Geometric Area', value: formatNum(betweenMetrics.enclosedArea, 4) },
        { label: 'Signed ∫(f - g) dx', value: formatNum(betweenMetrics.signedDiff, 4) }
      );
      theoryHeading = 'Area Between Two Curves in Theory';
      theoryPoints = [
        'At every x, the vertical slice height is |Upper Curve - Lower Curve| = |f(x) - g(x)|.',
        'When f(x) and g(x) cross at an intersection point, splitting the integral at intersections ensures enclosed geometric area never cancels out.',
      ];
    } else if (mode === 'gradient' && fParsed.ok) {
      const cur = gdSimulation.path[Math.min(gdActiveStep, Math.max(0, gdSimulation.path.length - 1))];
      equations.push({ label: 'Gradient Update Rule', latex: "x_{n+1} = x_n - \\eta \\cdot f'(x_n)" });
      metrics.push(
        { label: 'Learning Rate (η)', value: formatNum(learningRate, 3) },
        { label: 'Current Step', value: String(cur?.step ?? 0) },
        { label: 'Current x / Loss', value: cur ? `${formatNum(cur.x, 3)} / ${formatNum(cur.y, 3)}` : '—' }
      );
      theoryHeading = 'How AI & Machine Learning Use Derivatives';
      theoryPoints = [
        "Training a neural network minimizes a Loss Function f(x) by stepping opposite to the derivative slope f'(x).",
        'If η is too small, convergence is slow; if η is too large, steps overshoot the valley and diverge.',
      ];
    }

    exportCalculusLabPdf({
      modeTitle: modeObj?.label || 'Calculus Lab',
      canvasEl: canvasElRef.current,
      equations,
      metrics,
      steps: diffSteps,
      theoryHeading,
      theoryPoints,
      shareUrl: buildShareLink(),
    });
  };

  const gdCurrent =
    gdSimulation.path[Math.min(gdActiveStep, Math.max(0, gdSimulation.path.length - 1))] || null;

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans">
      {/* Sticky Public Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold transition-colors shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Home</span>
              </button>
            )}
            <div className="flex items-center gap-2 min-w-0">
              <div className="bg-blue-700 p-1.5 rounded-lg shrink-0">
                <PiLogoMark className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-extrabold text-blue-950 leading-none truncate">
                  Pi &amp; Pixels <span className="text-blue-600">Calculus Lab</span>
                </p>
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mt-0.5 truncate">
                  100% Free Interactive Visualizer • No Login Needed
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenNotes && (
              <button
                type="button"
                onClick={onOpenNotes}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold"
              >
                <BookOpen className="h-3.5 w-3.5" /> CS Notes
              </button>
            )}
            {onOpenSamplePapers && (
              <button
                type="button"
                onClick={onOpenSamplePapers}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold"
              >
                <FileCheck2 className="h-3.5 w-3.5" /> Sample Papers
              </button>
            )}
            {onOpenPortal && (
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-sky-300" />
                <span>Student Portal</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Header Strip */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-blue-900">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10.5px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="h-3 w-3" /> Free Interactive Studio
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-sky-200 text-[10.5px] font-bold">
                  Derivatives • Integrals • Area Between Curves • AI Gradient Descent
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight">
                Pi &amp; Pixels Interactive Calculus Lab
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Enter any function to see its symbolic derivative or antiderivative, drag <strong className="text-white">x</strong> and <strong className="text-amber-300">Δx</strong> in real time to watch <strong className="text-amber-300">Δy</strong> and tangent slopes respond, visualize area under &amp; between curves, and understand what calculus truly means in Math, Physics &amp; AI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-xs transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" /> Export Lab PDF
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-extrabold transition-colors"
              >
                {shareCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" /> Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" /> Share Graph
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4 Mode Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeSwitch(m.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                    active
                      ? 'bg-white text-blue-950 border-white shadow-sm'
                      : 'bg-white/10 text-blue-100 border-white/15 hover:bg-white/20'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-blue-700' : 'text-sky-300'}`} />
                  <span className="truncate">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Function Input & Math Keypad Bar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3.5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
            <div className={mode === 'between' ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-blue-900 mb-1">
                {mode === 'gradient' ? 'Loss Function f(x)' : 'Primary Function f(x)'}
              </label>
              <div className="flex items-center gap-2">
                <span className="font-serif italic font-black text-blue-800 text-base shrink-0">
                  f(x) =
                </span>
                <input
                  type="text"
                  value={fInput}
                  onFocus={() => setActiveInputTarget('f')}
                  onChange={(e) => {
                    setFInput(e.target.value);
                    setGdActiveStep(0);
                  }}
                  placeholder="e.g. x^3 - 3*x, sin(x), exp(-x^2), abs(x-1)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 font-mono text-sm font-bold text-gray-900 outline-none"
                />
              </div>
              {!fParsed.ok && (
                <p className="text-xs font-bold text-rose-600 mt-1 flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {fParsed.error}
                </p>
              )}
            </div>

            {mode === 'between' && (
              <div className="lg:col-span-6">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-violet-900 mb-1">
                  Second Curve g(x)
                </label>
                <div className="flex items-center gap-2">
                  <span className="font-serif italic font-black text-violet-800 text-base shrink-0">
                    g(x) =
                  </span>
                  <input
                    type="text"
                    value={gInput}
                    onFocus={() => setActiveInputTarget('g')}
                    onChange={(e) => setGInput(e.target.value)}
                    placeholder="e.g. x^2, cos(x), 2*x"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-violet-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-100 font-mono text-sm font-bold text-gray-900 outline-none"
                  />
                </div>
                {!gParsed.ok && (
                  <p className="text-xs font-bold text-rose-600 mt-1 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {gParsed.error}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Quick Math Keypad + Curated Presets */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-gray-100">
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-gray-400 mr-1">
                Insert:
              </span>
              {KEYPAD_TOKENS.map((k) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={() => handleKeypadInsert(k.insert)}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-slate-800 font-mono text-xs font-bold transition-colors"
                >
                  {k.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-gray-400">
                Try:
              </span>
              {(CALCULUS_PRESETS[mode] || []).map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  title={preset.note}
                  className="px-2.5 py-1 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-[11px] font-extrabold transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Left Column (7 cols): Live Canvas + Interactive Sliders */}
          <div className="xl:col-span-7 space-y-4">
            <CalculusCanvas
              mode={mode}
              fParsed={fParsed}
              gParsed={gParsed}
              x0={x0}
              dx={dx}
              onChangeX0={(val) => {
                setX0(val);
                if (mode === 'gradient') setGdActiveStep(0);
              }}
              onChangeDx={setDx}
              showTangent={showTangent}
              showNormal={showNormal}
              showSecant={showSecant}
              showFirstDeriv={showFirstDeriv}
              showSecondDeriv={showSecondDeriv}
              analysis={fnAnalysis}
              boundA={boundA}
              boundB={boundB}
              onChangeBounds={(a, b) => {
                setBoundA(a);
                setBoundB(b);
              }}
              riemannEnabled={riemannEnabled}
              riemannRects={integralMetrics?.riemann?.rects || []}
              showAntiderivFamily={showAntiderivFamily}
              constantC={constantC}
              intersections={betweenMetrics?.intersections || []}
              gdPath={gdSimulation.path}
              gdActiveStep={gdActiveStep}
              onCanvasElement={(el) => {
                canvasElRef.current = el;
              }}
            />

            {/* Mode-Specific Interactive Slider Controls */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-4">
              {mode === 'derivative' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-blue-900">Point x₀ (Drag blue dot)</span>
                        <span className="font-mono text-blue-700">{formatNum(x0, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6"
                        step="0.05"
                        value={x0}
                        onChange={(e) => setX0(Number(e.target.value))}
                        className="w-full accent-blue-700"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-amber-800">Step Δx (Drag amber dot)</span>
                        <span className="font-mono text-amber-700">{formatNum(dx, 3)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="0.01"
                          max="2.5"
                          step="0.01"
                          value={Math.abs(dx)}
                          onChange={(e) => {
                            setAnimatingDx(false);
                            setDx(Number(e.target.value));
                          }}
                          className="w-full accent-amber-500"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!animatingDx && Math.abs(dx) < 0.05) setDx(2.0);
                            setAnimatingDx((v) => !v);
                          }}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-extrabold"
                          title="Animate Δx shrinking toward 0"
                        >
                          {animatingDx ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                          Δx→0
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
                    {[
                      { label: 'Tangent Line', active: showTangent, toggle: () => setShowTangent((v) => !v) },
                      { label: 'Secant (Δx, Δy)', active: showSecant, toggle: () => setShowSecant((v) => !v) },
                      { label: 'Normal Line', active: showNormal, toggle: () => setShowNormal((v) => !v) },
                      { label: "Plot f'(x)", active: showFirstDeriv, toggle: () => setShowFirstDeriv((v) => !v) },
                      { label: "Plot f''(x)", active: showSecondDeriv, toggle: () => setShowSecondDeriv((v) => !v) },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={btn.toggle}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                          btn.active
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {btn.active ? '✓ ' : ''}
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {mode === 'integral' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-blue-900">Lower Bound a</span>
                        <span className="font-mono text-blue-700">{formatNum(boundA, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6"
                        step="0.1"
                        value={boundA}
                        onChange={(e) => setBoundA(Number(e.target.value))}
                        className="w-full accent-blue-700"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-emerald-900">Upper Bound b</span>
                        <span className="font-mono text-emerald-700">{formatNum(boundB, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6.5"
                        step="0.1"
                        value={boundB}
                        onChange={(e) => setBoundB(Number(e.target.value))}
                        className="w-full accent-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gray-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={riemannEnabled}
                            onChange={(e) => setRiemannEnabled(e.target.checked)}
                            className="rounded accent-blue-700"
                          />
                          Riemann Slices (n = {riemannN})
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (!animatingN && riemannN >= 115) setRiemannN(4);
                            setRiemannEnabled(true);
                            setAnimatingN((v) => !v);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-[11px] font-extrabold"
                        >
                          {animatingN ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                          n→∞
                        </button>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="120"
                        step="1"
                        value={riemannN}
                        onChange={(e) => {
                          setAnimatingN(false);
                          setRiemannN(Number(e.target.value));
                        }}
                        className="w-full accent-blue-700"
                      />
                      <div className="flex flex-wrap gap-1">
                        {['left', 'midpoint', 'right', 'trapezoid'].map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setRiemannMethod(m)}
                            className={`px-2 py-1 rounded-lg text-[10.5px] font-extrabold capitalize border ${
                              riemannMethod === m
                                ? 'bg-blue-700 border-blue-700 text-white'
                                : 'bg-white border-gray-200 text-gray-600'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={showAntiderivFamily}
                          onChange={(e) => setShowAntiderivFamily(e.target.checked)}
                          disabled={!fParsed.isElementaryIntegral}
                          className="rounded accent-violet-700"
                        />
                        Plot Antiderivative Family F(x) + C
                      </label>
                      {showAntiderivFamily && fParsed.isElementaryIntegral ? (
                        <>
                          <div className="flex justify-between text-[11px] font-bold text-violet-800">
                            <span>Constant C</span>
                            <span className="font-mono">C = {formatNum(constantC, 1)}</span>
                          </div>
                          <input
                            type="range"
                            min="-4"
                            max="4"
                            step="0.2"
                            value={constantC}
                            onChange={(e) => setConstantC(Number(e.target.value))}
                            className="w-full accent-violet-600"
                          />
                        </>
                      ) : (
                        <p className="text-[11px] text-gray-500">
                          {fParsed.isElementaryIntegral
                            ? 'Toggle on to see why shifting F(x) vertically by +C keeps its slope f(x) identical.'
                            : 'This function has no elementary closed-form F(x); exact area is computed numerically.'}
                        </p>
                      )}
                    </div>
                  </div>
                </>
              )}

              {mode === 'between' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-blue-900">Lower Bound a</span>
                        <span className="font-mono text-blue-700">{formatNum(boundA, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6"
                        step="0.05"
                        value={boundA}
                        onChange={(e) => setBoundA(Number(e.target.value))}
                        className="w-full accent-blue-700"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-emerald-900">Upper Bound b</span>
                        <span className="font-mono text-emerald-700">{formatNum(boundB, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6"
                        step="0.05"
                        value={boundB}
                        onChange={(e) => setBoundB(Number(e.target.value))}
                        className="w-full accent-emerald-600"
                      />
                    </div>
                  </div>

                  {betweenMetrics?.intersections?.length >= 2 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                      <span className="text-xs font-bold text-rose-800">
                        Intersections found at x ={' '}
                        {betweenMetrics.intersections.map((pt) => formatNum(pt.x, 2)).join(', ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const pts = betweenMetrics.intersections;
                          setBoundA(Number(pts[0].x.toFixed(3)));
                          setBoundB(Number(pts[pts.length - 1].x.toFixed(3)));
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs"
                      >
                        <Target className="h-3.5 w-3.5" /> Snap Bounds to Intersections
                      </button>
                    </div>
                  )}
                </div>
              )}

              {mode === 'gradient' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-blue-900">Starting Weight x₀</span>
                        <span className="font-mono text-blue-700">{formatNum(x0, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="-4.5"
                        max="4.5"
                        step="0.1"
                        value={x0}
                        onChange={(e) => {
                          setGdPlaying(false);
                          setX0(Number(e.target.value));
                          setGdActiveStep(0);
                        }}
                        className="w-full accent-blue-700"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span className="text-rose-900">Learning Rate η</span>
                        <span className="font-mono text-rose-700">{formatNum(learningRate, 2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.02"
                        max="2.2"
                        step="0.02"
                        value={learningRate}
                        onChange={(e) => {
                          setGdPlaying(false);
                          setLearningRate(Number(e.target.value));
                          setGdActiveStep(0);
                        }}
                        className="w-full accent-rose-600"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => {
                        if (!gdPlaying && gdActiveStep >= gdSimulation.path.length - 1) {
                          setGdActiveStep(0);
                        }
                        setGdPlaying((v) => !v);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold"
                    >
                      {gdPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {gdPlaying ? 'Pause' : 'Run Gradient Descent'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGdPlaying(false);
                        setGdActiveStep((s) => Math.min(Math.max(0, gdSimulation.path.length - 1), s + 1));
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold"
                    >
                      +1 Step ({gdActiveStep}/{Math.max(0, gdSimulation.path.length - 1)})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGdPlaying(false);
                        setGdActiveStep(0);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                    <span
                      className={`ml-auto px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase ${
                        gdSimulation.status === 'converged'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : gdSimulation.status === 'diverged'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {gdSimulation.status === 'converged'
                        ? 'Converged to Minimum'
                        : gdSimulation.status === 'diverged'
                        ? 'Exploded! (η too high)'
                        : 'Stepping'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column (5 cols): Symbolic Results, Real-Time Inspector & Live Theory */}
          <div className="xl:col-span-5 space-y-4">
            {/* 1. Symbolic Output Card */}
            {fParsed.ok && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                  Symbolic Formula (Live KaTeX)
                </h2>

                {mode === 'derivative' && (
                  <>
                    <MathBlock
                      label="First Derivative f'(x)"
                      latex={`f'(x) = ${fParsed.d1Tex || '\\text{Numeric}'}`}
                    />
                    {showSecondDeriv && fParsed.d2Tex && (
                      <MathBlock
                        label="Second Derivative f''(x)"
                        latex={`f''(x) = ${fParsed.d2Tex}`}
                      />
                    )}
                    {derivMetrics?.tangentLatex && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs">
                        <span className="font-extrabold uppercase tracking-wider text-emerald-800 block mb-0.5">
                          Tangent Line at x₀ = {formatNum(x0, 2)}
                        </span>
                        <MathText text={`$${derivMetrics.tangentLatex}$`} />
                      </div>
                    )}
                    {diffSteps.length > 0 && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setShowSteps((v) => !v)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold"
                        >
                          <span>Differentiation Rules Applied ({diffSteps.length})</span>
                          {showSteps ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                        {showSteps && (
                          <ol className="mt-2.5 space-y-2 pl-1">
                            {diffSteps.map((st, idx) => (
                              <li
                                key={idx}
                                className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 text-xs space-y-1"
                              >
                                <p className="font-extrabold text-blue-950">
                                  {idx + 1}. {st.rule}
                                </p>
                                <MathText text={`$${st.latex}$`} />
                                <p className="text-[11px] text-gray-600">{st.note}</p>
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>
                    )}
                  </>
                )}

                {mode === 'integral' && (
                  <>
                    {fParsed.isElementaryIntegral && fParsed.intTex ? (
                      <MathBlock
                        label="Antiderivative (Indefinite Integral)"
                        latex={`\\int ${fParsed.fTex}\\,dx = ${fParsed.intTex} + C`}
                      />
                    ) : (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950 space-y-1">
                        <p className="font-extrabold">Non-Elementary Antiderivative</p>
                        <p>
                          No closed-form elementary antiderivative exists for{' '}
                          <MathText text={`$${fParsed.fTex}$`} /> — so Pi &amp; Pixels computes the exact definite area numerically via Adaptive Simpson&apos;s Quadrature.
                        </p>
                      </div>
                    )}
                    {integralMetrics && (
                      <MathBlock
                        label="Definite Integral (Net Signed Area)"
                        latex={`\\int_{${formatNum(boundA, 2)}}^{${formatNum(boundB, 2)}} f(x)\\,dx = ${formatNum(integralMetrics.signedArea, 4)}`}
                      />
                    )}
                  </>
                )}

                {mode === 'between' && gParsed.ok && betweenMetrics && (
                  <MathBlock
                    label="Enclosed Geometric Area Between f(x) and g(x)"
                    latex={`A = \\int_{${formatNum(boundA, 2)}}^{${formatNum(boundB, 2)}} \\left|(${fParsed.fTex}) - (${gParsed.fTex})\\right|\\,dx = ${formatNum(betweenMetrics.enclosedArea, 4)}`}
                  />
                )}

                {mode === 'gradient' && (
                  <MathBlock
                    label="Gradient Descent Update Rule"
                    latex={`x_{n+1} = x_n - \\eta \\cdot f'(x_n), \\quad f'(x) = ${fParsed.d1Tex || '\\text{numeric}'}`}
                  />
                )}
              </div>
            )}

            {/* 2. Real-Time Changing x / Changing y / Area Metrics Grid */}
            {mode === 'derivative' && derivMetrics && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                    Real-Time Changing x &amp; Changing y
                  </h2>
                  {!derivMetrics.diffCheck.differentiable && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-extrabold uppercase">
                      Not Differentiable Here
                    </span>
                  )}
                </div>

                {!derivMetrics.diffCheck.differentiable && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-900 space-y-1">
                    <p className="font-extrabold">
                      Sharp Corner / Discontinuity Detected at x₀ = {formatNum(x0, 2)}
                    </p>
                    <p>
                      Left-Hand Derivative (LHD) = <strong>{formatNum(derivMetrics.diffCheck.lhd, 3)}</strong> &ne; Right-Hand Derivative (RHD) = <strong>{formatNum(derivMetrics.diffCheck.rhd, 3)}</strong>. Because the left and right slopes disagree, no single tangent line exists here!
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { label: 'x₀ → x₀ + Δx', val: `${formatNum(x0, 2)} → ${formatNum(derivMetrics.x1, 2)}` },
                    { label: 'Change Δx', val: formatNum(dx, 3) },
                    { label: 'Change Δy', val: formatNum(derivMetrics.dy, 3) },
                    { label: 'Secant Δy / Δx', val: formatNum(derivMetrics.secantSlope, 4), accent: 'amber' },
                    {
                      label: "Exact f'(x₀)",
                      val: derivMetrics.diffCheck.differentiable ? formatNum(derivMetrics.exactSlope, 4) : 'DNE',
                      accent: 'emerald',
                    },
                    {
                      label: 'Secant Error',
                      val: Number.isFinite(derivMetrics.slopeErrorPct)
                        ? `${formatNum(derivMetrics.slopeErrorPct, 2)}%`
                        : '—',
                    },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-xl border p-2.5 ${
                        m.accent === 'emerald'
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : m.accent === 'amber'
                          ? 'bg-amber-50/70 border-amber-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                        {m.label}
                      </p>
                      <p className="font-mono text-sm font-black text-slate-900 mt-0.5 truncate">
                        {m.val}
                      </p>
                    </div>
                  ))}
                </div>

                {fnAnalysis && (
                  <div className="pt-2 border-t border-gray-100 text-xs space-y-1.5 text-slate-700">
                    <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-gray-400">
                      Auto Function Analysis (on [-8, 8])
                    </p>
                    <p>
                      <strong>y-intercept:</strong>{' '}
                      {fnAnalysis.yIntercept !== null ? `(0, ${formatNum(fnAnalysis.yIntercept, 2)})` : 'None'}
                      {' • '}
                      <strong>x-intercepts:</strong>{' '}
                      {fnAnalysis.xIntercepts.length
                        ? fnAnalysis.xIntercepts.map((r) => formatNum(r, 2)).join(', ')
                        : 'None'}
                    </p>
                    <p>
                      <strong>Turning Points:</strong>{' '}
                      {fnAnalysis.criticalPoints.length
                        ? fnAnalysis.criticalPoints
                            .map((cp) => `${cp.kind.toUpperCase()} (${formatNum(cp.x, 2)}, ${formatNum(cp.y, 2)})`)
                            .join(' • ')
                        : 'None in window'}
                    </p>
                    {fnAnalysis.inflectionPoints.length > 0 && (
                      <p>
                        <strong>Inflection Point(s):</strong>{' '}
                        {fnAnalysis.inflectionPoints
                          .map((ip) => `(${formatNum(ip.x, 2)}, ${formatNum(ip.y, 2)})`)
                          .join(', ')}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {mode === 'integral' && integralMetrics && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                  Signed Area vs. Geometric Area
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                    <p className="text-[10px] font-extrabold uppercase text-blue-800">Net Signed Integral</p>
                    <p className="font-mono text-base font-black text-blue-950 mt-0.5">
                      {formatNum(integralMetrics.signedArea, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                    <p className="text-[10px] font-extrabold uppercase text-emerald-800">Total Geometric Area</p>
                    <p className="font-mono text-base font-black text-emerald-950 mt-0.5">
                      {formatNum(integralMetrics.totalGeometricArea, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                    <p className="text-[10px] font-extrabold uppercase text-gray-500">Above x-axis (+)</p>
                    <p className="font-mono text-sm font-black text-emerald-700">
                      +{formatNum(integralMetrics.positiveArea, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                    <p className="text-[10px] font-extrabold uppercase text-gray-500">Below x-axis (−)</p>
                    <p className="font-mono text-sm font-black text-rose-700">
                      −{formatNum(integralMetrics.negativeArea, 4)}
                    </p>
                  </div>
                  <div className="col-span-2 rounded-xl border border-indigo-200 bg-indigo-50/60 p-2.5 flex items-center justify-between text-xs">
                    <span className="font-bold text-indigo-900">
                      Riemann ({riemannMethod}, n={riemannN}):{' '}
                      <strong className="font-mono">{formatNum(integralMetrics.riemann.sum, 4)}</strong>
                    </span>
                    <span className="font-mono text-[11px] font-bold text-indigo-700">
                      Error: {formatNum(integralMetrics.approxErr, 4)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {mode === 'between' && betweenMetrics && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                  Enclosed Region Metrics
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                    <p className="text-[10px] font-extrabold uppercase text-emerald-800">
                      Total Enclosed Area ∫|f − g|dx
                    </p>
                    <p className="font-mono text-base font-black text-emerald-950 mt-0.5">
                      {formatNum(betweenMetrics.enclosedArea, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                    <p className="text-[10px] font-extrabold uppercase text-blue-800">
                      Signed Difference ∫(f − g)dx
                    </p>
                    <p className="font-mono text-base font-black text-blue-950 mt-0.5">
                      {formatNum(betweenMetrics.signedDiff, 4)}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-600">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400 mr-1" />
                  Green shading = <strong className="text-blue-700">f(x)</strong> is above <strong className="text-violet-700">g(x)</strong>.{' '}
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400 mx-1" />
                  Amber shading = <strong className="text-violet-700">g(x)</strong> is above <strong className="text-blue-700">f(x)</strong>.
                </p>
              </div>
            )}

            {mode === 'gradient' && gdCurrent && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                  Live AI Optimizer State (Step {gdCurrent.step})
                </h2>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                    <p className="text-[10px] font-extrabold uppercase text-gray-500">Weight x</p>
                    <p className="font-mono text-sm font-black text-slate-900">{formatNum(gdCurrent.x, 4)}</p>
                  </div>
                  <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-2.5">
                    <p className="text-[10px] font-extrabold uppercase text-rose-700">Loss f(x)</p>
                    <p className="font-mono text-sm font-black text-rose-950">{formatNum(gdCurrent.y, 4)}</p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-2.5">
                    <p className="text-[10px] font-extrabold uppercase text-amber-800">Slope f&apos;(x)</p>
                    <p className="font-mono text-sm font-black text-amber-950">{formatNum(gdCurrent.grad, 4)}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Live Theory & Intuition Card (Math vs Physics Toggle) */}
            <div className="bg-white rounded-2xl border-2 border-blue-100 p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-blue-600" />
                  What This Actually Means in Theory
                </h2>
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-extrabold">
                  <button
                    type="button"
                    onClick={() => setTheoryLens('math')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      theoryLens === 'math' ? 'bg-blue-700 text-white' : 'text-gray-600'
                    }`}
                  >
                    Math View
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheoryLens('physics')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      theoryLens === 'physics' ? 'bg-blue-700 text-white' : 'text-gray-600'
                    }`}
                  >
                    Physics View
                  </button>
                </div>
              </div>

              {mode === 'derivative' && (
                <div className="text-xs sm:text-[13px] text-slate-700 space-y-2 leading-relaxed">
                  {theoryLens === 'math' ? (
                    <>
                      <p>
                        A <strong>derivative</strong> measures how sensitive <MathText text={'$y$'} /> is to a tiny nudge in <MathText text={'$x$'} />. Right now, nudging <MathText text={'$x$'} /> by <strong className="font-mono">{formatNum(dx, 3)}</strong> changes <MathText text={'$y$'} /> by <strong className="font-mono">{formatNum(derivMetrics?.dy, 3)}</strong>, giving a secant slope of <strong className="font-mono">{formatNum(derivMetrics?.secantSlope, 3)}</strong>.
                      </p>
                      <p>
                        As you click <strong>Δx → 0</strong>, the two points merge into one, the secant snaps into the green <strong>tangent line</strong>, and the ratio becomes the exact instantaneous slope{' '}
                        <MathText text={"$f'(x_0) = \\lim_{\\Delta x \\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$"} />.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        Imagine <MathText text={'$x$'} /> is <strong>time (seconds)</strong> and <MathText text={'$f(x)$'} /> is your car&apos;s <strong>position (meters)</strong>. The amber secant slope <MathText text={'$\\Delta y / \\Delta x$'} /> is your <strong>average speed</strong> over that time window.
                      </p>
                      <p>
                        Shrinking <MathText text={'$\\Delta x \\to 0$'} /> gives your car&apos;s <strong>speedometer reading</strong> at the exact instant <MathText text={'$t = x_0$'} /> (velocity = <MathText text={"$f'(t)$"} />), while <MathText text={"$f''(t)$"} /> is your <strong>acceleration</strong>.
                      </p>
                    </>
                  )}
                </div>
              )}

              {mode === 'integral' && (
                <div className="text-xs sm:text-[13px] text-slate-700 space-y-2 leading-relaxed">
                  {theoryLens === 'math' ? (
                    <>
                      <p>
                        <strong>Integration is continuous addition.</strong> We chop{' '}
                        <MathText text={`$[${formatNum(boundA, 1)}, ${formatNum(boundB, 1)}]$`} /> into{' '}
                        <strong className="font-mono">{riemannN}</strong> thin strips of width{' '}
                        <MathText text={'$\\Delta x$'} /> and sum their heights{' '}
                        <MathText text={'$f(x)\\cdot\\Delta x$'} />. As <MathText text={'$n \\to \\infty$'} />, the jagged rectangles melt into the exact smooth area.
                      </p>
                      <p>
                        Notice the difference between <strong>Net Signed Integral</strong> (area below the x-axis cancels positive area) and <strong>Total Geometric Area</strong> (<MathText text={'$\\int |f(x)|\\,dx$'} />). And every antiderivative carries <MathText text={'$+C$'} /> because shifting a curve vertically never changes its slope!
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        If <MathText text={'$f(t)$'} /> represents your <strong>velocity</strong> over time <MathText text={'$t$'} />, then each thin rectangle <MathText text={'$f(t)\\cdot\\Delta t$'} /> is a tiny burst of distance travelled (<MathText text={'$\\text{velocity} \\times \\text{time}$'} />).
                      </p>
                      <p>
                        The <strong>Net Signed Integral</strong> gives your final <strong>displacement</strong> (forward minus backward motion), whereas the <strong>Total Geometric Area</strong> gives the total <strong>distance</strong> shown on your odometer!
                      </p>
                    </>
                  )}
                </div>
              )}

              {mode === 'between' && (
                <div className="text-xs sm:text-[13px] text-slate-700 space-y-2 leading-relaxed">
                  <p>
                    To find the area trapped between <MathText text={'$f(x)$'} /> and <MathText text={'$g(x)$'} />, imagine stretching thin vertical ribbons from the lower curve up to the upper curve at every <MathText text={'$x$'} />.
                  </p>
                  <p>
                    Each ribbon has height <MathText text={'$|f(x) - g(x)|$'} /> and width <MathText text={'$dx$'} />. Whenever the two curves cross (marked with red dots), which curve sits on top flips — which is why we integrate <MathText text={'$|f(x)-g(x)|$'} /> (or split at intersections) for true geometric area.
                  </p>
                </div>
              )}

              {mode === 'gradient' && (
                <div className="text-xs sm:text-[13px] text-slate-700 space-y-2 leading-relaxed">
                  <p>
                    <strong>This is how AI models actually learn.</strong> The curve <MathText text={'$f(x)$'} /> represents prediction error (<em>Loss</em>). At each step, the algorithm computes the derivative <MathText text={"$f'(x)$"} /> to see which direction goes downhill, then updates <MathText text={"$x_{n+1} = x_n - \\eta f'(x_n)$"} />.
                  </p>
                  <p>
                    Try increasing <MathText text={'$\\eta$'} /> above <strong className="font-mono">1.8</strong> on the Quadratic Bowl preset to watch the optimizer overshoot and explode — the exact same phenomenon machine learning engineers tune every day!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Pi & Pixels Computer Science Ecosystem Promo Strip */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white p-6 sm:p-8 shadow-lg border border-blue-800/60 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/35 text-sky-200 text-[11px] font-extrabold uppercase tracking-wider">
                <Zap className="h-3.5 w-3.5 text-sky-300" />
                Built by Pi &amp; Pixels — Academy of Computer Science
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                Love Visual Learning? Explore Our Free ICSE, ISC &amp; CS Ecosystem
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Guided by <strong>Subhasis Das (Subhasis Sir)</strong> in Shyamnagar, West Bengal — mastering Java, Python, Boolean Algebra, Data Structures, AI &amp; Data Science from Class VI to B.Tech / BCA / MCA.
              </p>
            </div>
            {onOpenPortal && (
              <button
                type="button"
                onClick={onOpenPortal}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold shadow-md transition-colors"
              >
                <LayoutDashboard className="h-4 w-4 text-sky-200" />
                Join Free Student Portal
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                icon: BookOpen,
                title: 'Free CS Study Hub',
                desc: 'Chapter-wise ICSE & ISC notes (Classes 8–12) with SVG diagrams & code.',
                cta: 'Open Notes',
                action: onOpenNotes,
                href: '/notes/',
              },
              {
                icon: FileCheck2,
                title: 'Free Sample Papers',
                desc: 'CISCE pattern 100-mark & 70-mark mock papers with printable PDFs.',
                cta: 'Browse Papers',
                action: onOpenSamplePapers,
                href: '/sample-papers/',
              },
              {
                icon: FileText,
                title: 'Board PYQs (2023–26)',
                desc: 'Official ICSE Class 10 & ISC Class 12 board papers with solutions.',
                cta: 'Explore PYQs',
                action: onOpenPyqs,
                href: '/pyqs/',
              },
              {
                icon: Cpu,
                title: 'Logic Gate Lab',
                desc: 'Build digital circuits, auto-generate from Boolean expressions & K-Maps.',
                cta: 'Open Logic Lab',
                action: onOpenLogicLab,
                href: '/logic-lab/',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.title}
                  href={card.href}
                  onClick={(e) => {
                    if (card.action) {
                      e.preventDefault();
                      card.action(e);
                    }
                  }}
                  className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-sky-300/45 p-4 flex flex-col justify-between gap-3 transition-all group"
                >
                  <div className="space-y-1.5">
                    <Icon className="h-5 w-5 text-sky-300" />
                    <h3 className="text-sm font-extrabold text-white">{card.title}</h3>
                    <p className="text-xs text-blue-200/85 leading-relaxed">{card.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-sky-300 group-hover:text-white">
                    {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CalculusLabPage;