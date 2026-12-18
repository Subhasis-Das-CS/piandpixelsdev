import React, { useRef, useEffect, useCallback, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Grid } from 'lucide-react';
import { formatNum } from '../../utils/calculusEngine';

const DEFAULT_VIEW = { xMin: -6, xMax: 6, yMin: -4.5, yMax: 4.5 };

const niceTickStep = (range, targetTicks = 8) => {
  const rough = range / targetTicks;
  const pow10 = Math.pow(10, Math.floor(Math.log10(Math.max(rough, 1e-9))));
  const norm = rough / pow10;
  let step = 1;
  if (norm < 1.5) step = 1;
  else if (norm < 3) step = 2;
  else if (norm < 7) step = 5;
  else step = 10;
  return step * pow10;
};

const formatPiLabel = (k) => {
  if (k === 0) return '0';
  if (k === 2) return 'π';
  if (k === -2) return '-π';
  if (k === 1) return 'π/2';
  if (k === -1) return '-π/2';
  if (k % 2 === 0) return `${k / 2}π`;
  return `${k}π/2`;
};

const CalculusCanvas = ({
  mode = 'derivative', // 'derivative' | 'integral' | 'between' | 'gradient'
  fParsed,
  gParsed,
  // Derivative mode props
  x0 = 1,
  dx = 0.8,
  onChangeX0,
  onChangeDx,
  showTangent = true,
  showNormal = false,
  showSecant = true,
  showFirstDeriv = true,
  showSecondDeriv = false,
  analysis = null,
  // Integral & Between modes props
  boundA = -2,
  boundB = 2,
  onChangeBounds,
  riemannEnabled = true,
  riemannRects = [],
  showAntiderivFamily = false,
  constantC = 0,
  intersections = [],
  // Gradient Descent mode props
  gdPath = [],
  gdActiveStep = 0,
  // Optional ref forwarder for PDF snapshot export
  onCanvasElement = null,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [view, setView] = useState(DEFAULT_VIEW);
  const [piGrid, setPiGrid] = useState(false);
  const [hoverPt, setHoverPt] = useState(null);
  const [size, setSize] = useState({ width: 760, height: 460 });

  // Active gesture state: { type: 'pan' | 'pinch' | 'x0' | 'x1' | 'a' | 'b', ... }
  const dragStateRef = useRef(null);

  // Live snapshot ref so native non-passive touch listeners never tear down mid-pinch
  const latestRef = useRef({});
  latestRef.current = {
    view,
    size,
    mode,
    fParsed,
    x0,
    dx,
    showSecant,
    boundA,
    boundB,
    onChangeX0,
    onChangeDx,
    onChangeBounds,
  };

  useEffect(() => {
    if (onCanvasElement && canvasRef.current) {
      onCanvasElement(canvasRef.current);
    }
  }, [onCanvasElement, size]);

  // Responsive canvas sizing
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      const w = Math.max(280, Math.floor(rect.width));
      const h = Math.max(320, Math.min(520, Math.floor(w * 0.62)));
      setSize({ width: w, height: h });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toCanvasX = useCallback(
    (wx, v = view, w = size.width) => ((wx - v.xMin) / (v.xMax - v.xMin)) * w,
    [view, size.width]
  );

  const toCanvasY = useCallback(
    (wy, v = view, h = size.height) => h - ((wy - v.yMin) / (v.yMax - v.yMin)) * h,
    [view, size.height]
  );

  const toWorldX = useCallback(
    (px, v = view, w = size.width) => v.xMin + (px / w) * (v.xMax - v.xMin),
    [view, size.width]
  );

  const toWorldY = useCallback(
    (py, v = view, h = size.height) => v.yMin + ((h - py) / h) * (v.yMax - v.yMin),
    [view, size.height]
  );

  const zoomAt = useCallback(
    (factor, centerPx = size.width / 2, centerPy = size.height / 2) => {
      setView((v) => {
        const wx = toWorldX(centerPx, v, size.width);
        const wy = toWorldY(centerPy, v, size.height);
        const nextSpanX = Math.max(0.4, Math.min(200, (v.xMax - v.xMin) * factor));
        const nextSpanY = Math.max(0.4, Math.min(200, (v.yMax - v.yMin) * factor));
        const ratioX = (wx - v.xMin) / (v.xMax - v.xMin);
        const ratioY = (wy - v.yMin) / (v.yMax - v.yMin);
        return {
          xMin: wx - ratioX * nextSpanX,
          xMax: wx + (1 - ratioX) * nextSpanX,
          yMin: wy - ratioY * nextSpanY,
          yMax: wy + (1 - ratioY) * nextSpanY,
        };
      });
    },
    [size.width, size.height, toWorldX, toWorldY]
  );

  // Wheel zoom (non-passive so page doesn't jump while zooming graph)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      zoomAt(e.deltaY > 0 ? 1.14 : 0.88, px, py);
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  // Native non-passive Touch Gestures: 1-finger handle drag/pan + 2-finger pinch-to-zoom & pan
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const getCanvasPos = (touch) => {
      const rect = canvas.getBoundingClientRect();
      return { px: touch.clientX - rect.left, py: touch.clientY - rect.top };
    };

    const startPinch = (t1, t2) => {
      const { view: v, size: s } = latestRef.current;
      const p1 = getCanvasPos(t1);
      const p2 = getCanvasPos(t2);
      const startDist = Math.max(10, Math.hypot(p2.px - p1.px, p2.py - p1.py));
      const midPx = (p1.px + p2.px) / 2;
      const midPy = (p1.py + p2.py) / 2;
      const anchorWx = v.xMin + (midPx / s.width) * (v.xMax - v.xMin);
      const anchorWy = v.yMin + ((s.height - midPy) / s.height) * (v.yMax - v.yMin);

      dragStateRef.current = {
        type: 'pinch',
        startDist,
        startView: { ...v },
        anchorWx,
        anchorWy,
      };
      setHoverPt(null);
    };

    const startSingleTouch = (touch, allowHandles = true) => {
      const {
        view: v,
        size: s,
        mode: m,
        fParsed: fp,
        x0: curX0,
        dx: curDx,
        showSecant: secOn,
        boundA: curA,
        boundB: curB,
      } = latestRef.current;

      const { px, py } = getCanvasPos(touch);
      const mapX = (wx) => ((wx - v.xMin) / (v.xMax - v.xMin)) * s.width;
      const mapY = (wy) => s.height - ((wy - v.yMin) / (v.yMax - v.yMin)) * s.height;

      if (allowHandles) {
        const fFn = fp?.ok ? fp.fFn : null;
        const zeroY = Math.min(s.height - 18, Math.max(18, mapY(0)));
        const hitRadius = 26;

        if ((m === 'derivative' || m === 'gradient') && fFn) {
          const y0 = fFn(curX0);
          if (Number.isFinite(y0) && Math.hypot(px - mapX(curX0), py - mapY(y0)) < hitRadius) {
            dragStateRef.current = { type: 'x0' };
            return;
          }
          if (m === 'derivative' && secOn) {
            const x1 = curX0 + curDx;
            const y1 = fFn(x1);
            if (Number.isFinite(y1) && Math.hypot(px - mapX(x1), py - mapY(y1)) < hitRadius) {
              dragStateRef.current = { type: 'x1' };
              return;
            }
          }
        }

        if (m === 'integral' || m === 'between') {
          if (Math.hypot(px - mapX(curA), py - zeroY) < hitRadius || Math.abs(px - mapX(curA)) < 14) {
            dragStateRef.current = { type: 'a' };
            return;
          }
          if (Math.hypot(px - mapX(curB), py - zeroY) < hitRadius || Math.abs(px - mapX(curB)) < 14) {
            dragStateRef.current = { type: 'b' };
            return;
          }
        }
      }

      dragStateRef.current = {
        type: 'pan',
        startPx: px,
        startPy: py,
        startView: { ...v },
      };
    };

    const onTouchStart = (e) => {
      if (e.touches.length >= 2) {
        e.preventDefault();
        startPinch(e.touches[0], e.touches[1]);
      } else if (e.touches.length === 1) {
        e.preventDefault();
        startSingleTouch(e.touches[0], true);
      }
    };

    const onTouchMove = (e) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      e.preventDefault();

      const {
        view: v,
        size: s,
        x0: curX0,
        boundA: curA,
        boundB: curB,
        onChangeX0: setX0Cb,
        onChangeDx: setDxCb,
        onChangeBounds: setBoundsCb,
      } = latestRef.current;

      if (e.touches.length >= 2) {
        if (drag.type !== 'pinch') {
          startPinch(e.touches[0], e.touches[1]);
          return;
        }
        const p1 = getCanvasPos(e.touches[0]);
        const p2 = getCanvasPos(e.touches[1]);
        const curDist = Math.max(10, Math.hypot(p2.px - p1.px, p2.py - p1.py));
        const curMidPx = (p1.px + p2.px) / 2;
        const curMidPy = (p1.py + p2.py) / 2;

        const scaleFactor = drag.startDist / curDist;
        const startSpanX = drag.startView.xMax - drag.startView.xMin;
        const startSpanY = drag.startView.yMax - drag.startView.yMin;

        const nextSpanX = Math.max(0.4, Math.min(200, startSpanX * scaleFactor));
        const actualRatio = nextSpanX / startSpanX;
        const nextSpanY = Math.max(0.4, Math.min(200, startSpanY * actualRatio));

        const rx = curMidPx / s.width;
        const ry = (s.height - curMidPy) / s.height;

        const nextXMin = drag.anchorWx - rx * nextSpanX;
        const nextYMin = drag.anchorWy - ry * nextSpanY;

        setView({
          xMin: nextXMin,
          xMax: nextXMin + nextSpanX,
          yMin: nextYMin,
          yMax: nextYMin + nextSpanY,
        });
        return;
      }

      if (e.touches.length === 1) {
        const { px, py } = getCanvasPos(e.touches[0]);
        const wx = v.xMin + (px / s.width) * (v.xMax - v.xMin);
        const wy = v.yMin + ((s.height - py) / s.height) * (v.yMax - v.yMin);
        setHoverPt({ x: wx, y: wy });

        if (drag.type === 'x0' && setX0Cb) {
          setX0Cb(Number(wx.toFixed(2)));
          return;
        }
        if (drag.type === 'x1' && setDxCb) {
          const nextDx = Number((wx - curX0).toFixed(2));
          setDxCb(Math.abs(nextDx) < 0.02 ? 0.02 : nextDx);
          return;
        }
        if (drag.type === 'a' && setBoundsCb) {
          setBoundsCb(Number(wx.toFixed(2)), curB);
          return;
        }
        if (drag.type === 'b' && setBoundsCb) {
          setBoundsCb(curA, Number(wx.toFixed(2)));
          return;
        }
        if (drag.type === 'pan') {
          const dxWorld = ((px - drag.startPx) / s.width) * (drag.startView.xMax - drag.startView.xMin);
          const dyWorld = ((py - drag.startPy) / s.height) * (drag.startView.yMax - drag.startView.yMin);
          setView({
            xMin: drag.startView.xMin - dxWorld,
            xMax: drag.startView.xMax - dxWorld,
            yMin: drag.startView.yMin + dyWorld,
            yMax: drag.startView.yMax + dyWorld,
          });
        }
      }
    };

    const onTouchEnd = (e) => {
      if (e.touches.length >= 2) {
        startPinch(e.touches[0], e.touches[1]);
      } else if (e.touches.length === 1) {
        // Re-anchor smoothly to the remaining finger so lifting 1 finger never jumps
        startSingleTouch(e.touches[0], false);
      } else {
        dragStateRef.current = null;
        setHoverPt(null);
      }
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd, { passive: false });
    canvas.addEventListener('touchcancel', onTouchEnd, { passive: false });

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  // Helper to plot any continuous curve safely across vertical asymptotes
  const strokeFunctionCurve = (ctx, fn, color, lineWidth = 2.5, dash = [], alpha = 1) => {
    if (!fn) return;
    const { width, height } = size;
    const steps = Math.max(420, width);
    const ySpan = view.yMax - view.yMin;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.globalAlpha = alpha;
    ctx.setLineDash(dash);
    ctx.beginPath();

    let drawing = false;
    let prevY = NaN;

    for (let i = 0; i <= steps; i++) {
      const px = (i / steps) * width;
      const wx = toWorldX(px);
      const wy = fn(wx);

      if (!Number.isFinite(wy) || Math.abs(wy) > 1e5) {
        drawing = false;
        prevY = NaN;
        continue;
      }

      if (Number.isFinite(prevY) && Math.abs(wy - prevY) > ySpan * 1.8) {
        drawing = false;
      }

      const py = toCanvasY(wy);
      if (!drawing) {
        ctx.moveTo(px, py);
        drawing = true;
      } else {
        ctx.lineTo(px, py);
      }
      prevY = wy;
    }

    ctx.stroke();
    ctx.restore();
  };

  // Main Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(size.width * dpr);
    canvas.height = Math.floor(size.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { width, height } = size;
    const fFn = fParsed?.ok ? fParsed.fFn : null;
    const d1Fn = fParsed?.ok ? fParsed.d1Fn : null;
    const d2Fn = fParsed?.ok ? fParsed.d2Fn : null;
    const gFn = gParsed?.ok ? gParsed.fFn : null;

    // 1. Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // 2. Gridlines & Ticks
    const xStep = piGrid ? Math.PI / 2 : niceTickStep(view.xMax - view.xMin, 9);
    const yStep = niceTickStep(view.yMax - view.yMin, 7);

    ctx.lineWidth = 1;
    ctx.strokeStyle = '#eef2f7';
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';

    const firstXTick = Math.ceil(view.xMin / xStep) * xStep;
    for (let wx = firstXTick; wx <= view.xMax + 1e-9; wx += xStep) {
      const px = toCanvasX(wx);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();
    }

    const firstYTick = Math.ceil(view.yMin / yStep) * yStep;
    for (let wy = firstYTick; wy <= view.yMax + 1e-9; wy += yStep) {
      const py = toCanvasY(wy);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();
    }

    // 3. Axes (X & Y)
    const zeroX = toCanvasX(0);
    const zeroY = toCanvasY(0);
    const axisLabelY = Math.min(height - 16, Math.max(14, zeroY + 15));
    const axisLabelX = Math.min(width - 36, Math.max(8, zeroX + 7));

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    if (zeroY >= 0 && zeroY <= height) {
      ctx.beginPath();
      ctx.moveTo(0, zeroY);
      ctx.lineTo(width, zeroY);
      ctx.stroke();
    }
    if (zeroX >= 0 && zeroX <= width) {
      ctx.beginPath();
      ctx.moveTo(zeroX, 0);
      ctx.lineTo(zeroX, height);
      ctx.stroke();
    }

    // Axis Tick Labels
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    for (let wx = firstXTick; wx <= view.xMax + 1e-9; wx += xStep) {
      if (Math.abs(wx) < xStep * 0.05) continue;
      const px = toCanvasX(wx);
      if (px < 18 || px > width - 18) continue;
      const lbl = piGrid ? formatPiLabel(Math.round(wx / (Math.PI / 2))) : formatNum(wx, 2);
      ctx.fillText(lbl, px, axisLabelY);
    }

    ctx.textAlign = 'left';
    for (let wy = firstYTick; wy <= view.yMax + 1e-9; wy += yStep) {
      if (Math.abs(wy) < yStep * 0.05) continue;
      const py = toCanvasY(wy);
      if (py < 14 || py > height - 10) continue;
      ctx.fillText(formatNum(wy, 2), axisLabelX, py + 4);
    }

    // 4. MODE-SPECIFIC SHADING & REGIONS
    if (mode === 'integral' && fFn) {
      const lo = Math.min(boundA, boundB);
      const hi = Math.max(boundA, boundB);
      const samples = 240;

      for (let i = 0; i < samples; i++) {
        const x1 = lo + (i / samples) * (hi - lo);
        const x2 = lo + ((i + 1) / samples) * (hi - lo);
        const y1 = fFn(x1);
        const y2 = fFn(x2);
        if (!Number.isFinite(y1) || !Number.isFinite(y2)) continue;
        const avgY = (y1 + y2) / 2;

        ctx.fillStyle = avgY >= 0 ? 'rgba(16, 185, 129, 0.22)' : 'rgba(244, 63, 94, 0.22)';
        ctx.beginPath();
        ctx.moveTo(toCanvasX(x1), zeroY);
        ctx.lineTo(toCanvasX(x1), toCanvasY(y1));
        ctx.lineTo(toCanvasX(x2), toCanvasY(y2));
        ctx.lineTo(toCanvasX(x2), zeroY);
        ctx.closePath();
        ctx.fill();
      }

      if (riemannEnabled && riemannRects.length > 0) {
        riemannRects.forEach((r) => {
          const px0 = toCanvasX(r.x0);
          const px1 = toCanvasX(r.x1);
          if (r.isTrapezoid) {
            const avg = (r.h0 + r.h1) / 2;
            ctx.fillStyle = avg >= 0 ? 'rgba(37, 99, 235, 0.14)' : 'rgba(225, 29, 72, 0.14)';
            ctx.strokeStyle = avg >= 0 ? 'rgba(29, 78, 216, 0.65)' : 'rgba(190, 18, 60, 0.65)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px0, zeroY);
            ctx.lineTo(px0, toCanvasY(r.h0));
            ctx.lineTo(px1, toCanvasY(r.h1));
            ctx.lineTo(px1, zeroY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            const pyH = toCanvasY(r.height);
            const top = Math.min(zeroY, pyH);
            const hRect = Math.abs(zeroY - pyH);
            ctx.fillStyle = r.height >= 0 ? 'rgba(37, 99, 235, 0.15)' : 'rgba(225, 29, 72, 0.15)';
            ctx.strokeStyle = r.height >= 0 ? 'rgba(29, 78, 216, 0.7)' : 'rgba(190, 18, 60, 0.7)';
            ctx.lineWidth = 1;
            ctx.fillRect(px0, top, Math.max(1, px1 - px0), hRect);
            ctx.strokeRect(px0, top, Math.max(1, px1 - px0), hRect);
          }
        });
      }

      if (showAntiderivFamily && fParsed?.isElementaryIntegral && fParsed.intFn) {
        [-3, -2, -1, 1, 2, 3].forEach((offset) => {
          strokeFunctionCurve(
            ctx,
            (x) => fParsed.intFn(x) + offset,
            '#94a3b8',
            1.2,
            [4, 4],
            0.55
          );
        });
        strokeFunctionCurve(
          ctx,
          (x) => fParsed.intFn(x) + constantC,
          '#7c3aed',
          2.2,
          [],
          0.95
        );
      }
    }

    if (mode === 'between' && fFn && gFn) {
      const lo = Math.min(boundA, boundB);
      const hi = Math.max(boundA, boundB);
      const samples = 240;

      for (let i = 0; i < samples; i++) {
        const x1 = lo + (i / samples) * (hi - lo);
        const x2 = lo + ((i + 1) / samples) * (hi - lo);
        const f1 = fFn(x1);
        const f2 = fFn(x2);
        const g1 = gFn(x1);
        const g2 = gFn(x2);
        if (!Number.isFinite(f1) || !Number.isFinite(f2) || !Number.isFinite(g1) || !Number.isFinite(g2)) {
          continue;
        }
        const fAbove = (f1 + f2) / 2 >= (g1 + g2) / 2;
        ctx.fillStyle = fAbove ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.28)';
        ctx.beginPath();
        ctx.moveTo(toCanvasX(x1), toCanvasY(f1));
        ctx.lineTo(toCanvasX(x2), toCanvasY(f2));
        ctx.lineTo(toCanvasX(x2), toCanvasY(g2));
        ctx.lineTo(toCanvasX(x1), toCanvasY(g1));
        ctx.closePath();
        ctx.fill();
      }
    }

    // 5. Derivative Overlay Curves
    if (mode === 'derivative') {
      if (showFirstDeriv && d1Fn) {
        strokeFunctionCurve(ctx, d1Fn, '#059669', 2, [6, 4], 0.85);
      }
      if (showSecondDeriv && d2Fn) {
        strokeFunctionCurve(ctx, d2Fn, '#9333ea', 1.8, [3, 4], 0.78);
      }
    }

    // 6. Primary Curve f(x) and Secondary Curve g(x)
    if (fFn) {
      strokeFunctionCurve(ctx, fFn, '#1d4ed8', 2.8, [], 1);
    }
    if (mode === 'between' && gFn) {
      strokeFunctionCurve(ctx, gFn, '#7c3aed', 2.6, [], 1);
    }

    // 7. MODE-SPECIFIC INTERACTIVE OVERLAYS & DRAGGABLE HANDLES
    if (mode === 'derivative' && fFn) {
      if (analysis?.criticalPoints) {
        analysis.criticalPoints.forEach((cp) => {
          const px = toCanvasX(cp.x);
          const py = toCanvasY(cp.y);
          if (px < 0 || px > width || py < 0 || py > height) return;
          ctx.fillStyle = cp.kind === 'max' ? '#e11d48' : cp.kind === 'min' ? '#059669' : '#64748b';
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });
      }

      const y0 = fFn(x0);
      const x1 = x0 + dx;
      const y1 = fFn(x1);
      const slope = d1Fn ? d1Fn(x0) : NaN;

      if (Number.isFinite(y0)) {
        const px0 = toCanvasX(x0);
        const py0 = toCanvasY(y0);

        if (showTangent && Number.isFinite(slope)) {
          const yLeft = y0 + slope * (view.xMin - x0);
          const yRight = y0 + slope * (view.xMax - x0);
          ctx.save();
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(0, toCanvasY(yLeft));
          ctx.lineTo(width, toCanvasY(yRight));
          ctx.stroke();
          ctx.restore();
        }

        if (showNormal && Number.isFinite(slope)) {
          ctx.save();
          ctx.strokeStyle = '#9333ea';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          if (Math.abs(slope) < 1e-6) {
            ctx.moveTo(px0, 0);
            ctx.lineTo(px0, height);
          } else {
            const normSlope = -1 / slope;
            ctx.moveTo(0, toCanvasY(y0 + normSlope * (view.xMin - x0)));
            ctx.lineTo(width, toCanvasY(y0 + normSlope * (view.xMax - x0)));
          }
          ctx.stroke();
          ctx.restore();
        }

        if (showSecant && Math.abs(dx) > 1e-4 && Number.isFinite(y1)) {
          const px1 = toCanvasX(x1);
          const py1 = toCanvasY(y1);
          const secSlope = (y1 - y0) / dx;

          ctx.save();
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 2;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          ctx.moveTo(0, toCanvasY(y0 + secSlope * (view.xMin - x0)));
          ctx.lineTo(width, toCanvasY(y0 + secSlope * (view.xMax - x0)));
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px0, py0);
          ctx.lineTo(px1, py0);
          ctx.lineTo(px1, py1);
          ctx.stroke();

          ctx.fillStyle = '#b45309';
          ctx.font = '700 11px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`Δx=${formatNum(dx, 2)}`, (px0 + px1) / 2, py0 + (py1 < py0 ? 14 : -7));
          ctx.textAlign = 'left';
          ctx.fillText(`Δy=${formatNum(y1 - y0, 2)}`, px1 + 7, (py0 + py1) / 2 + 4);
          ctx.restore();

          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(px1, py1, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.save();
        ctx.strokeStyle = 'rgba(29, 78, 216, 0.35)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px0, zeroY);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.arc(px0, py0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const label = `(${formatNum(x0, 2)}, ${formatNum(y0, 2)})`;
        ctx.font = '700 11px ui-monospace, monospace';
        const tw = ctx.measureText(label).width + 12;
        const bx = Math.min(width - tw - 6, Math.max(6, px0 + 10));
        const by = Math.max(8, py0 - 28);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(bx, by, tw, 20, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(label, bx + 6, by + 14);
      }
    }

    if ((mode === 'integral' || mode === 'between') && fFn) {
      [
        { val: boundA, lbl: 'a', color: '#1d4ed8' },
        { val: boundB, lbl: 'b', color: '#059669' },
      ].forEach(({ val, lbl, color }) => {
        const px = toCanvasX(val);
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
        ctx.stroke();
        ctx.restore();

        const hy = Math.min(height - 18, Math.max(18, zeroY));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, hy, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lbl, px, hy + 4);
      });

      if (mode === 'between' && intersections.length > 0) {
        intersections.forEach((pt) => {
          const px = toCanvasX(pt.x);
          const py = toCanvasY(pt.y);
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = '#9f1239';
          ctx.font = '700 10.5px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`(${formatNum(pt.x, 2)}, ${formatNum(pt.y, 2)})`, px, py - 10);
        });
      }
    }

    if (mode === 'gradient' && fFn && gdPath.length > 0) {
      const limit = Math.min(gdPath.length - 1, Math.max(0, gdActiveStep));
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let i = 0; i <= limit; i++) {
        const px = toCanvasX(gdPath[i].x);
        const py = toCanvasY(gdPath[i].y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i <= limit; i++) {
        const px = toCanvasX(gdPath[i].x);
        const py = toCanvasY(gdPath[i].y);
        const isCurrent = i === limit;
        ctx.fillStyle = isCurrent ? '#e11d48' : i === 0 ? '#1d4ed8' : '#f59e0b';
        ctx.beginPath();
        ctx.arc(px, py, isCurrent ? 8 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isCurrent ? 2.5 : 1.5;
        ctx.stroke();
      }
    }

    // 8. Hover Crosshair HUD
    if (hoverPt && !dragStateRef.current) {
      const px = toCanvasX(hoverPt.x);
      ctx.save();
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();
      ctx.restore();
    }
  }, [
    size,
    view,
    piGrid,
    mode,
    fParsed,
    gParsed,
    x0,
    dx,
    showTangent,
    showNormal,
    showSecant,
    showFirstDeriv,
    showSecondDeriv,
    analysis,
    boundA,
    boundB,
    riemannEnabled,
    riemannRects,
    showAntiderivFamily,
    constantC,
    intersections,
    gdPath,
    gdActiveStep,
    hoverPt,
    toCanvasX,
    toCanvasY,
    toWorldX,
  ]);

  // Desktop Mouse Dragging (Handles + Pan)
  const getMousePos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { px: e.clientX - rect.left, py: e.clientY - rect.top };
  };

  const handleMouseDown = (e) => {
    const { px, py } = getMousePos(e);
    const fFn = fParsed?.ok ? fParsed.fFn : null;
    const zeroY = Math.min(size.height - 18, Math.max(18, toCanvasY(0)));

    if ((mode === 'derivative' || mode === 'gradient') && fFn) {
      const y0 = fFn(x0);
      if (Number.isFinite(y0) && Math.hypot(px - toCanvasX(x0), py - toCanvasY(y0)) < 18) {
        dragStateRef.current = { type: 'x0' };
        return;
      }
      if (mode === 'derivative' && showSecant) {
        const x1 = x0 + dx;
        const y1 = fFn(x1);
        if (Number.isFinite(y1) && Math.hypot(px - toCanvasX(x1), py - toCanvasY(y1)) < 18) {
          dragStateRef.current = { type: 'x1' };
          return;
        }
      }
    }

    if (mode === 'integral' || mode === 'between') {
      if (Math.hypot(px - toCanvasX(boundA), py - zeroY) < 20 || Math.abs(px - toCanvasX(boundA)) < 10) {
        dragStateRef.current = { type: 'a' };
        return;
      }
      if (Math.hypot(px - toCanvasX(boundB), py - zeroY) < 20 || Math.abs(px - toCanvasX(boundB)) < 10) {
        dragStateRef.current = { type: 'b' };
        return;
      }
    }

    dragStateRef.current = {
      type: 'pan',
      startPx: px,
      startPy: py,
      startView: { ...view },
    };
  };

  const handleMouseMove = (e) => {
    const { px, py } = getMousePos(e);
    const wx = toWorldX(px);
    const wy = toWorldY(py);
    setHoverPt({ x: wx, y: wy });

    const drag = dragStateRef.current;
    if (!drag || drag.type === 'pinch') return;

    if (drag.type === 'x0' && onChangeX0) {
      onChangeX0(Number(wx.toFixed(2)));
      return;
    }
    if (drag.type === 'x1' && onChangeDx) {
      const nextDx = Number((wx - x0).toFixed(2));
      onChangeDx(Math.abs(nextDx) < 0.02 ? 0.02 : nextDx);
      return;
    }
    if (drag.type === 'a' && onChangeBounds) {
      onChangeBounds(Number(wx.toFixed(2)), boundB);
      return;
    }
    if (drag.type === 'b' && onChangeBounds) {
      onChangeBounds(boundA, Number(wx.toFixed(2)));
      return;
    }
    if (drag.type === 'pan') {
      const dxWorld = ((px - drag.startPx) / size.width) * (drag.startView.xMax - drag.startView.xMin);
      const dyWorld = ((py - drag.startPy) / size.height) * (drag.startView.yMax - drag.startView.yMin);
      setView({
        xMin: drag.startView.xMin - dxWorld,
        xMax: drag.startView.xMax - dxWorld,
        yMin: drag.startView.yMin + dyWorld,
        yMax: drag.startView.yMax + dyWorld,
      });
    }
  };

  const handleMouseUp = () => {
    dragStateRef.current = null;
  };

  const hoverY = hoverPt && fParsed?.ok ? fParsed.fFn(hoverPt.x) : NaN;

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-sm select-none"
    >
      {/* Top-Left Live Cursor / Drag Hint Pill */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 text-white font-mono text-[11px] font-bold shadow-xs">
          {hoverPt
            ? `x = ${formatNum(hoverPt.x, 2)} | f(x) = ${formatNum(hoverY, 2)}`
            : 'Pinch or scroll to zoom • Drag handles'}
        </span>
      </div>

      {/* Top-Right Graph Controls */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setPiGrid((v) => !v)}
          className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition-colors ${
            piGrid ? 'bg-blue-700 text-white' : 'text-gray-600 hover:bg-gray-100'
          }`}
          title="Toggle π-scaled X-axis grid (great for trig functions)"
        >
          π Grid
        </button>
        <button
          type="button"
          onClick={() => zoomAt(0.8)}
          className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100"
          title="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => zoomAt(1.25)}
          className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100"
          title="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setView(DEFAULT_VIEW)}
          className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100"
          title="Reset View"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height, touchAction: 'none' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          handleMouseUp();
          setHoverPt(null);
        }}
        className="block cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Bottom Legend Bar */}
      <div className="px-4 py-2 bg-slate-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-600">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-700" /> f(x)
          </span>
          {mode === 'derivative' && showFirstDeriv && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" /> f&apos;(x) &amp; Tangent
            </span>
          )}
          {mode === 'derivative' && showSecant && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Secant (Δx, Δy)
            </span>
          )}
          {mode === 'derivative' && showSecondDeriv && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-600" /> f&apos;&apos;(x)
            </span>
          )}
          {mode === 'between' && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> g(x)
            </span>
          )}
          {mode === 'integral' && showAntiderivFamily && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> F(x) + C
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-1 text-slate-400">
          <Grid className="h-3 w-3" /> Pinch or scroll to zoom • Drag handles
        </span>
      </div>
    </div>
  );
};

export default CalculusCanvas;