// Client-side Symbolic & Numeric Calculus Engine for Pi & Pixels Calculus Lab
// Uses nerdamer for symbolic diff/integrate/LaTeX and fast compiled JS functions for 60fps Canvas graphing.
import nerdamer from 'nerdamer';

export const CALCULUS_PRESETS = {
  derivative: [
    { label: 'Cubic Curve', expr: 'x^3 - 3*x', x0: 1.2, dx: 0.8, note: 'Classic peaks, valley & inflection at x = 0' },
    { label: 'Damped Wave', expr: 'sin(2*x)*exp(-0.2*x)', x0: 0.6, dx: 0.6, note: 'Product + Chain Rule with decaying oscillation' },
    { label: 'Sharp Corner |x|', expr: 'abs(x - 1) + 0.5', x0: 1, dx: 0.5, note: 'LHD = -1 ≠ RHD = +1 (not differentiable at x = 1)' },
    { label: 'Rational Asymptote', expr: 'x / (x^2 + 1)', x0: 0.5, dx: 0.7, note: 'Quotient Rule with smooth global extrema at x = ±1' },
    { label: 'Trig Wave', expr: 'sin(x) + 0.5*cos(2*x)', x0: 0.8, dx: 0.6, note: 'Periodic slopes & turning points' },
  ],
  integral: [
    { label: 'Sine Wave (Net vs Total)', expr: 'sin(x)', a: 0, b: 6.283, note: 'Net integral = 0 over [0, 2π], geometric area = 4' },
    { label: 'Parabola Arch', expr: '4 - x^2', a: -2, b: 2, note: 'Classic positive arch area = 32/3 ≈ 10.67' },
    { label: 'Cubic Signed Area', expr: 'x^3 - 4*x', a: -2, b: 2, note: 'Symmetric odd function: positive & negative lobes cancel' },
    { label: 'Gaussian Bell (Numeric)', expr: 'exp(-x^2)', a: -2, b: 2, note: 'No elementary antiderivative — solved via Adaptive Simpson' },
    { label: 'Exponential Growth', expr: 'exp(0.5*x)', a: 0, b: 3, note: 'Area grows proportionally to curve height' },
  ],
  between: [
    { label: 'Line & Parabola', f: '2*x + 3', g: 'x^2', a: -1, b: 3, note: 'Intersects cleanly at x = -1 and x = 3' },
    { label: 'Two Parabolas', f: '4 - x^2', g: 'x^2 - 4', a: -2, b: 2, note: 'Symmetric lens region between x = -2 and x = 2' },
    { label: 'Sin vs Cos', f: 'sin(x)', g: 'cos(x)', a: 0.785, b: 3.927, note: 'Intersects at π/4 and 5π/4; area = 2√2 ≈ 2.83' },
    { label: 'Cubic vs Line', f: 'x^3 - 2*x', g: '2*x', a: -2, b: 2, note: 'Curves cross at x = 0 — upper & lower swap sides!' },
  ],
  gradient: [
    { label: 'Double-Well Loss', expr: '0.25*x^4 - 1.5*x^2 + 0.4*x + 3', x0: -2.5, lr: 0.12, note: 'Two minima (local vs global) — test starting point & learning rate!' },
    { label: 'Quadratic Bowl (MSE)', expr: '0.5*(x - 1)^2 + 0.5', x0: -3.2, lr: 0.35, note: 'Convex loss: try lr = 0.2 (smooth), 1.8 (oscillates), 2.1 (explodes)' },
    { label: 'Wavy Non-Convex', expr: '0.15*x^2 + cos(2*x) + 1.5', x0: 3.4, lr: 0.15, note: 'Shows how Gradient Descent can get trapped in a local minimum' },
  ],
};

// Normalizes user-typed math notation into clean Nerdamer syntax
export const normalizeMathInput = (raw = '') => {
  let s = String(raw || '').trim();
  if (!s) return '';

  // Unicode math symbols -> ASCII
  s = s
    .replace(/−|–|—/g, '-')
    .replace(/×|·/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/π/gi, 'pi')
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/\|([^|]+)\|/g, 'abs($1)');

  // Map ln(...) to log(...) because Nerdamer treats log() as natural logarithm
  s = s.replace(/\bln\s*\(/gi, 'log(');

  // Convert e^(...) or e^x -> exp(...) for reliable symbolic integration & differentiation
  s = s.replace(/\be\s*\^\s*\(([^()]+)\)/g, 'exp($1)');
  s = s.replace(/\be\s*\^\s*(-?[a-zA-Z0-9_.]+)/g, 'exp($1)');

  // Protect known function names before inserting implicit multiplication
  const fnNames = [
    'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh',
    'sin', 'cos', 'tan', 'sec', 'csc', 'cot',
    'sqrt', 'cbrt', 'abs', 'exp', 'log10', 'log',
  ];
  const placeholders = [];
  const fnRegex = new RegExp(`\\b(${fnNames.join('|')})\\s*(?=\\()`, 'gi');
  s = s.replace(fnRegex, (m) => {
    const idx = placeholders.length;
    placeholders.push(m.toLowerCase().trim());
    return `@@FN${idx}@@`;
  });

  // Protect constants pi
  s = s.replace(/\bpi\b/gi, '@@PI@@');

  // Insert implicit multiplication: 2x -> 2*x, 2( -> 2*(, )( -> )*(, )x -> )*x, x( -> x*(, 2@@FN -> 2*@@FN
  s = s
    .replace(/(\d)\s*([xX(]|@@FN|@@PI@@)/g, '$1*$2')
    .replace(/(\))\s*([xX\d(]|@@FN|@@PI@@)/g, '$1*$2')
    .replace(/([xX]|@@PI@@)\s*(\(|@@FN|@@PI@@|\d)/g, '$1*$2')
    .replace(/([xX])\s*([xX])/g, '$1*$2');

  // Restore placeholders
  s = s.replace(/@@PI@@/g, 'pi');
  s = s.replace(/@@FN(\d+)@@/g, (_, idx) => placeholders[Number(idx)]);

  return s.replace(/X/g, 'x');
};

// Cleans Nerdamer's LaTeX output so natural logs display as \ln and formatting looks textbook-ready
const polishLatex = (tex = '') =>
  String(tex || '')
    .replace(/\\log\s*\(/g, '\\ln(')
    .replace(/\\cdot\s*(?=[a-zA-Z\\])/g, ' ')
    .trim();

// Safe fast JS numeric evaluator (fallback if Nerdamer buildFunction fails on an edge case)
const buildFallbackJsEvaluator = (exprStr) => {
  try {
    const jsExpr = exprStr
      .replace(/\^/g, '**')
      .replace(/\bpi\b/gi, 'Math.PI')
      .replace(/\be\b/g, 'Math.E')
      .replace(/\b(asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|cbrt|abs|exp|log10|log)\b/g, 'Math.$1')
      .replace(/\bsec\(([^)]+)\)/g, '(1/Math.cos($1))')
      .replace(/\bcsc\(([^)]+)\)/g, '(1/Math.sin($1))')
      .replace(/\bcot\(([^)]+)\)/g, '(1/Math.tan($1))');

    // Allow only safe math identifiers, digits, operators, and Math.* calls
    const stripped = jsExpr.replace(/Math\.(PI|E|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|cbrt|abs|exp|log10|log)/g, '');
    if (/[^0-9xX+\-*/().,\s]/.test(stripped)) return null;

    // eslint-disable-next-line no-new-func
    const rawFn = new Function('x', `return (${jsExpr});`);
    return (x) => {
      try {
        const v = Number(rawFn(x));
        return Number.isFinite(v) ? v : NaN;
      } catch {
        return NaN;
      }
    };
  } catch {
    return null;
  }
};

const compileSafeEvaluator = (nerdExpr, exprText) => {
  try {
    if (nerdExpr && typeof nerdExpr.buildFunction === 'function') {
      const built = nerdExpr.buildFunction(['x']);
      // Smoke test at a regular point
      const testVal = built(1.234);
      if (typeof testVal === 'number') {
        return (x) => {
          try {
            const v = Number(built(x));
            return Number.isFinite(v) ? v : NaN;
          } catch {
            return NaN;
          }
        };
      }
    }
  } catch {
    // Fall through to JS fallback
  }
  return buildFallbackJsEvaluator(exprText);
};

// Calls Nerdamer calculus ops safely across v1 and v2 APIs
const safeNerdamerDiff = (exprStr) => {
  try {
    if (typeof nerdamer.diff === 'function') {
      return nerdamer.diff(exprStr, 'x');
    }
    return nerdamer(`diff(${exprStr}, x)`);
  } catch {
    return null;
  }
};

const safeNerdamerIntegrate = (exprStr) => {
  try {
    if (typeof nerdamer.integrate === 'function') {
      return nerdamer.integrate(exprStr, 'x');
    }
    return nerdamer(`integrate(${exprStr}, x)`);
  } catch {
    return null;
  }
};

// Detects symbolic expressions containing abs() where Nerdamer's derivative uses sign() or fails
const hasAbsFunction = (exprStr) => /\babs\s*\(/i.test(exprStr);

// Main parser: compiles f(x), f'(x), f''(x), and symbolic antiderivative F(x)
export const parseCalculusFunction = (rawInput) => {
  const normalized = normalizeMathInput(rawInput);
  if (!normalized) {
    return { ok: false, error: 'Enter a mathematical expression in terms of x (e.g. x^3 - 3*x).' };
  }

  try {
    const fExpr = nerdamer(normalized);
    const fText = fExpr.text();
    const fTex = polishLatex(fExpr.toTeX());
    const fFn = compileSafeEvaluator(fExpr, normalized);

    if (!fFn) {
      return { ok: false, error: 'Could not evaluate this expression. Use x as the variable.' };
    }

    // Check that it produces finite numbers somewhere on [-10, 10]
    let validSamples = 0;
    for (let x = -5; x <= 5; x += 0.5) {
      if (Number.isFinite(fFn(x + 0.13))) validSamples++;
    }
    if (validSamples === 0) {
      return { ok: false, error: 'Expression did not produce real numeric values on [-5, 5].' };
    }

    // 1st Derivative
    let d1Expr = null;
    let d1Tex = '';
    let d1Text = '';
    let d1Fn = null;

    if (!hasAbsFunction(normalized)) {
      d1Expr = safeNerdamerDiff(normalized);
      if (d1Expr) {
        d1Text = d1Expr.text();
        if (!/\bdiff\s*\(/i.test(d1Text)) {
          d1Tex = polishLatex(d1Expr.toTeX());
          d1Fn = compileSafeEvaluator(d1Expr, d1Text);
        }
      }
    } else {
      d1Tex = '\\text{Piecewise (corner where argument} = 0\\text{)}';
    }
    if (!d1Fn) {
      d1Fn = (x) => numericalDerivative(fFn, x);
    }

    // 2nd Derivative
    let d2Expr = null;
    let d2Tex = '';
    let d2Text = '';
    let d2Fn = null;
    if (d1Expr && d1Text && !/\bdiff\s*\(/i.test(d1Text)) {
      d2Expr = safeNerdamerDiff(d1Text);
      if (d2Expr) {
        d2Text = d2Expr.text();
        if (!/\bdiff\s*\(/i.test(d2Text)) {
          d2Tex = polishLatex(d2Expr.toTeX());
          d2Fn = compileSafeEvaluator(d2Expr, d2Text);
        }
      }
    }
    if (!d2Fn) {
      d2Fn = (x) => numericalSecondDerivative(fFn, x);
    }

    // Symbolic Antiderivative F(x)
    let intExpr = null;
    let intText = '';
    let intTex = '';
    let intFn = null;
    let isElementaryIntegral = false;

    if (!hasAbsFunction(normalized)) {
      intExpr = safeNerdamerIntegrate(normalized);
      if (intExpr) {
        intText = intExpr.text();
        if (intText && !/\bintegrate\s*\(/i.test(intText) && !/\b(?:erf|Si|Ci|Ei|li)\s*\(/i.test(intText)) {
          intTex = polishLatex(intExpr.toTeX());
          intFn = compileSafeEvaluator(intExpr, intText);
          if (intFn) isElementaryIntegral = true;
        }
      }
    }

    return {
      ok: true,
      normalized,
      fText,
      fTex,
      fFn,
      d1Text,
      d1Tex,
      d1Fn,
      d2Text,
      d2Tex,
      d2Fn,
      intText,
      intTex,
      intFn,
      isElementaryIntegral,
    };
  } catch (err) {
    return {
      ok: false,
      error: `Invalid expression syntax (${err?.message || 'check parentheses & operators'}).`,
    };
  }
};

// Generates concise educational rule hints based on the expression structure
export const buildDifferentiationSteps = (parsed) => {
  if (!parsed?.ok) return [];
  const expr = parsed.normalized;
  const steps = [];

  steps.push({
    rule: 'Given Function',
    latex: `f(x) = ${parsed.fTex}`,
    note: 'Identify the structure (sum, product, quotient, or composite function).',
  });

  if (/[+-]/.test(expr.replace(/\([^)]*\)/g, ''))) {
    steps.push({
      rule: 'Sum / Difference Rule',
      latex: `\\dfrac{d}{dx}[u(x) \\pm v(x)] = u'(x) \\pm v'(x)`,
      note: 'Differentiate each separated term independently.',
    });
  }
  if (/\//.test(expr)) {
    steps.push({
      rule: 'Quotient Rule',
      latex: `\\dfrac{d}{dx}\\left[\\dfrac{u}{v}\\right] = \\dfrac{v\\,u' - u\\,v'}{v^2}`,
      note: 'Low d-high minus high d-low, over low squared.',
    });
  }
  if (/\*.*(x|sin|cos|tan|exp|log|sqrt)/i.test(expr) && /(x|sin|cos|tan|exp|log|sqrt).*\*/i.test(expr)) {
    steps.push({
      rule: 'Product Rule',
      latex: `\\dfrac{d}{dx}[u \\cdot v] = u'v + uv'`,
      note: 'Differentiate one factor at a time while keeping the other constant.',
    });
  }
  if (/(sin|cos|tan|exp|log|sqrt)\s*\([^x)]*x[^)]*\)/i.test(expr) && !/(sin|cos|tan|exp|log|sqrt)\(x\)/i.test(expr)) {
    steps.push({
      rule: 'Chain Rule',
      latex: `\\dfrac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)`,
      note: 'Differentiate the outer function first, then multiply by the derivative of the inner argument.',
    });
  }
  if (/x\s*\^/.test(expr)) {
    steps.push({
      rule: 'Power Rule',
      latex: `\\dfrac{d}{dx}(x^n) = n x^{n-1}`,
      note: 'Bring down the exponent as a coefficient and subtract 1 from the power.',
    });
  }

  if (parsed.d1Tex) {
    steps.push({
      rule: 'Simplified Derivative',
      latex: `f'(x) = ${parsed.d1Tex}`,
      note: 'This formula gives the exact instantaneous slope at every differentiable point x.',
    });
  }

  return steps;
};

export const numericalDerivative = (fn, x, h = 1e-5) => {
  const y1 = fn(x + h);
  const y0 = fn(x - h);
  if (!Number.isFinite(y1) || !Number.isFinite(y0)) return NaN;
  return (y1 - y0) / (2 * h);
};

export const numericalSecondDerivative = (fn, x, h = 1e-4) => {
  const yp = fn(x + h);
  const yc = fn(x);
  const ym = fn(x - h);
  if (!Number.isFinite(yp) || !Number.isFinite(yc) || !Number.isFinite(ym)) return NaN;
  return (yp - 2 * yc + ym) / (h * h);
};

// Detects sharp corners (like |x|) or discontinuities by comparing Left-Hand & Right-Hand Derivatives
export const inspectDifferentiability = (fn, x0) => {
  const h = 1e-4;
  const y0 = fn(x0);
  const yLeft = fn(x0 - h);
  const yRight = fn(x0 + h);

  if (!Number.isFinite(y0) || !Number.isFinite(yLeft) || !Number.isFinite(yRight)) {
    return {
      differentiable: false,
      reason: 'discontinuity',
      lhd: NaN,
      rhd: NaN,
      slope: NaN,
    };
  }

  const lhd = (y0 - yLeft) / h;
  const rhd = (yRight - y0) / h;
  const diff = Math.abs(lhd - rhd);
  const scale = Math.max(1, Math.abs(lhd), Math.abs(rhd));

  if (!Number.isFinite(lhd) || !Number.isFinite(rhd) || scale > 1e5) {
    return {
      differentiable: false,
      reason: 'vertical-tangent',
      lhd,
      rhd,
      slope: NaN,
    };
  }

  if (diff / scale > 0.08 && diff > 0.05) {
    return {
      differentiable: false,
      reason: 'corner',
      lhd,
      rhd,
      slope: NaN,
    };
  }

  return {
    differentiable: true,
    reason: 'smooth',
    lhd,
    rhd,
    slope: (lhd + rhd) / 2,
  };
};

// Adaptive Simpson's Quadrature for high-precision definite integration
const simpsonStep = (fn, a, b) => {
  const mid = (a + b) / 2;
  const fa = fn(a);
  const fm = fn(mid);
  const fb = fn(b);
  if (!Number.isFinite(fa) || !Number.isFinite(fm) || !Number.isFinite(fb)) return 0;
  return ((b - a) / 6) * (fa + 4 * fm + fb);
};

const adaptiveSimpsonRecursive = (fn, a, b, tol, whole, depth) => {
  const mid = (a + b) / 2;
  const left = simpsonStep(fn, a, mid);
  const right = simpsonStep(fn, mid, b);
  const delta = left + right - whole;
  if (depth <= 0 || Math.abs(delta) <= 15 * tol) {
    return left + right + delta / 15;
  }
  return (
    adaptiveSimpsonRecursive(fn, a, mid, tol / 2, left, depth - 1) +
    adaptiveSimpsonRecursive(fn, mid, b, tol / 2, right, depth - 1)
  );
};

export const definiteIntegral = (fn, a, b, panels = 24) => {
  if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(b - a) < 1e-12) return 0;
  const sign = a <= b ? 1 : -1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const step = (hi - lo) / panels;
  let total = 0;

  for (let i = 0; i < panels; i++) {
    const x0 = lo + i * step;
    const x1 = lo + (i + 1) * step;
    const whole = simpsonStep(fn, x0, x1);
    total += adaptiveSimpsonRecursive(fn, x0, x1, 1e-6, whole, 8);
  }
  return sign * total;
};

export const computeAreaUnderCurve = (fn, a, b) => {
  const signedArea = definiteIntegral(fn, a, b);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const positiveArea = definiteIntegral((x) => {
    const v = fn(x);
    return Number.isFinite(v) && v > 0 ? v : 0;
  }, lo, hi);
  const negativeArea = definiteIntegral((x) => {
    const v = fn(x);
    return Number.isFinite(v) && v < 0 ? Math.abs(v) : 0;
  }, lo, hi);

  return {
    signedArea,
    totalGeometricArea: positiveArea + negativeArea,
    positiveArea,
    negativeArea,
  };
};

export const computeAreaBetweenCurves = (fFn, gFn, a, b) => {
  const signedDiff = definiteIntegral((x) => fFn(x) - gFn(x), a, b);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const enclosedArea = definiteIntegral((x) => Math.abs(fFn(x) - gFn(x)), lo, hi);
  return { signedDiff, enclosedArea };
};

export const computeRiemannSum = (fn, a, b, n = 12, method = 'midpoint') => {
  const count = Math.max(1, Math.min(200, Math.round(n)));
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const sign = a <= b ? 1 : -1;
  if (hi - lo < 1e-9) return { sum: 0, rects: [] };

  const dx = (hi - lo) / count;
  const rects = [];
  let sum = 0;

  for (let i = 0; i < count; i++) {
    const x0 = lo + i * dx;
    const x1 = x0 + dx;
    if (method === 'trapezoid') {
      const y0 = fn(x0);
      const y1 = fn(x1);
      const h0 = Number.isFinite(y0) ? y0 : 0;
      const h1 = Number.isFinite(y1) ? y1 : 0;
      sum += ((h0 + h1) / 2) * dx;
      rects.push({ x0, x1, h0, h1, isTrapezoid: true });
    } else {
      const sampleX =
        method === 'left' ? x0 : method === 'right' ? x1 : (x0 + x1) / 2;
      const y = fn(sampleX);
      const h = Number.isFinite(y) ? y : 0;
      sum += h * dx;
      rects.push({ x0, x1, sampleX, height: h, isTrapezoid: false });
    }
  }

  return { sum: sign * sum, rects };
};

// Finds real roots of fn(x) = 0 inside [xMin, xMax] using scanning + bisection refinement
export const findRootsInRange = (fn, xMin, xMax, samples = 360) => {
  const roots = [];
  const step = (xMax - xMin) / samples;
  let prevX = xMin;
  let prevY = fn(prevX);

  const addRoot = (rx) => {
    if (!Number.isFinite(rx) || rx < xMin - 1e-4 || rx > xMax + 1e-4) return;
    const val = Math.abs(fn(rx));
    if (!Number.isFinite(val) || val > 0.15) return; // guard against vertical asymptote sign flips
    if (!roots.some((existing) => Math.abs(existing - rx) < 0.04)) {
      roots.push(rx);
    }
  };

  for (let i = 1; i <= samples; i++) {
    const x = xMin + i * step;
    const y = fn(x);

    if (Number.isFinite(y) && Math.abs(y) < 1e-6) {
      addRoot(x);
    } else if (Number.isFinite(prevY) && Number.isFinite(y) && prevY * y < 0) {
      // Skip huge jumps caused by vertical asymptotes (e.g., tan(x), 1/x)
      if (Math.abs(y - prevY) < 80) {
        let lo = prevX;
        let hi = x;
        let fLo = prevY;
        for (let iter = 0; iter < 28; iter++) {
          const mid = (lo + hi) / 2;
          const fMid = fn(mid);
          if (!Number.isFinite(fMid)) break;
          if (fLo * fMid <= 0) {
            hi = mid;
          } else {
            lo = mid;
            fLo = fMid;
          }
        }
        addRoot((lo + hi) / 2);
      }
    }

    prevX = x;
    prevY = y;
  }

  return roots.sort((a, b) => a - b);
};

// Auto-exam analysis of f(x) over the visible window
export const analyzeFunctionWindow = (fFn, d1Fn, d2Fn, xMin = -8, xMax = 8) => {
  const xIntercepts = findRootsInRange(fFn, xMin, xMax, 320).slice(0, 8);
  const yIntercept = fFn(0);

  const critXs = findRootsInRange(d1Fn, xMin, xMax, 320).slice(0, 8);
  const criticalPoints = critXs.map((cx) => {
    const cy = fFn(cx);
    const curv = d2Fn(cx);
    let kind = 'stationary';
    if (Number.isFinite(curv)) {
      if (curv > 1e-3) kind = 'min';
      else if (curv < -1e-3) kind = 'max';
    }
    return { x: cx, y: cy, kind };
  });

  const inflXs = findRootsInRange(d2Fn, xMin, xMax, 280).slice(0, 6);
  const inflectionPoints = inflXs
    .filter((ix) => {
      const left = d2Fn(ix - 0.05);
      const right = d2Fn(ix + 0.05);
      return Number.isFinite(left) && Number.isFinite(right) && left * right < 0;
    })
    .map((ix) => ({ x: ix, y: fFn(ix) }));

  return {
    xIntercepts,
    yIntercept: Number.isFinite(yIntercept) ? yIntercept : null,
    criticalPoints,
    inflectionPoints,
  };
};

// Simulates AI Gradient Descent: x_{n+1} = x_n - lr * f'(x_n)
export const runGradientDescent = (fFn, d1Fn, startX, learningRate = 0.15, maxSteps = 30) => {
  const path = [];
  let x = Number(startX) || 0;

  for (let step = 0; step <= maxSteps; step++) {
    const y = fFn(x);
    const grad = d1Fn(x);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(grad)) {
      return { path, status: 'diverged' };
    }
    path.push({ step, x, y, grad });

    if (Math.abs(grad) < 1e-3) {
      return { path, status: 'converged' };
    }
    const nextX = x - learningRate * grad;
    if (!Number.isFinite(nextX) || Math.abs(nextX) > 1e4) {
      return { path, status: 'diverged' };
    }
    x = nextX;
  }

  return { path, status: 'running' };
};

export const formatNum = (val, decimals = 3) => {
  if (!Number.isFinite(val)) return 'Undefined';
  const cleaned = Math.abs(val) < 1e-9 ? 0 : val;
  return Number(cleaned.toFixed(decimals)).toString();
};