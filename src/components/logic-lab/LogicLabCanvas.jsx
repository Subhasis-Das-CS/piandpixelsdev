import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  getGateMeta,
  getNodeDimensions,
  getNodeInputCount,
  getInputPinPos,
  getOutputPinPos,
  SEVEN_SEG_PIN_LABELS,
  decodeSevenSegDigit,
} from './gateDefinitions';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Crosshair,
  Move,
} from 'lucide-react';

const BASE_W = 920;
const BASE_H = 540;
const GRID_SIZE = 10;
const MIN_ZOOM = 0.2;
const MAX_ZOOM = 2.2;

const snap = (val) => Math.round(val / GRID_SIZE) * GRID_SIZE;
const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const buildBezierPath = (x1, y1, x2, y2) => {
  const dx = Math.max(48, Math.abs(x2 - x1) * 0.55);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
};

/* Standard 7-Segment LED Polygons inside the display bezel (origin at display housing) */
const SEVEN_SEG_POLYS = [
  { key: 'a', pts: '50,24 102,24 95,33 57,33' },          // top
  { key: 'b', pts: '104,26 112,33 108,80 100,74 102,35' }, // top-right
  { key: 'c', pts: '100,88 108,82 104,130 96,136 96,94' }, // bottom-right
  { key: 'd', pts: '45,137 94,137 88,128 52,128' },        // bottom
  { key: 'e', pts: '43,88 51,94 49,126 41,134 39,94' },    // bottom-left
  { key: 'f', pts: '47,26 54,35 52,74 44,80 43,34' },      // top-left
  { key: 'g', pts: '47,81 55,76 95,76 101,81 94,87 54,87' }, // middle
];

const GateShapeSvg = ({ node, value, segBits, showResults, isSelected, isCycle }) => {
  const { width: w, height: h } = getNodeDimensions(node);
  const inputCount = getNodeInputCount(node);

  const isHigh = showResults && value === 1;
  const strokeColor = isCycle
    ? '#e11d48'
    : isSelected
    ? '#2563eb'
    : isHigh
    ? '#059669'
    : '#334155';

  const fillColor = isCycle
    ? '#fff1f2'
    : isHigh
    ? '#ecfdf5'
    : '#ffffff';

  if (node.type === 'INPUT') {
    const on = Boolean(node.value);
    return (
      <g>
        <rect
          x="0"
          y="0"
          width={w - 10}
          height={h}
          rx="12"
          fill={on ? '#059669' : '#0f172a'}
          stroke={isSelected ? '#38bdf8' : on ? '#047857' : '#334155'}
          strokeWidth={isSelected ? 3 : 2}
        />
        <line
          x1={w - 10}
          y1={h / 2}
          x2={w}
          y2={h / 2}
          stroke={on ? '#10b981' : '#64748b'}
          strokeWidth="3"
        />
        <text
          x="22"
          y={h / 2 + 5}
          textAnchor="middle"
          fontSize="15"
          fontWeight="900"
          fill="#ffffff"
          fontFamily="monospace"
        >
          {node.label || 'A'}
        </text>
        <rect
          x="42"
          y="10"
          width="26"
          height={h - 20}
          rx="7"
          fill={on ? '#d1fae5' : '#1e293b'}
        />
        <text
          x="55"
          y={h / 2 + 5}
          textAnchor="middle"
          fontSize="14"
          fontWeight="900"
          fill={on ? '#065f46' : '#94a3b8'}
          fontFamily="monospace"
        >
          {on ? '1' : '0'}
        </text>
      </g>
    );
  }

  if (node.type === 'OUTPUT') {
    const activeVal = showResults ? value : null;
    const ledOn = activeVal === 1;
    const ledOff = activeVal === 0;
    return (
      <g>
        <line
          x1="0"
          y1={h / 2}
          x2="12"
          y2={h / 2}
          stroke={ledOn ? '#10b981' : '#64748b'}
          strokeWidth="3"
        />
        <rect
          x="12"
          y="0"
          width={w - 12}
          height={h}
          rx="14"
          fill={ledOn ? '#059669' : ledOff ? '#0f172a' : '#1e293b'}
          stroke={isSelected ? '#38bdf8' : ledOn ? '#34d399' : '#475569'}
          strokeWidth={isSelected ? 3 : 2}
        />
        {ledOn && <circle cx="36" cy={h / 2} r="16" fill="#34d399" opacity="0.28" />}
        <circle
          cx="36"
          cy={h / 2}
          r="10"
          fill={ledOn ? '#6ee7b7' : ledOff ? '#334155' : '#475569'}
          stroke={ledOn ? '#ffffff' : '#64748b'}
          strokeWidth="2"
        />
        <text
          x="68"
          y="21"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill={ledOn ? '#ecfdf5' : '#cbd5e1'}
          fontFamily="monospace"
        >
          {node.label || 'F'}
        </text>
        <text
          x="68"
          y="40"
          textAnchor="middle"
          fontSize="15"
          fontWeight="900"
          fill={ledOn ? '#ffffff' : ledOff ? '#94a3b8' : '#fbbf24'}
          fontFamily="monospace"
        >
          {activeVal === null ? '—' : activeVal}
        </text>
      </g>
    );
  }

  if (node.type === 'SEVEN_SEG') {
    const bits = showResults && Array.isArray(segBits) ? segBits : [0, 0, 0, 0, 0, 0, 0];
    const digit = showResults ? decodeSevenSegDigit(bits) : '—';
    return (
      <g>
        {/* Pin stubs + labels a..g */}
        {SEVEN_SEG_PIN_LABELS.map((lbl, idx) => {
          const ly = getInputPinPos(node, idx).y - node.y;
          const on = showResults && bits[idx] === 1;
          return (
            <g key={`seg-pin-${lbl}`}>
              <line
                x1="0"
                y1={ly}
                x2="16"
                y2={ly}
                stroke={on ? '#f43f5e' : '#475569'}
                strokeWidth="2.4"
              />
              <text
                x="24"
                y={ly + 3.5}
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill={on ? '#fda4af' : '#94a3b8'}
                fontFamily="monospace"
              >
                {lbl}
              </text>
            </g>
          );
        })}

        {/* Outer Housing */}
        <rect
          x="16"
          y="0"
          width={w - 16}
          height={h}
          rx="14"
          fill="#0b1120"
          stroke={isCycle ? '#e11d48' : isSelected ? '#38bdf8' : '#475569'}
          strokeWidth={isSelected ? 3 : 2}
        />

        {/* Inner Dark LED Screen */}
        <rect
          x="32"
          y="14"
          width={w - 42}
          height="136"
          rx="10"
          fill="#020617"
          stroke="#1e293b"
          strokeWidth="1.5"
        />

        {/* 7 LED Segments (a..g) */}
        {SEVEN_SEG_POLYS.map((seg, idx) => {
          const on = showResults && bits[idx] === 1;
          return (
            <g key={seg.key}>
              {on && (
                <polygon
                  points={seg.pts}
                  fill="#fb7185"
                  opacity="0.35"
                  stroke="#f43f5e"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
              )}
              <polygon
                points={seg.pts}
                fill={on ? '#ef4444' : '#1e293b'}
                stroke={on ? '#fecdd3' : '#0f172a'}
                strokeWidth={on ? 1 : 0.8}
              />
            </g>
          );
        })}

        {/* Footer Bezel Label + Decoded Digit */}
        <text
          x="64"
          y="170"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fill="#94a3b8"
          fontFamily="monospace"
        >
          {node.label || '7-SEG'}
        </text>
        <rect x="96" y="156" width="26" height="19" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="1" />
        <text
          x="109"
          y="169"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="900"
          fill="#fda4af"
          fontFamily="monospace"
        >
          {digit}
        </text>
      </g>
    );
  }

  const stubEndX = node.type === 'XOR' || node.type === 'XNOR' ? 25 : 22;
  const rY = (h - 12) / 2;

  return (
    <g>
      {Array.from({ length: inputCount }).map((_, idx) => {
        const ly = getInputPinPos(node, idx).y - node.y;
        return (
          <line
            key={`stub-${idx}`}
            x1="0"
            y1={ly}
            x2={stubEndX}
            y2={ly}
            stroke="#475569"
            strokeWidth="2.4"
          />
        );
      })}

      <line
        x1={w - 15}
        y1={h / 2}
        x2={w}
        y2={h / 2}
        stroke={isHigh ? '#10b981' : '#475569'}
        strokeWidth="2.4"
      />

      {(node.type === 'AND' || node.type === 'NAND') && (
        <>
          <path
            d={`M 18 6 L 56 6 A 26 ${rY} 0 0 1 56 ${h - 6} L 18 ${h - 6} Z`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={isSelected ? 3 : 2.3}
          />
          {node.type === 'NAND' && (
            <circle
              cx="88"
              cy={h / 2}
              r="6"
              fill="#ffffff"
              stroke={strokeColor}
              strokeWidth="2.3"
            />
          )}
          <text
            x="48"
            y={h / 2 + 4}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            fill={isHigh ? '#065f46' : '#1e293b'}
            fontFamily="sans-serif"
          >
            {node.type}
          </text>
        </>
      )}

      {(node.type === 'OR' || node.type === 'NOR') && (
        <>
          <path
            d={`M 14 6 Q 32 ${h / 2} 14 ${h - 6} Q 64 ${h - 6} 86 ${h / 2} Q 64 6 14 6 Z`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={isSelected ? 3 : 2.3}
          />
          {node.type === 'NOR' && (
            <circle
              cx="93"
              cy={h / 2}
              r="6"
              fill="#ffffff"
              stroke={strokeColor}
              strokeWidth="2.3"
            />
          )}
          <text
            x="49"
            y={h / 2 + 4}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            fill={isHigh ? '#065f46' : '#1e293b'}
            fontFamily="sans-serif"
          >
            {node.type}
          </text>
        </>
      )}

      {(node.type === 'XOR' || node.type === 'XNOR') && (
        <>
          <path
            d={`M 11 8 Q 27 ${h / 2} 11 ${h - 8}`}
            fill="none"
            stroke={strokeColor}
            strokeWidth={isSelected ? 3 : 2.3}
            strokeLinecap="round"
          />
          <path
            d={`M 19 6 Q 36 ${h / 2} 19 ${h - 6} Q 68 ${h - 6} 90 ${h / 2} Q 68 6 19 6 Z`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={isSelected ? 3 : 2.3}
          />
          {node.type === 'XNOR' && (
            <circle
              cx="97"
              cy={h / 2}
              r="6"
              fill="#ffffff"
              stroke={strokeColor}
              strokeWidth="2.3"
            />
          )}
          <text
            x="53"
            y={h / 2 + 4}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="900"
            fill={isHigh ? '#065f46' : '#1e293b'}
            fontFamily="sans-serif"
          >
            {node.type}
          </text>
        </>
      )}

      {node.type === 'NOT' && (
        <>
          <polygon
            points={`18,6 76,${h / 2} 18,${h - 6}`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={isSelected ? 3 : 2.3}
            strokeLinejoin="round"
          />
          <circle
            cx="83"
            cy={h / 2}
            r="6"
            fill="#ffffff"
            stroke={strokeColor}
            strokeWidth="2.3"
          />
          <text
            x="40"
            y={h / 2 + 4}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="900"
            fill={isHigh ? '#065f46' : '#1e293b'}
            fontFamily="sans-serif"
          >
            NOT
          </text>
        </>
      )}
    </g>
  );
};

const LogicLabCanvas = ({
  nodes,
  wires,
  evaluation,
  showResults,
  selectedNodeId,
  selectedWireId,
  isFullscreen,
  onToggleFullscreen,
  onSelectNode,
  onSelectWire,
  onMoveNode,
  onToggleInput,
  onConnectWire,
  fitTrigger = 0,
}) => {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const dragRef = useRef(null);
  const panRef = useRef(null);
  const activePointersRef = useRef(new Map());
  const pinchRef = useRef(null);

  const [camera, setCamera] = useState({ x: 0, y: 0, zoom: 1 });
  const cameraRef = useRef(camera);
  cameraRef.current = camera;

  const [isPanning, setIsPanning] = useState(false);
  const [wiringFrom, setWiringFrom] = useState(null);
  const [hoveredWireId, setHoveredWireId] = useState(null);

  const vbW = BASE_W / camera.zoom;
  const vbH = BASE_H / camera.zoom;

  // Computes exact SVG meet-aspect-ratio screen metrics so pinch focal-point math is pixel-accurate
  const getSvgViewportMetrics = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const fitScale = Math.min(rect.width / BASE_W, rect.height / BASE_H);
    if (fitScale <= 0) return null;
    const offsetX = (rect.width - BASE_W * fitScale) / 2;
    const offsetY = (rect.height - BASE_H * fitScale) / 2;
    return { rect, fitScale, offsetX, offsetY };
  }, []);

  const clientToSvg = useCallback((clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  }, []);

  const beginPinchFromPointers = useCallback(() => {
    const pts = Array.from(activePointersRef.current.values());
    if (pts.length < 2) return;
    const metrics = getSvgViewportMetrics();
    if (!metrics) return;

    const [p1, p2] = pts;
    const cam = cameraRef.current;
    const startDist = Math.max(10, Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY));
    const midX = (p1.clientX + p2.clientX) / 2;
    const midY = (p1.clientY + p2.clientY) / 2;

    const relX = midX - metrics.rect.left - metrics.offsetX;
    const relY = midY - metrics.rect.top - metrics.offsetY;
    const pxPerWorld = metrics.fitScale * cam.zoom;

    pinchRef.current = {
      startDist,
      startZoom: cam.zoom,
      anchorWorldX: cam.x + relX / pxPerWorld,
      anchorWorldY: cam.y + relY / pxPerWorld,
    };

    // Cancel any active single-finger drag, pan, or wiring cleanly
    dragRef.current = null;
    panRef.current = null;
    setWiringFrom(null);
    setIsPanning(true);
  }, [getSvgViewportMetrics]);

  const handleFitToScreen = useCallback(() => {
    if (!nodes.length) {
      setCamera({ x: 0, y: 0, zoom: 1 });
      return;
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    nodes.forEach((n) => {
      const { width, height } = getNodeDimensions(n);
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + width);
      maxY = Math.max(maxY, n.y + height);
    });

    const pad = 70;
    const contentW = maxX - minX + pad * 2;
    const contentH = maxY - minY + pad * 2;
    const nextZoom = clamp(
      Math.min(BASE_W / contentW, BASE_H / contentH),
      0.22,
      1.3
    );
    const nextVbW = BASE_W / nextZoom;
    const nextVbH = BASE_H / nextZoom;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    setCamera({
      x: cx - nextVbW / 2,
      y: cy - nextVbH / 2,
      zoom: nextZoom,
    });
  }, [nodes]);

  useEffect(() => {
    if (fitTrigger > 0) {
      handleFitToScreen();
    }
  }, [fitTrigger, handleFitToScreen]);

  const zoomAtCenter = useCallback((factor) => {
    setCamera((prev) => {
      const nextZoom = clamp(Number((prev.zoom * factor).toFixed(3)), MIN_ZOOM, MAX_ZOOM);
      const oldW = BASE_W / prev.zoom;
      const oldH = BASE_H / prev.zoom;
      const newW = BASE_W / nextZoom;
      const newH = BASE_H / nextZoom;
      const cx = prev.x + oldW / 2;
      const cy = prev.y + oldH / 2;
      return {
        x: cx - newW / 2,
        y: cy - newH / 2,
        zoom: nextZoom,
      };
    });
  }, []);

  // Mouse wheel zoom + non-passive 2-finger touchmove guard (prevents mobile browser/WebView page zoom)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      e.preventDefault();
      if (panRef.current) {
        panRef.current = null;
        setIsPanning(false);
      }

      const pos = clientToSvg(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.12 : 0.89;

      setCamera((prev) => {
        const nextZoom = clamp(Number((prev.zoom * factor).toFixed(3)), MIN_ZOOM, MAX_ZOOM);
        const oldW = BASE_W / prev.zoom;
        const oldH = BASE_H / prev.zoom;
        const newW = BASE_W / nextZoom;
        const newH = BASE_H / nextZoom;
        const rx = (pos.x - prev.x) / oldW;
        const ry = (pos.y - prev.y) / oldH;

        return {
          x: pos.x - rx * newW,
          y: pos.y - ry * newH,
          zoom: nextZoom,
        };
      });
    };

    const onTouchMoveGuard = (e) => {
      if (e.touches.length >= 2) {
        e.preventDefault();
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchmove', onTouchMoveGuard, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchmove', onTouchMoveGuard);
    };
  }, [clientToSvg]);

  // Global cleanup so lifting a finger outside the canvas never leaves pinch/pan stuck
  useEffect(() => {
    const releasePointer = (e) => {
      if (!activePointersRef.current.has(e.pointerId)) return;
      activePointersRef.current.delete(e.pointerId);

      if (pinchRef.current) {
        if (activePointersRef.current.size >= 2) {
          beginPinchFromPointers();
        } else if (activePointersRef.current.size === 1) {
          // Smoothly hand off remaining finger to 1-finger pan without jumping or triggering a click
          const [rem] = Array.from(activePointersRef.current.values());
          pinchRef.current = null;
          panRef.current = {
            startClientX: rem.clientX,
            startClientY: rem.clientY,
            startCamX: cameraRef.current.x,
            startCamY: cameraRef.current.y,
            moved: true,
          };
          setIsPanning(true);
        } else {
          pinchRef.current = null;
          panRef.current = null;
          setIsPanning(false);
        }
      }
    };

    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
    return () => {
      window.removeEventListener('pointerup', releasePointer);
      window.removeEventListener('pointercancel', releasePointer);
    };
  }, [beginPinchFromPointers]);

  // Capture-phase multi-touch tracker (runs BEFORE node/pin stopPropagation)
  const handleSvgPointerDownCapture = (e) => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      activePointersRef.current.set(e.pointerId, {
        clientX: e.clientX,
        clientY: e.clientY,
      });

      if (activePointersRef.current.size >= 2) {
        beginPinchFromPointers();
        e.stopPropagation();
      }
    }
  };

  const handleSvgPointerDown = (e) => {
    if (pinchRef.current || activePointersRef.current.size >= 2) return;

    const isBg = e.target === svgRef.current || e.target.dataset?.bg === 'true';
    if (!isBg) return;

    if (wiringFrom) {
      setWiringFrom(null);
      return;
    }

    panRef.current = {
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCamX: cameraRef.current.x,
      startCamY: cameraRef.current.y,
      moved: false,
    };
    setIsPanning(true);
  };

  const handleNodePointerDown = (e, node) => {
    if (pinchRef.current || activePointersRef.current.size >= 2) return;
    e.stopPropagation();
    const pos = clientToSvg(e.clientX, e.clientY);
    onSelectNode(node.id);
    onSelectWire(null);
    dragRef.current = {
      nodeId: node.id,
      type: node.type,
      offsetX: pos.x - node.x,
      offsetY: pos.y - node.y,
      startClientX: e.clientX,
      startClientY: e.clientY,
      moved: false,
    };
  };

  const handleOutputPinPointerDown = (e, node) => {
    if (pinchRef.current || activePointersRef.current.size >= 2) return;
    e.stopPropagation();
    const pinPos = getOutputPinPos(node);
    setWiringFrom({
      fromNodeId: node.id,
      startX: pinPos.x,
      startY: pinPos.y,
      curX: pinPos.x,
      curY: pinPos.y,
    });
  };

  const handleInputPinConnect = (e, targetNode, pinIndex) => {
    if (pinchRef.current) return;
    e.stopPropagation();
    if (!wiringFrom) return;
    if (wiringFrom.fromNodeId !== targetNode.id) {
      onConnectWire(wiringFrom.fromNodeId, targetNode.id, pinIndex);
    }
    setWiringFrom(null);
  };

  const handleCanvasPointerMove = (e) => {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, {
        clientX: e.clientX,
        clientY: e.clientY,
      });
    }

    // Active 2-finger pinch-to-zoom + 2-finger pan
    if (pinchRef.current && activePointersRef.current.size >= 2) {
      const pts = Array.from(activePointersRef.current.values());
      const metrics = getSvgViewportMetrics();
      if (!metrics) return;

      const [p1, p2] = pts;
      const pinch = pinchRef.current;
      const curDist = Math.max(10, Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY));
      const curMidX = (p1.clientX + p2.clientX) / 2;
      const curMidY = (p1.clientY + p2.clientY) / 2;

      const nextZoom = clamp(
        Number((pinch.startZoom * (curDist / pinch.startDist)).toFixed(4)),
        MIN_ZOOM,
        MAX_ZOOM
      );

      const curRelX = curMidX - metrics.rect.left - metrics.offsetX;
      const curRelY = curMidY - metrics.rect.top - metrics.offsetY;
      const pxPerWorld = metrics.fitScale * nextZoom;

      setCamera({
        x: pinch.anchorWorldX - curRelX / pxPerWorld,
        y: pinch.anchorWorldY - curRelY / pxPerWorld,
        zoom: nextZoom,
      });
      return;
    }

    const pan = panRef.current;
    if (pan) {
      const dist = Math.hypot(
        e.clientX - pan.startClientX,
        e.clientY - pan.startClientY
      );
      if (dist > 3) pan.moved = true;

      const svg = svgRef.current;
      const ctm = svg?.getScreenCTM();
      const scaleX = ctm?.a || 1;
      const scaleY = ctm?.d || 1;

      const dxWorld = (e.clientX - pan.startClientX) / scaleX;
      const dyWorld = (e.clientY - pan.startClientY) / scaleY;
      const nextX = pan.startCamX - dxWorld;
      const nextY = pan.startCamY - dyWorld;

      setCamera((prev) => ({
        ...prev,
        x: nextX,
        y: nextY,
      }));
      return;
    }

    const pos = clientToSvg(e.clientX, e.clientY);
    const drag = dragRef.current;

    if (drag) {
      const dist = Math.hypot(
        e.clientX - drag.startClientX,
        e.clientY - drag.startClientY
      );
      if (dist > 4) {
        drag.moved = true;
      }
      if (drag.moved) {
        const nextX = clamp(snap(pos.x - drag.offsetX), -2400, 4800);
        const nextY = clamp(snap(pos.y - drag.offsetY), -1600, 3600);
        onMoveNode(drag.nodeId, nextX, nextY);
      }
    }

    if (wiringFrom) {
      setWiringFrom((prev) => (prev ? { ...prev, curX: pos.x, curY: pos.y } : null));
    }
  };

  const handleCanvasPointerUp = (e) => {
    if (pinchRef.current) return;

    if (panRef.current) {
      const wasClick = !panRef.current.moved;
      panRef.current = null;
      setIsPanning(false);
      if (wasClick) {
        onSelectNode(null);
        onSelectWire(null);
      }
      return;
    }

    if (dragRef.current) {
      const { nodeId, type, moved } = dragRef.current;
      dragRef.current = null;
      if (!moved && type === 'INPUT') {
        onToggleInput(nodeId);
      }
    }
  };

  const handleCanvasPointerLeave = (e) => {
    // Only end mouse pan/drag on leave; touch gestures are cleaned up via window pointerup/cancel
    if (e.pointerType === 'mouse') {
      handleCanvasPointerUp(e);
    }
  };

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const zoomPct = Math.round(camera.zoom * 100);

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'none' }}
      className={`relative w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-inner select-none touch-none ${
        isFullscreen ? 'h-[calc(100vh-145px)]' : 'h-[470px] lg:h-[580px]'
      }`}
    >
      {wiringFrom && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-full bg-sky-500 text-slate-950 text-xs font-extrabold shadow-lg pointer-events-none whitespace-nowrap">
          Tap any green Input pin to connect • Tap canvas to cancel
        </div>
      )}

      <div className="absolute top-3 left-3 z-20 hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/85 border border-slate-700/80 text-[10.5px] font-bold text-slate-300 backdrop-blur-sm pointer-events-none">
        <Move className="h-3 w-3 text-sky-400" />
        <span>Drag to Pan • Scroll or Pinch to Zoom</span>
      </div>

      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-700/90 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => zoomAtCenter(0.84)}
          className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-white transition-colors"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => setCamera({ x: 0, y: 0, zoom: 1 })}
          className="px-2 py-1 rounded-lg font-mono text-[11px] font-extrabold text-sky-300 hover:bg-slate-800 min-w-[46px] text-center transition-colors"
          title="Reset to 100%"
        >
          {zoomPct}%
        </button>

        <button
          type="button"
          onClick={() => zoomAtCenter(1.18)}
          className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-white transition-colors"
          title="Zoom In"
          aria-label="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </button>

        <span className="h-4 w-px bg-slate-700 mx-0.5" />

        <button
          type="button"
          onClick={handleFitToScreen}
          className="px-2 py-1.5 rounded-lg text-[11px] font-bold text-slate-200 hover:bg-slate-800 hover:text-white inline-flex items-center gap-1 transition-colors"
          title="Fit entire circuit to screen"
        >
          <Crosshair className="h-3.5 w-3.5 text-sky-400" />
          <span className="hidden sm:inline">Fit</span>
        </button>

        {onToggleFullscreen && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="p-1.5 rounded-lg text-slate-200 hover:bg-blue-600 hover:text-white transition-colors"
            title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Classroom Fullscreen Mode'}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Mode'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      <svg
        ref={svgRef}
        viewBox={`${camera.x} ${camera.y} ${vbW} ${vbH}`}
        style={{ touchAction: 'none' }}
        className={`w-full h-full touch-none ${
          wiringFrom
            ? 'cursor-crosshair'
            : isPanning
            ? 'cursor-grabbing'
            : 'cursor-grab'
        }`}
        onPointerDownCapture={handleSvgPointerDownCapture}
        onPointerDown={handleSvgPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerLeave={handleCanvasPointerLeave}
        onPointerCancel={handleCanvasPointerUp}
      >
        <defs>
          <pattern id="logic-grid-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.15" fill="#1e293b" />
          </pattern>
          <style>{`
            @keyframes logicSignalFlow {
              to { stroke-dashoffset: -24; }
            }
            .logic-wire-high {
              animation: logicSignalFlow 0.85s linear infinite;
            }
          `}</style>
        </defs>

        <rect
          data-bg="true"
          x={camera.x - vbW}
          y={camera.y - vbH}
          width={vbW * 3}
          height={vbH * 3}
          fill="#090f1e"
        />
        <rect
          data-bg="true"
          x={camera.x - vbW}
          y={camera.y - vbH}
          width={vbW * 3}
          height={vbH * 3}
          fill="url(#logic-grid-dots)"
        />

        {nodes.length === 0 && (
          <g className="pointer-events-none">
            <text
              x={camera.x + vbW / 2}
              y={camera.y + vbH / 2 - 12}
              textAnchor="middle"
              fontSize="17"
              fontWeight="800"
              fill="#64748b"
              fontFamily="sans-serif"
            >
              Canvas is Empty — Add gates from the left palette or load a Preset above
            </text>
            <text
              x={camera.x + vbW / 2}
              y={camera.y + vbH / 2 + 16}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill="#475569"
              fontFamily="sans-serif"
            >
              Pinch or scroll to zoom • Drag background to pan • Select any gate to switch 2 / 3 / 4 inputs
            </text>
          </g>
        )}

        {wires.map((w) => {
          const fromNode = nodeMap.get(w.fromNodeId);
          const toNode = nodeMap.get(w.toNodeId);
          if (!fromNode || !toNode) return null;

          const start = getOutputPinPos(fromNode);
          const end = getInputPinPos(toNode, w.toPin);
          const d = buildBezierPath(start.x, start.y, end.x, end.y);

          const isSelected = selectedWireId === w.id;
          const isHovered = hoveredWireId === w.id;
          const sigVal = showResults ? evaluation.wireValues[w.id] : null;
          const isHigh = sigVal === 1;
          const isLow = sigVal === 0;

          const strokeColor = isSelected
            ? '#38bdf8'
            : isHigh
            ? '#10b981'
            : isLow
            ? '#64748b'
            : '#475569';

          const midX = (start.x + end.x) / 2;
          const midY = (start.y + end.y) / 2;
          const wireExpr = evaluation.wireExpressions[w.id];

          return (
            <g
              key={w.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelectWire(w.id);
                onSelectNode(null);
              }}
              onPointerEnter={() => setHoveredWireId(w.id)}
              onPointerLeave={() => setHoveredWireId(null)}
              className="cursor-pointer"
            >
              <path d={d} fill="none" stroke="transparent" strokeWidth="16" />

              {(isHigh || isSelected) && (
                <path
                  d={d}
                  fill="none"
                  stroke={isSelected ? '#38bdf8' : '#34d399'}
                  strokeWidth="8"
                  opacity="0.22"
                  strokeLinecap="round"
                />
              )}

              <path
                d={d}
                fill="none"
                stroke={strokeColor}
                strokeWidth={isSelected || isHovered ? 3.8 : 3}
                strokeLinecap="round"
              />

              {isHigh && (
                <path
                  d={d}
                  fill="none"
                  stroke="#a7f3d0"
                  strokeWidth="2.2"
                  strokeDasharray="6 6"
                  className="logic-wire-high"
                />
              )}

              {(isHovered || isSelected) && wireExpr && wireExpr !== '?' && (
                <g transform={`translate(${midX}, ${midY - 14})`} className="pointer-events-none">
                  <rect
                    x={-Math.max(26, wireExpr.length * 4.2 + 12)}
                    y="-12"
                    width={Math.max(52, wireExpr.length * 8.4 + 24)}
                    height="22"
                    rx="7"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeWidth="1.4"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#e0f2fe"
                    fontFamily="monospace"
                  >
                    {wireExpr}
                    {sigVal !== null ? ` = ${sigVal}` : ''}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {wiringFrom && (
          <path
            d={buildBezierPath(
              wiringFrom.startX,
              wiringFrom.startY,
              wiringFrom.curX,
              wiringFrom.curY
            )}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeDasharray="6 4"
            className="pointer-events-none"
          />
        )}

        {nodes.map((node) => {
          const meta = getGateMeta(node.type);
          const inputCount = getNodeInputCount(node);
          const isSelected = selectedNodeId === node.id;
          const isCycle = evaluation.cycleNodeIds.has(node.id);
          const val = evaluation.nodeValues[node.id];
          const segBits = evaluation.sevenSegStates?.[node.id];

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              onPointerDown={(e) => handleNodePointerDown(e, node)}
              className="cursor-grab active:cursor-grabbing"
            >
              <GateShapeSvg
                node={node}
                value={val}
                segBits={segBits}
                showResults={showResults}
                isSelected={isSelected}
                isCycle={isCycle}
              />

              {Array.from({ length: inputCount }).map((_, pinIdx) => {
                const absPin = getInputPinPos(node, pinIdx);
                const lx = absPin.x - node.x;
                const ly = absPin.y - node.y;
                const isTargetReady = Boolean(wiringFrom && wiringFrom.fromNodeId !== node.id);

                return (
                  <g
                    key={`in-${pinIdx}`}
                    transform={`translate(${lx}, ${ly})`}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      if (wiringFrom) handleInputPinConnect(e, node, pinIdx);
                    }}
                    onPointerUp={(e) => {
                      if (wiringFrom) handleInputPinConnect(e, node, pinIdx);
                    }}
                    className="cursor-pointer"
                  >
                    <circle r="13" fill="transparent" />
                    {isTargetReady && <circle r="10" fill="#34d399" opacity="0.28" />}
                    <circle
                      r={isTargetReady ? 6.5 : 5.5}
                      fill={isTargetReady ? '#10b981' : '#f8fafc'}
                      stroke={isTargetReady ? '#ffffff' : '#1e293b'}
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

              {meta.outputs === 1 && (() => {
                const absOut = getOutputPinPos(node);
                const lx = absOut.x - node.x;
                const ly = absOut.y - node.y;
                const isWiringSource = wiringFrom?.fromNodeId === node.id;
                const pinHigh = showResults && val === 1;

                return (
                  <g
                    transform={`translate(${lx}, ${ly})`}
                    onPointerDown={(e) => handleOutputPinPointerDown(e, node)}
                    className="cursor-pointer"
                  >
                    <circle r="14" fill="transparent" />
                    {isWiringSource && <circle r="11" fill="#38bdf8" opacity="0.35" />}
                    <circle
                      r={isWiringSource ? 7 : 6}
                      fill={isWiringSource ? '#38bdf8' : pinHigh ? '#10b981' : '#3b82f6'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </g>
                );
              })()}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default LogicLabCanvas;