import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';
import WelcomeModal from './components/WelcomeModal';
import EnrollModal from './components/EnrollModal';
import NotesPage from './pages/NotesPage';
import AdminPage from './pages/AdminPage';
import PortalPage from './pages/PortalPage';
import LogicLabShowcasePage from './pages/LogicLabShowcasePage';
import PyqShowcasePage from './pages/PyqShowcasePage';
import SamplePapersShowcasePage from './pages/SamplePapersShowcasePage';
import CalculusLabPage from './pages/CalculusLabPage';
import PracticeAnalyticsPage from './pages/PracticeAnalyticsPage';
import PiLogoMark from './components/PiLogoMark';
import {
  PlayStoreBadge,
  AndroidAppTopBanner,
  AndroidAppSpotlightSection,
  AndroidAppInlineStrip,
} from './components/PlayStoreBadge';
import { isInstalledPortalApp } from './utils/appMode';
import {
  BookOpen,
  FileText,
  FileCheck2,
  TrendingUp,
  Phone,
  MapPin,
  Globe,
  Menu,
  X,
  ChevronRight,
  Award,
  Mail,
  Trophy,
  Star,
  MessageCircle,
  Send,
  CheckCircle,
  Cpu,
  Layers,
  Terminal,
  Target,
  ArrowUpRight,
  Zap,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  Lock,
} from 'lucide-react';

const getPageFromHash = () => {
  if (typeof window === 'undefined') return 'home';
  const hash = (window.location.hash || '').toLowerCase();
  const path = window.location.pathname.toLowerCase();

  if (isInstalledPortalApp()) {
    if (hash.startsWith('#/portal/logic-lab') || path.startsWith('/portal/logic-lab')) {
      return 'portal-logic-lab';
    }
    if (hash.startsWith('#/portal/pyq') || path.startsWith('/portal/pyq')) {
      return 'portal-pyq-papers';
    }
    if (hash.startsWith('#/portal/sample-papers') || path.startsWith('/portal/sample-papers')) {
      return 'portal-sample-papers';
    }
    return 'portal';
  }

  if (hash.startsWith('#/practice-results')) return 'practice-results';
  if (path.startsWith('/notes') || hash.startsWith('#/notes')) return 'notes';
  if (hash.startsWith('#/portal/logic-lab') || path.startsWith('/portal/logic-lab')) {
    return 'portal-logic-lab';
  }
  if (hash.startsWith('#/portal/pyq') || path.startsWith('/portal/pyq')) {
    return 'portal-pyq-papers';
  }
  if (hash.startsWith('#/portal/sample-papers') || path.startsWith('/portal/sample-papers')) {
    return 'portal-sample-papers';
  }
  if (path.startsWith('/logic-lab') || hash.startsWith('#/logic-lab')) {
    return 'logic-lab-showcase';
  }
  if (path.startsWith('/calculus-lab') || hash.startsWith('#/calculus-lab')) {
    return 'calculus-lab';
  }
  if (path.startsWith('/pyqs') || hash.startsWith('#/pyqs')) {
    return 'pyq-showcase';
  }
  if (path.startsWith('/sample-papers') || hash.startsWith('#/sample-papers')) {
    return 'sample-papers-showcase';
  }
  if (
    hash.startsWith('#/portal') ||
    path.startsWith('/portal') ||
    hash.startsWith('#/practice') ||
    path.startsWith('/practice')
  ) {
    return 'portal';
  }
  if (hash.startsWith('#/admin')) return 'admin';
  return 'home';
};

const isSchoolLandingPage = () => {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.toLowerCase().includes('school');
};

/* Inline SVG Brand Icons */
const InstagramIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

/* ============================================================================
 * 1. DYNAMIC ASYMMETRIC CANVAS BACKDROP FOR DARK HERO
 *    (Auto-pauses when scrolled offscreen for zero wasted CPU)
 * ============================================================================ */
const HERO_GLYPHS = [
  'π',
  'Σ',
  '∫',
  'O(n log n)',
  'A ⊕ B',
  'T(n) = 2T(n/2) + n',
  '2ⁿ − 1',
  'λ',
  '∀x ∈ ℕ',
  '0101',
  'F = A′B + CD′',
  '∞',
];

const HeroMathCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 760;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const isMobile = width < 640;

    const mouse = { x: -9999, y: -9999 };

    // Asymmetric depth-layered drifting glyphs
    const glyphCount = isMobile ? 10 : 20;
    const glyphs = Array.from({ length: glyphCount }, (_, idx) => {
      const depth = 0.5 + Math.random() * 0.9;
      return {
        text: HERO_GLYPHS[idx % HERO_GLYPHS.length],
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.35) * 0.28 * depth,
        vy: -(0.12 + Math.random() * 0.25) * depth,
        size: (isMobile ? 11 : 12.5) + Math.random() * (idx % 4 === 0 ? 22 : 6),
        alpha: 0.08 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 0.16,
      };
    });

    // Organic graph/pixel nodes
    const nodeCount = isMobile ? 20 : 40;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: 1.8 + Math.random() * 2.2,
    }));

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    let t = 0;

    const drawFrame = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(drawFrame);
        return;
      }

      if (!prefersReduced) t += 0.011;
      ctx.clearRect(0, 0, width, height);

      // 1. Asymmetric soft radial nebula glows (off-center)
      const glow1 = ctx.createRadialGradient(
        width * 0.18 + Math.sin(t * 0.4) * 30,
        height * 0.25 + Math.cos(t * 0.35) * 20,
        20,
        width * 0.18,
        height * 0.25,
        width * 0.42
      );
      glow1.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
      glow1.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, width, height);

      const glow2 = ctx.createRadialGradient(
        width * 0.84 + Math.cos(t * 0.3) * 25,
        height * 0.72 + Math.sin(t * 0.4) * 25,
        20,
        width * 0.84,
        height * 0.72,
        width * 0.38
      );
      glow2.addColorStop(0, 'rgba(99, 102, 241, 0.12)');
      glow2.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      // 2. Asymmetric Harmonic Curves
      const drawHarmonic = (baseYRatio, slope, amp1, amp2, freq, speed, color, dash = []) => {
        ctx.save();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += 10) {
          const normX = x / Math.max(width, 1);
          const y =
            height * baseYRatio +
            (normX - 0.5) * slope +
            Math.sin(x * freq + t * speed) * amp1 +
            Math.cos(x * freq * 0.42 - t * speed * 0.7) * amp2;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      };

      drawHarmonic(0.32, -90, 32, 16, 0.0042, 1.15, 'rgba(56, 189, 248, 0.22)');
      drawHarmonic(0.76, 110, 26, 14, 0.0054, -0.95, 'rgba(129, 140, 248, 0.18)', [7, 7]);
      drawHarmonic(0.55, -40, 18, 10, 0.003, 0.65, 'rgba(96, 165, 250, 0.12)', [2, 8]);

      // 3. Off-center rotating orbital geometry
      const drawOrbit = (cx, cy, r, angle, strokeColor, pixelColor) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.1;
        ctx.setLineDash([6, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 1.65);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = pixelColor;
        ctx.fillRect(r - 3, -3, 6, 6);
        ctx.restore();
      };

      drawOrbit(width * 0.91, height * 0.16, isMobile ? 54 : 108, t * 0.28, 'rgba(56, 189, 248, 0.24)', '#38bdf8');
      drawOrbit(width * 0.91, height * 0.16, isMobile ? 32 : 66, -t * 0.42, 'rgba(129, 140, 248, 0.20)', '#a5b4fc');
      drawOrbit(width * 0.07, height * 0.84, isMobile ? 42 : 84, -t * 0.34, 'rgba(96, 165, 250, 0.20)', '#7dd3fc');

      // 4. Connected Pixel-Graph Network
      const linkDist = isMobile ? 100 : 148;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - d / linkDist) * 0.2})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - md / 180) * 0.38})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = 'rgba(125, 211, 252, 0.5)';
        ctx.fillRect(n.x - n.size * 0.5, n.y - n.size * 0.5, n.size, n.size);
      }

      // 5. Drifting Asymmetric Math & CS Glyphs
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const g of glyphs) {
        if (!prefersReduced) {
          g.x += g.vx + Math.sin(t + g.phase) * 0.14;
          g.y += g.vy;
          if (g.y < -40) {
            g.y = height + 40;
            g.x = Math.random() * width;
          }
          if (g.x < -80) g.x = width + 80;
          if (g.x > width + 80) g.x = -80;
        }

        const pulse = g.alpha + Math.sin(t * 1.6 + g.phase) * 0.04;
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.tilt);
        ctx.font = `700 ${g.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = `rgba(147, 197, 253, ${Math.max(0.04, pulse)})`;
        ctx.fillText(g.text, 0, 0);
        ctx.restore();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
    />
  );
};

/* ============================================================================
 * 2. ASYMMETRIC ORGANIC MATH BACKDROP FOR LIGHT SECTIONS
 * ============================================================================ */
const ORGANIC_VARIANTS = {
  method: {
    blobA: 'top-[-12%] left-[-8%] bg-sky-200/45',
    blobB: 'bottom-[-15%] right-[-6%] bg-indigo-200/35',
    curve: 'M -40 240 C 260 60, 520 340, 880 140 S 1320 260, 1540 80',
    glyphs: [
      { text: 'π', x: '6%', y: '16%', size: 'text-5xl', dur: '11s', delay: '0s', rot: '-8deg' },
      { text: 'O(n log n)', x: '84%', y: '14%', size: 'text-sm', dur: '13s', delay: '1.5s', rot: '4deg' },
      { text: 'Σ i = n(n+1)/2', x: '76%', y: '86%', size: 'text-xs', dur: '15s', delay: '0.8s', rot: '-3deg' },
      { text: '∫', x: '11%', y: '82%', size: 'text-4xl', dur: '12s', delay: '2.2s', rot: '10deg' },
    ],
  },
  programs: {
    blobA: 'top-[8%] right-[-10%] bg-blue-200/45',
    blobB: 'bottom-[-10%] left-[-6%] bg-cyan-200/35',
    curve: 'M -30 90 Q 340 290, 740 160 T 1520 280',
    glyphs: [
      { text: 'A·B + A′·C', x: '5%', y: '20%', size: 'text-xs', dur: '14s', delay: '0.5s', rot: '-6deg' },
      { text: 'λ', x: '91%', y: '22%', size: 'text-4xl', dur: '10s', delay: '1.1s', rot: '9deg' },
      { text: '2ⁿ − 1', x: '88%', y: '82%', size: 'text-sm', dur: '13s', delay: '2.4s', rot: '-5deg' },
      { text: 'π', x: '8%', y: '84%', size: 'text-4xl', dur: '12s', delay: '0s', rot: '7deg' },
    ],
  },
  results: {
    blobA: 'top-[-14%] left-[18%] bg-amber-100/55',
    blobB: 'bottom-[-12%] right-[6%] bg-blue-200/40',
    curve: 'M -20 300 C 300 220, 640 40, 1020 220 S 1380 90, 1560 170',
    glyphs: [
      { text: '100%', x: '7%', y: '18%', size: 'text-lg', dur: '12s', delay: '0.4s', rot: '-10deg' },
      { text: 'Σ', x: '90%', y: '16%', size: 'text-5xl', dur: '14s', delay: '1.7s', rot: '6deg' },
      { text: '∀x ∈ ℕ', x: '82%', y: '88%', size: 'text-xs', dur: '11s', delay: '0.9s', rot: '-4deg' },
      { text: '∞', x: '9%', y: '82%', size: 'text-3xl', dur: '15s', delay: '2s', rot: '8deg' },
    ],
  },
  enroll: {
    blobA: 'top-[-10%] right-[12%] bg-sky-200/50',
    blobB: 'bottom-[-12%] left-[8%] bg-indigo-200/40',
    curve: 'M -40 160 Q 420 340, 820 120 T 1560 220',
    glyphs: [
      { text: 'π', x: '8%', y: '16%', size: 'text-5xl', dur: '13s', delay: '0.2s', rot: '-7deg' },
      { text: 'void main()', x: '80%', y: '15%', size: 'text-xs', dur: '15s', delay: '1.3s', rot: '5deg' },
      { text: 'A ⊕ B', x: '87%', y: '84%', size: 'text-sm', dur: '11s', delay: '2.1s', rot: '-6deg' },
      { text: '∫ dx', x: '6%', y: '80%', size: 'text-xl', dur: '12s', delay: '0.7s', rot: '9deg' },
    ],
  },
};

const OrganicMathBackdrop = ({ variant = 'method' }) => {
  const cfg = ORGANIC_VARIANTS[variant] || ORGANIC_VARIANTS.method;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      <div className={`absolute w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full blur-3xl ${cfg.blobA}`} />
      <div className={`absolute w-72 h-72 sm:w-[26rem] sm:h-[26rem] rounded-full blur-3xl ${cfg.blobB}`} />

      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(37,99,235,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          d={cfg.curve}
          fill="none"
          stroke="#2563eb"
          strokeWidth="1.5"
          strokeOpacity="0.14"
          strokeDasharray="6 8"
          className="pp-dash-flow"
        />
        <circle
          cx="1280"
          cy="70"
          r="95"
          fill="none"
          stroke="#0284c7"
          strokeWidth="1"
          strokeOpacity="0.12"
          strokeDasharray="4 8"
        />
      </svg>

      {cfg.glyphs.map((g, idx) => (
        <span
          key={idx}
          className={`hidden sm:block absolute font-mono font-extrabold text-blue-900/[0.11] pp-float ${g.size}`}
          style={{
            left: g.x,
            top: g.y,
            animationDuration: g.dur,
            animationDelay: g.delay,
            '--pp-rot': g.rot,
          }}
        >
          {g.text}
        </span>
      ))}
    </div>
  );
};

/* ============================================================================
 * 3. ANIMATED STUDY HUB BANNER BACKDROP
 * ============================================================================ */
const BannerMathBackdrop = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    viewBox="0 0 1440 420"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="banner-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.05" />
        <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#818cf8" stopOpacity="0.1" />
      </linearGradient>
    </defs>

    <path
      d="M -40 310 C 260 110, 620 390, 980 150 S 1320 260, 1500 90"
      fill="none"
      stroke="url(#banner-wave-grad)"
      strokeWidth="2"
      strokeDasharray="8 8"
      className="pp-dash-flow"
    />
    <path
      d="M 180 30 Q 540 240, 880 120 T 1480 280"
      fill="none"
      stroke="#7dd3fc"
      strokeOpacity="0.16"
      strokeWidth="1.4"
    />

    <g fill="#7dd3fc" fontFamily="monospace" fontWeight="700">
      <text x="86%" y="24%" fontSize="48" opacity="0.18">π</text>
      <text x="66%" y="18%" fontSize="13" opacity="0.2" className="hidden sm:block">F = Σ(0, 2, 5, 7)</text>
      <text x="4%" y="88%" fontSize="22" opacity="0.16">2ⁿ − 1</text>
    </g>

    <rect x="78%" y="32%" width="7" height="7" rx="1.5" fill="#38bdf8" opacity="0.32" />
    <rect x="80%" y="35%" width="5" height="5" rx="1" fill="#93c5fd" opacity="0.22" />
    <rect x="14%" y="18%" width="6" height="6" rx="1.5" fill="#38bdf8" opacity="0.25" />
  </svg>
);

/* ============================================================================
 * 4. MINI HALF-ADDER CIRCUIT PREVIEW SVG FOR LOGIC LAB PRODUCT SHOWCASE
 * ============================================================================ */
const LogicLabPreviewSvg = () => (
  <svg
    viewBox="0 0 460 220"
    className="w-full h-auto select-none"
    role="img"
    aria-label="Preview of Pi and Pixels Logic Gate Lab simulating a Half Adder circuit"
  >
    <defs>
      <pattern id="preview-lab-dots" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#1e293b" />
      </pattern>
    </defs>

    <rect width="460" height="220" rx="14" fill="#090f1e" />
    <rect width="460" height="220" rx="14" fill="url(#preview-lab-dots)" />

    {/* Wires: A=1 (glowing emerald), B=0 (muted slate) */}
    <path d="M 90 62 C 135 62, 145 54, 185 54" fill="none" stroke="#10b981" strokeWidth="2.8" />
    <path d="M 90 62 C 130 62, 135 142, 185 142" fill="none" stroke="#10b981" strokeWidth="2.4" opacity="0.85" />
    <path d="M 90 156 C 135 156, 140 82, 185 82" fill="none" stroke="#64748b" strokeWidth="2.4" />
    <path d="M 90 156 C 135 156, 145 168, 185 168" fill="none" stroke="#64748b" strokeWidth="2.4" />

    {/* Output wires */}
    <path d="M 284 68 C 315 68, 325 68, 355 68" fill="none" stroke="#34d399" strokeWidth="7" opacity="0.22" />
    <path d="M 284 68 C 315 68, 325 68, 355 68" fill="none" stroke="#10b981" strokeWidth="3" />
    <path d="M 280 155 C 315 155, 325 155, 355 155" fill="none" stroke="#64748b" strokeWidth="2.6" />

    {/* Input A = 1 */}
    <g transform="translate(20, 42)">
      <rect width="68" height="40" rx="10" fill="#059669" stroke="#34d399" strokeWidth="1.6" />
      <text x="20" y="25" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff" fontFamily="monospace">A</text>
      <rect x="36" y="8" width="24" height="24" rx="6" fill="#d1fae5" />
      <text x="48" y="25" textAnchor="middle" fontSize="13" fontWeight="900" fill="#065f46" fontFamily="monospace">1</text>
      <circle cx="70" cy="20" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
    </g>

    {/* Input B = 0 */}
    <g transform="translate(20, 136)">
      <rect width="68" height="40" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.6" />
      <text x="20" y="25" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff" fontFamily="monospace">B</text>
      <rect x="36" y="8" width="24" height="24" rx="6" fill="#1e293b" />
      <text x="48" y="25" textAnchor="middle" fontSize="13" fontWeight="900" fill="#94a3b8" fontFamily="monospace">0</text>
      <circle cx="70" cy="20" r="4.5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.5" />
    </g>

    {/* XOR Gate (Active HIGH) */}
    <g transform="translate(185, 38)">
      <path d="M 6 6 Q 20 30 6 54" fill="none" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 14 4 Q 30 30 14 56 Q 66 56 88 30 Q 66 4 14 4 Z" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
      <text x="48" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#065f46" fontFamily="sans-serif">XOR</text>
      <circle cx="0" cy="16" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
      <circle cx="0" cy="44" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
      <circle cx="96" cy="30" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
    </g>

    {/* AND Gate (LOW) */}
    <g transform="translate(185, 125)">
      <path d="M 14 4 L 54 4 A 26 26 0 0 1 54 56 L 14 56 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.2" />
      <text x="45" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e293b" fontFamily="sans-serif">AND</text>
      <circle cx="0" cy="17" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
      <circle cx="0" cy="43" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
      <circle cx="92" cy="30" r="4.5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.5" />
    </g>

    {/* Output Sum S = 1 */}
    <g transform="translate(355, 44)">
      <rect width="84" height="48" rx="12" fill="#059669" stroke="#34d399" strokeWidth="1.8" />
      <circle cx="24" cy="24" r="11" fill="#6ee7b7" opacity="0.28" />
      <circle cx="24" cy="24" r="7.5" fill="#6ee7b7" stroke="#ffffff" strokeWidth="1.5" />
      <text x="58" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d1fae5" fontFamily="monospace">S</text>
      <text x="58" y="37" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff" fontFamily="monospace">1</text>
      <circle cx="0" cy="24" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
    </g>

    {/* Output Carry C = 0 */}
    <g transform="translate(355, 131)">
      <rect width="84" height="48" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />
      <circle cx="24" cy="24" r="7.5" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
      <text x="58" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#cbd5e1" fontFamily="monospace">C</text>
      <text x="58" y="37" textAnchor="middle" fontSize="14" fontWeight="900" fill="#94a3b8" fontFamily="monospace">0</text>
      <circle cx="0" cy="24" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
    </g>
  </svg>
);

const BATCH_RESULTS = {
  '2026': {
    title: 'ICSE 2026 Batch',
    subtitle: 'Multiple Perfect 100/100 Scores',
    avg: '91.08',
    accent: 'blue',
    students: [
      { name: 'Ashmita Goswami', marks: 100 },
      { name: 'Aadi Karmakar', marks: 100 },
      { name: 'Subhradipto Acharjee', marks: 100 },
      { name: 'Bidisha Das', marks: 99 },
      { name: 'Urjita Paul', marks: 99 },
    ],
  },
  '2025': {
    title: 'ICSE 2025 Batch',
    subtitle: 'Multiple Perfect 100/100 Scores',
    avg: '92.26',
    accent: 'dark',
    students: [
      { name: 'Trishan Bhattacharya', marks: 100 },
      { name: 'Sreeyut Jana', marks: 100 },
      { name: 'Arinjoy Chanda', marks: 99 },
      { name: 'Abhigyan Bhattacharya', marks: 99 },
      { name: 'Saptaparna Sarkar', marks: 99 },
    ],
  },
};

const App = () => {
  const isSchoolPage = isSchoolLandingPage();
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [activeResultBatch, setActiveResultBatch] = useState('2026');

  useEffect(() => {
    const handleRouteChange = () => {
      const next = getPageFromHash();
      setCurrentPage(next);
      if (next !== 'home') {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  useEffect(() => {
    if (currentPage === 'home') {
      document.title = isSchoolPage
        ? 'ICSE & ISC Computer Admission — Subhasis Sir, Pi & Pixels'
        : 'Pi & Pixels — ICSE Computer Science by Subhasis Sir';
    }
  }, [currentPage, isSchoolPage]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Regular homepage: WelcomeModal once per session (suppressed inside installed Play Store app)
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
    return (
      !isInstalledPortalApp() &&
      !isSchoolPage &&
      getPageFromHash() === 'home' &&
      !sessionStorage.getItem('pi_pixels_welcome_dismissed')
    );
  });

  // school.html ad landing page: Direct Enrollment Inquiry Modal immediately on load
  const [showEnrollModal, setShowEnrollModal] = useState(() => {
    return !isInstalledPortalApp() && isSchoolPage && getPageFromHash() === 'home';
  });

  const dismissWelcomeModal = () => {
    sessionStorage.setItem('pi_pixels_welcome_dismissed', 'true');
    setShowWelcomeModal(false);
  };

  const handleModalGoToNotes = () => {
    dismissWelcomeModal();
    setShowEnrollModal(false);
    window.location.hash = '#/notes';
  };

  const handleModalGoToEnroll = () => {
    dismissWelcomeModal();
    setTimeout(() => {
      document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  // On-Page Enrollment Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    session: '',
    grade: '',
    board: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'submitting', 'success', 'error'

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const handleOpenLogicLabShowcase = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    window.history.pushState({}, '', '/logic-lab/');
    setCurrentPage('logic-lab-showcase');
    window.scrollTo(0, 0);
  };

  const handleLaunchLogicLab = () => {
    closeMenu();
    window.history.pushState({}, '', '/#/portal/logic-lab');
    setCurrentPage('portal-logic-lab');
    window.scrollTo(0, 0);
  };

  const handleOpenCalculusLab = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    window.history.pushState({}, '', '/calculus-lab/');
    setCurrentPage('calculus-lab');
    window.scrollTo(0, 0);
  };

  const handleOpenPyqShowcase = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    window.history.pushState({}, '', '/pyqs/');
    setCurrentPage('pyq-showcase');
    window.scrollTo(0, 0);
  };

  const handleLaunchPortalPyqs = () => {
    closeMenu();
    window.history.pushState({}, '', '/#/portal/pyq-papers');
    setCurrentPage('portal-pyq-papers');
    window.scrollTo(0, 0);
  };

  const handleOpenSamplePapersShowcase = (e, classId = '') => {
    if (e) e.preventDefault();
    closeMenu();
    const targetPath = classId ? `/sample-papers/${classId}/` : '/sample-papers/';
    window.history.pushState({}, '', targetPath);
    setCurrentPage('sample-papers-showcase');
    window.scrollTo(0, 0);
  };

  const handleLaunchPortalSamplePapers = () => {
    closeMenu();
    window.history.pushState({}, '', '/#/portal/sample-papers');
    setCurrentPage('portal-sample-papers');
    window.scrollTo(0, 0);
  };

  const handleOpenNotes = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    window.history.pushState({}, '', '/notes/');
    setCurrentPage('notes');
    window.scrollTo(0, 0);
  };

  const handleOpenPortal = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    window.history.pushState({}, '', '/#/portal');
    setCurrentPage('portal');
    window.scrollTo(0, 0);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    if (!db) {
      setTimeout(() => {
        setFormStatus('success');
        setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
      }, 1500);
      return;
    }

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        status: 'new',
        adminNote: '',
        source: isSchoolPage ? 'school-page-form' : 'website-form',
        submittedAt: new Date().toISOString(),
      });
      setFormStatus('success');
      setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
    } catch (error) {
      console.error('Error submitting inquiry: ', error);
      setFormStatus('error');
    }
  };

  const handleBackHome = () => {
    if (isInstalledPortalApp()) {
      setCurrentPage('portal');
      window.scrollTo(0, 0);
      return;
    }
    if (typeof window !== 'undefined' && window.location.pathname.toLowerCase().startsWith('/practice')) {
      window.location.href = '/';
      return;
    }
    window.history.pushState({}, '', '/');
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  if (currentPage === 'practice-results') {
    return <PracticeAnalyticsPage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'logic-lab-showcase') {
    return (
      <LogicLabShowcasePage
        onBackHome={handleBackHome}
        onLaunchLab={handleLaunchLogicLab}
      />
    );
  }

  if (currentPage === 'calculus-lab') {
    return (
      <CalculusLabPage
        onBackHome={handleBackHome}
        onOpenNotes={handleOpenNotes}
        onOpenSamplePapers={(e) => handleOpenSamplePapersShowcase(e)}
        onOpenPyqs={handleOpenPyqShowcase}
        onOpenLogicLab={handleOpenLogicLabShowcase}
        onOpenPortal={handleOpenPortal}
      />
    );
  }

  if (currentPage === 'pyq-showcase') {
    return (
      <PyqShowcasePage
        onBackHome={handleBackHome}
        onLaunchPortalPyqs={handleLaunchPortalPyqs}
        onOpenNotes={handleOpenNotes}
        onOpenLogicLab={handleOpenLogicLabShowcase}
        onOpenSamplePapers={(e) => handleOpenSamplePapersShowcase(e)}
      />
    );
  }

  if (currentPage === 'sample-papers-showcase') {
    return (
      <SamplePapersShowcasePage
        onBackHome={handleBackHome}
        onLaunchPortalSamples={handleLaunchPortalSamplePapers}
        onOpenNotes={handleOpenNotes}
        onOpenPyqs={handleOpenPyqShowcase}
      />
    );
  }

  if (currentPage === 'portal-logic-lab') {
    return <PortalPage initialTab="logic-lab" onBackHome={handleBackHome} />;
  }

  if (currentPage === 'portal-pyq-papers') {
    return <PortalPage initialTab="pyq-papers" onBackHome={handleBackHome} />;
  }

  if (currentPage === 'portal-sample-papers') {
    return <PortalPage initialTab="sample-papers" onBackHome={handleBackHome} />;
  }

  if (currentPage === 'portal') {
    return <PortalPage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'notes') {
    return <NotesPage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'admin') {
    return <AdminPage onBackHome={handleBackHome} />;
  }

  const renderBatchCard = (batchKey, extraClass = '') => {
    const batch = BATCH_RESULTS[batchKey];
    const isBlue = batch.accent === 'blue';
    return (
      <div
        key={batchKey}
        className={`min-w-0 rounded-3xl p-5 sm:p-7 transition-all duration-300 shadow-lg hover:shadow-xl border backdrop-blur-md ${
          isBlue
            ? 'border-blue-200/80 bg-gradient-to-br from-blue-50/90 via-white to-sky-50/70'
            : 'border-slate-200/90 bg-gradient-to-br from-slate-50/95 via-white to-gray-100/70'
        } ${extraClass}`}
      >
        <div className="flex flex-wrap justify-between items-center gap-2.5 mb-5 sm:mb-6">
          <div>
            <h3 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isBlue ? 'text-blue-950' : 'text-slate-900'}`}>
              {batch.title}
            </h3>
            <p className={`text-xs font-semibold mt-0.5 ${isBlue ? 'text-blue-700' : 'text-slate-600'}`}>
              {batch.subtitle}
            </p>
          </div>
          <div
            className={`text-white px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center shadow-sm ${
              isBlue
                ? 'bg-gradient-to-r from-blue-700 to-indigo-700'
                : 'bg-gradient-to-r from-slate-900 to-slate-700'
            }`}
          >
            <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 text-amber-300 fill-amber-300" /> Avg: {batch.avg}
          </div>
        </div>

        <div
          className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${
            isBlue ? 'border-blue-100' : 'border-slate-200'
          }`}
        >
          <div
            className={`flex items-center justify-between text-white font-semibold py-2.5 sm:py-3 px-4 text-xs uppercase tracking-wider ${
              isBlue ? 'bg-blue-950' : 'bg-slate-900'
            }`}
          >
            <span>Top Scorer Name</span>
            <span>Score</span>
          </div>
          <div className="divide-y divide-gray-100">
            {batch.students.map((student, i) => (
              <div
                key={student.name}
                className={`flex items-center justify-between gap-3 py-3 px-4 transition-colors text-sm ${
                  isBlue ? 'hover:bg-blue-50/60' : 'hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold text-gray-800 flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-mono text-[11px] font-bold h-6 w-6 rounded-lg flex items-center justify-center shrink-0 ${
                      student.marks === 100
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="truncate">{student.name}</span>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-extrabold text-xs ${
                    student.marks === 100
                      ? isBlue
                        ? 'bg-blue-100 text-blue-800 border border-blue-200'
                        : 'bg-slate-900 text-white'
                      : isBlue
                      ? 'bg-blue-50/70 text-blue-700'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {student.marks === 100 && <Sparkles className="h-3 w-3 text-amber-500" />}
                  {student.marks} / 100
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3.5 text-center italic">
          * Displaying top 5 performers
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen font-sans bg-white text-gray-900 selection:bg-blue-700 selection:text-white overflow-x-hidden">
      {/* Lightweight keyframes for organic floating math glyphs & flowing curves */}
      <style>{`
        @keyframes ppFloat {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--pp-rot, 0deg)); }
          50% { transform: translate3d(8px, -14px, 0) rotate(calc(var(--pp-rot, 0deg) + 4deg)); }
        }
        @keyframes ppDashFlow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -140; }
        }
        .pp-float {
          animation: ppFloat 12s ease-in-out infinite;
          will-change: transform;
        }
        .pp-dash-flow {
          animation: ppDashFlow 18s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pp-float, .pp-dash-flow { animation: none !important; }
        }
      `}</style>

      {/* Modals: EnrollModal on school.html, WelcomeModal on index.html */}
      {isSchoolPage ? (
        <EnrollModal
          isOpen={showEnrollModal}
          onClose={() => setShowEnrollModal(false)}
          onGoToNotes={handleModalGoToNotes}
        />
      ) : (
        <WelcomeModal
          isOpen={showWelcomeModal}
          onClose={dismissWelcomeModal}
          onGoToNotes={handleModalGoToNotes}
          onGoToEnroll={handleModalGoToEnroll}
        />
      )}

      {/* Sticky Navbar (+ Smart Android-Only Top App Banner stacked cleanly above it) */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-gray-200/80 z-50 shadow-sm">
        <AndroidAppTopBanner />
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 sm:h-20 items-center gap-2">
            {/* Logo area — shrinks cleanly on narrow phones so hamburger stays visible */}
            <a
              href="#home"
              onClick={closeMenu}
              className="flex items-center space-x-2 sm:space-x-2.5 group min-w-0 flex-1 md:flex-none"
            >
              <div className="bg-gradient-to-br from-blue-700 to-indigo-700 group-hover:from-blue-800 group-hover:to-indigo-800 p-1.5 sm:p-2 rounded-xl transition-all shadow-sm shrink-0">
                <PiLogoMark className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-xl lg:text-2xl font-extrabold text-blue-950 tracking-tight leading-none truncate">
                  Pi <span className="text-blue-600">&amp;</span> Pixels
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold text-gray-500 tracking-wide sm:tracking-wider uppercase mt-0.5 truncate">
                  Academy of Computer Science
                </span>
              </div>
            </a>

            {/* Desktop Navigation — Board PYQs & Sample Papers always visible */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3.5 xl:gap-4 shrink-0">
              <a
                href="#programs"
                className="hidden xl:inline text-gray-700 hover:text-blue-700 font-medium text-sm whitespace-nowrap transition-colors"
              >
                Courses
              </a>
              <a
                href="/pyqs/"
                onClick={handleOpenPyqShowcase}
                className="inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs lg:text-sm font-bold hover:bg-emerald-100 whitespace-nowrap transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                <span>Board PYQs</span>
              </a>
              <a
                href="/sample-papers/"
                onClick={(e) => handleOpenSamplePapersShowcase(e)}
                className="inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs lg:text-sm font-bold hover:bg-indigo-100 whitespace-nowrap transition-colors"
              >
                <FileCheck2 className="h-3.5 w-3.5 text-indigo-700 shrink-0" />
                <span>Sample Papers</span>
              </a>
              <a
                href="#/notes"
                onClick={handleOpenNotes}
                className="inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs lg:text-sm font-bold hover:bg-blue-100 whitespace-nowrap transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>Notes</span>
              </a>
              <a
                href="/logic-lab/"
                onClick={handleOpenLogicLabShowcase}
                className="hidden xl:inline-flex items-center gap-1 text-gray-700 hover:text-blue-700 font-semibold text-sm whitespace-nowrap transition-colors"
              >
                <Cpu className="h-4 w-4 text-blue-600 shrink-0" />
                <span>Logic Lab</span>
              </a>
              <a
                href="/calculus-lab/"
                onClick={handleOpenCalculusLab}
                className="hidden 2xl:inline-flex items-center gap-1 text-gray-700 hover:text-violet-700 font-semibold text-sm whitespace-nowrap transition-colors"
              >
                <TrendingUp className="h-4 w-4 text-violet-600 shrink-0" />
                <span>Calculus Lab</span>
              </a>
              <a
                href="#results"
                className="hidden lg:inline text-gray-700 hover:text-blue-700 font-medium text-sm whitespace-nowrap transition-colors"
              >
                Results
              </a>
              <a
                href="#/portal"
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs lg:text-sm font-bold shadow-sm whitespace-nowrap transition-all"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-sky-300 shrink-0" />
                <span>Portal</span>
              </a>
              <a
                href="#enroll"
                onClick={(e) => {
                  if (isSchoolPage) {
                    e.preventDefault();
                    setShowEnrollModal(true);
                  }
                }}
                className="px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-xl text-xs lg:text-sm font-bold hover:from-blue-800 hover:to-indigo-800 transition-all shadow-md whitespace-nowrap"
              >
                Enroll
              </a>
            </div>

            {/* Mobile quick pills + always-visible hamburger button */}
            <div className="md:hidden flex items-center gap-1.5 shrink-0">
              <a
                href="/sample-papers/"
                onClick={(e) => handleOpenSamplePapersShowcase(e)}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold"
              >
                <FileCheck2 className="h-3.5 w-3.5 text-indigo-700" />
                <span>Papers</span>
              </a>
              <a
                href="#/portal"
                onClick={closeMenu}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold active:bg-slate-800 shrink-0"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-sky-300" />
                <span>Portal</span>
              </a>
              <button
                type="button"
                onClick={toggleMenu}
                className="p-2 rounded-lg text-gray-800 bg-gray-50 border border-gray-200 hover:text-blue-700 hover:bg-gray-100 focus:outline-none shrink-0"
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMenuOpen && (
          <>
            <div
              onClick={closeMenu}
              className="fixed inset-0 bg-black/30 backdrop-blur-[1px] md:hidden z-40"
              aria-hidden="true"
            />
            <div className="relative z-50 md:hidden bg-white border-t border-gray-100 shadow-xl px-4 pt-3 pb-5 space-y-1.5 max-h-[85vh] overflow-y-auto">
              <a
                href="#/portal"
                onClick={closeMenu}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors shadow-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4 text-sky-300" />
                  Student Portal
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-white/15 text-sky-200">
                  Sign In
                </span>
              </a>
              <a
                href="/sample-papers/"
                onClick={(e) => handleOpenSamplePapersShowcase(e)}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-indigo-950 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-indigo-700" />
                  Sample Papers (Classes 8–12)
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-indigo-700 text-white">
                  Free PDF
                </span>
              </a>
              <a
                href="/pyqs/"
                onClick={handleOpenPyqShowcase}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-emerald-950 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4 text-emerald-700" />
                  Board PYQ Papers
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                  2023–26
                </span>
              </a>
              <a
                href="/logic-lab/"
                onClick={handleOpenLogicLabShowcase}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-sky-950 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-sky-700" />
                  Logic Gate Lab
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-sky-700 text-white">
                  Interactive
                </span>
              </a>
              <a
                href="/calculus-lab/"
                onClick={handleOpenCalculusLab}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-violet-950 bg-violet-50 border border-violet-200 hover:bg-violet-100 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-violet-700" />
                  Calculus Lab (Free)
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-violet-700 text-white">
                  No Login
                </span>
              </a>
              <a
                href="#/notes"
                onClick={handleOpenNotes}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-700" />
                  Study Material Hub
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-700 text-white">
                  Free
                </span>
              </a>
              <a href="#method" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Methodology
              </a>
              <a href="#programs" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Courses
              </a>
              <a href="#results" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Results
              </a>
              <a href="#contact" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Contact &amp; Location
              </a>
              <div className="pt-1.5">
                <AndroidAppInlineStrip variant="light" />
              </div>
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <a
                  href="#enroll"
                  onClick={(e) => {
                    closeMenu();
                    if (isSchoolPage) {
                      e.preventDefault();
                      setShowEnrollModal(true);
                    }
                  }}
                  className="py-3 bg-blue-700 text-white text-center text-sm font-bold rounded-xl shadow-sm active:bg-blue-800"
                >
                  Enroll Now
                </a>
                <a
                  href="tel:+917449858122"
                  onClick={closeMenu}
                  className="py-3 bg-gray-100 text-gray-900 text-center text-sm font-bold rounded-xl border border-gray-200 inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-4 w-4 text-blue-700" /> Call Us
                </a>
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Hero Section (Dynamic 60fps Canvas Backdrop) */}
      <section
        id="home"
        className="relative pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950"
      >
        <HeroMathCanvas />
        <div className="sm:hidden absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_30%,rgba(15,23,42,0.55),transparent_80%)] z-0 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="min-w-0 w-full lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-900/60 backdrop-blur-md border border-sky-400/35 text-sky-200 font-semibold text-[11px] sm:text-sm uppercase tracking-wider mb-5 sm:mb-6 shadow-[0_0_24px_rgba(56,189,248,0.22)]">
                <span className="w-2 h-2 rounded-full bg-sky-400 mr-2 animate-pulse"></span>
                Admissions Open • 2026 &amp; 2027
              </div>

              <h1 className="text-[1.8rem] leading-[1.15] sm:text-5xl lg:text-[3.6rem] font-extrabold text-white tracking-tight mb-4 sm:mb-6 break-words">
                Beyond Computer Science.
                <span className="block mt-1.5 text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-200 to-white">
                  Into the Science of Tomorrow.
                </span>
              </h1>

              <p className="max-w-2xl mx-auto lg:mx-0 text-sm sm:text-xl font-medium text-blue-100/90 leading-relaxed mb-4">
                Where Mathematics, Computing, Logic and Emerging Technologies converge — from ICSE &amp; ISC foundations to University Computer Science, AI, and Data Science.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-base sm:text-lg font-bold tracking-wide text-white mb-7 sm:mb-8">
                <span>Explore. Understand. Create.</span>
                <span className="hidden sm:inline text-sky-400">•</span>
                <span className="text-sm sm:text-base font-medium italic text-sky-300">
                  ICSE, ISC &amp; CBSE Computer Science by Subhasis Sir (Subhasis Das).
                </span>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4">
                <a
                  href="#enroll"
                  onClick={(e) => {
                    if (isSchoolPage) {
                      e.preventDefault();
                      setShowEnrollModal(true);
                    }
                  }}
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold text-base sm:text-lg transition-all transform hover:-translate-y-0.5 shadow-[0_10px_30px_rgba(37,99,235,0.45)] flex items-center justify-center"
                >
                  Enroll Now <ChevronRight className="ml-2 h-5 w-5" />
                </a>
                <a
                  href="#/portal"
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 bg-white/10 hover:bg-white/15 active:bg-white/20 text-white border border-sky-400/35 rounded-xl font-bold text-base sm:text-lg backdrop-blur-md transition-all flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="h-5 w-5 text-sky-300" />
                  <span>Student Portal</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-300" />
                </a>
              </div>

              {/* Secondary Google Play Store App Badge */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <PlayStoreBadge size="md" />
                <a
                  href="#android-app"
                  className="text-xs font-semibold text-sky-200/90 hover:text-white transition-colors"
                >
                  Free Android App • Notes, PYQs &amp; MCQs
                </a>
              </div>
            </div>

            {/* Right Interactive Academic Blueprint Card */}
            <div className="min-w-0 w-full lg:col-span-5">
              <div className="rounded-3xl bg-slate-950/85 border border-sky-400/25 shadow-[0_24px_60px_rgba(2,6,23,0.65)] backdrop-blur-xl overflow-hidden">
                <div className="px-4 sm:px-5 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-400/80"></span>
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-400/80"></span>
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-400/80"></span>
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-sky-300 font-semibold tracking-wider truncate">
                    pi_and_pixels.blueprint
                  </span>
                </div>

                <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
                  <div className="font-mono text-[11px] sm:text-sm bg-slate-900/90 rounded-2xl p-4 border border-slate-800 leading-relaxed text-blue-100 overflow-x-auto max-w-full">
                    <p className="text-slate-400">// First-Principles CS Curriculum</p>
                    <p>
                      <span className="text-sky-400">const</span> focus = [
                    </p>
                    <p className="pl-3.5 sm:pl-5">
                      <span className="text-emerald-300">&quot;Logic &amp; K-Maps&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;Java &amp; Python&quot;</span>,
                    </p>
                    <p className="pl-3.5 sm:pl-5">
                      <span className="text-emerald-300">&quot;DSA &amp; Big-O&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;AI &amp; Data Science&quot;</span>
                    </p>
                    <p>];</p>
                    <p className="mt-1.5">
                      <span className="text-sky-400">while</span> (curious) &#123;{' '}
                      <span className="text-white font-semibold">masterFundamentals()</span>; &#125;
                      <span className="inline-block w-1.5 h-4 bg-sky-400 ml-1 align-middle animate-pulse" />
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div className="min-w-0 rounded-2xl bg-gradient-to-br from-blue-950/90 to-slate-900/90 border border-sky-500/25 p-3.5">
                      <p className="font-mono text-[10px] sm:text-[11px] text-sky-300 uppercase tracking-wider">
                        Board Excellence
                      </p>
                      <p className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 leading-tight">
                        Many Centums
                      </p>
                      <p className="text-[11px] sm:text-xs text-blue-200/80 mt-0.5">
                        Perfect 100/100 Scores
                      </p>
                    </div>
                    <div className="min-w-0 rounded-2xl bg-gradient-to-br from-indigo-950/90 to-slate-900/90 border border-indigo-400/25 p-3.5">
                      <p className="font-mono text-[10px] sm:text-[11px] text-indigo-300 uppercase tracking-wider">
                        Batch Average
                      </p>
                      <p className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 leading-tight">
                        91.5+
                      </p>
                      <p className="text-[11px] sm:text-xs text-blue-200/80 mt-0.5">
                        Consistent Distinction
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
                    {['ICSE / ISC (VI–XII)', 'CBSE (IX–XII)', 'B.Tech / BCA / MCA', 'AI & Data Science'].map((tag) => (
                      <span
                        key={tag}
                        className="text-[10.5px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-800/90 text-sky-200 border border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Glass Stats Strip */}
          <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 text-left">
            {[
              { value: '100 / 100', label: 'Many Perfect Board Centums' },
              { value: '92.26%', label: 'Peak ICSE Batch Average' },
              { value: 'Class VI → MCA', label: 'School Boards to Degree CS' },
              { value: 'Free Resources', label: 'Notes, Sample Papers & Labs' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-2xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 p-4 backdrop-blur-sm transition-colors"
              >
                <p className="text-base sm:text-2xl font-extrabold text-white">{stat.value}</p>
                <p className="text-[11px] sm:text-sm text-blue-200/80 mt-1 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Philosophy / The Pi & Pixels Method */}
      <section id="method" className="relative py-16 sm:py-22 bg-white overflow-hidden border-b border-gray-100">
        <OrganicMathBackdrop variant="method" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="inline-block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full mb-3">
              π (Logic) + Pixels (Computation)
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-4">
              The Pi &amp; Pixels Approach
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full mb-4 sm:mb-5"></div>
            <p className="text-base sm:text-lg text-gray-600">
              We don&apos;t teach students to memorize syntax for a single exam — we train mathematical reasoning, algorithmic clarity, and clean engineering habits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                icon: Target,
                badge: '01 • First Principles',
                title: 'Mathematical Rigor',
                desc: 'Boolean algebra, K-Maps, number systems, summations, and Big-O complexity derived step-by-step from first principles.',
              },
              {
                icon: Terminal,
                badge: '02 • Dry-Run Mastery',
                title: 'Board-Ready Coding',
                desc: 'Line-by-line memory tracing, recursion call-stack tables, and clean Java & Python code aligned strictly to CISCE & CBSE standards.',
              },
              {
                icon: Layers,
                badge: '03 • Visual Learning',
                title: 'Structured Study Hub',
                desc: 'Custom SVG logic circuits, K-Map groupings, data-structure diagrams, LaTeX formulas, and full-length solved board papers.',
              },
              {
                icon: Cpu,
                badge: '04 • Future Track',
                title: 'Beyond Textbooks',
                desc: 'Seamless bridge from school fundamentals to Data Structures, Algorithms, Artificial Intelligence, and Data Science.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group min-w-0 bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-gray-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 flex flex-col relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-sky-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <span className="font-mono text-[10.5px] font-bold text-blue-700 uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="relative py-16 sm:py-22 bg-slate-50/80 overflow-hidden">
        <OrganicMathBackdrop variant="programs" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="inline-block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-white border border-blue-200 px-3.5 py-1 rounded-full mb-3">
              Structured Pathways
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-4">
              Our Programs
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Comprehensive curricula designed to build an unshakeable foundation and advance your technical expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            {/* Board Curriculum Card */}
            <div className="min-w-0 bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-gray-200/80 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-3">
                <div className="flex items-center min-w-0">
                  <div className="p-2.5 rounded-2xl bg-white/10 border border-white/15 mr-3.5 shrink-0">
                    <BookOpen className="h-6 w-6 text-sky-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">Board Curriculum</h3>
                    <p className="text-xs text-blue-200 mt-0.5 truncate">School Foundation &amp; Board Excellence</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold px-3 py-1 rounded-lg bg-white/10 text-sky-200 border border-white/15">
                  VI – XII
                </span>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  <ul className="space-y-5 sm:space-y-6">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <div className="h-2 w-2 rounded-full bg-blue-700"></div>
                        </div>
                      </div>
                      <div className="ml-3.5">
                        <h4 className="text-lg sm:text-xl font-bold text-gray-900">ICSE &amp; ISC Curriculum</h4>
                        <p className="text-blue-700 font-semibold text-xs sm:text-sm mb-1.5">
                          Class VI to XII (Computer Applications &amp; Computer Science)
                        </p>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Structured coverage of Java (BlueJ), Python foundations, Boolean Algebra &amp; K-Maps, Combinational Circuits, Recursion, 2D Matrices, Data Structures, and 70/100-mark board papers.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <div className="h-2 w-2 rounded-full bg-blue-700"></div>
                        </div>
                      </div>
                      <div className="ml-3.5">
                        <h4 className="text-lg sm:text-xl font-bold text-gray-900">CBSE Curriculum</h4>
                        <p className="text-blue-700 font-semibold text-xs sm:text-sm mb-1.5">
                          Class IX to XII (Computer Science &amp; IP)
                        </p>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Python programming, data handling, SQL &amp; relational databases, computer networks, and practical project guidance tailored for top board performance.
                        </p>
                      </div>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Java (BlueJ)', 'Python', 'Boolean & K-Maps', 'Sample Papers', 'Board PYQs'].map((pill) => (
                      <span
                        key={pill}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-100"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4">
                    <a href="#/notes" onClick={handleOpenNotes} className="text-sm font-bold text-blue-700 hover:text-blue-900 inline-flex items-center">
                      Free Notes <ChevronRight className="h-4 w-4 ml-0.5" />
                    </a>
                    <a
                      href="/sample-papers/"
                      onClick={(e) => handleOpenSamplePapersShowcase(e)}
                      className="text-sm font-bold text-indigo-700 hover:text-indigo-900 inline-flex items-center"
                    >
                      Sample Papers <ChevronRight className="h-4 w-4 ml-0.5" />
                    </a>
                    <a
                      href="/pyqs/"
                      onClick={handleOpenPyqShowcase}
                      className="text-sm font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center"
                    >
                      Board PYQs <ChevronRight className="h-4 w-4 ml-0.5" />
                    </a>
                  </div>
                  <a
                    href="#enroll"
                    onClick={(e) => {
                      if (isSchoolPage) {
                        e.preventDefault();
                        setShowEnrollModal(true);
                      }
                    }}
                    className="text-sm font-bold text-gray-800 hover:text-blue-700 inline-flex items-center"
                  >
                    Request Batch Details <ArrowUpRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Specialized Programs Card */}
            <div className="min-w-0 bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-gray-200/80 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-3">
                <div className="flex items-center min-w-0">
                  <div className="p-2.5 rounded-2xl bg-white/15 border border-white/20 mr-3.5 shrink-0">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">Degree &amp; Specialized</h3>
                    <p className="text-xs text-blue-100 mt-0.5 truncate">University CS &amp; Emerging Tech Tracks</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold px-3 py-1 rounded-lg bg-white/15 text-white border border-white/20">
                  UG / PG
                </span>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  <ul className="space-y-4 sm:space-y-5">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                          <ChevronRight className="h-4 w-4 text-blue-700" />
                        </div>
                      </div>
                      <div className="ml-3.5">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900">B.Tech, BCA, MCA, BSc CS</h4>
                        <p className="text-sm text-gray-600">
                          Core university subjects: C/C++/Java/Python, Data Structures &amp; Algorithms, DBMS, Operating Systems, Digital Logic &amp; Computer Architecture.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                          <ChevronRight className="h-4 w-4 text-blue-700" />
                        </div>
                      </div>
                      <div className="ml-3.5">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900">Artificial Intelligence</h4>
                        <p className="text-sm text-gray-600">
                          Machine Learning fundamentals, Neural Networks, mathematical foundations, and modern AI workflows.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                          <ChevronRight className="h-4 w-4 text-blue-700" />
                        </div>
                      </div>
                      <div className="ml-3.5">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900">Data Science</h4>
                        <p className="text-sm text-gray-600">
                          Statistical thinking, Python data analysis, visualization, and real-world analytical problem solving.
                        </p>
                      </div>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['DSA & Algorithms', 'C / C++ / Java', 'DBMS & OS', 'Machine Learning', 'Data Science'].map((pill) => (
                      <span
                        key={pill}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-100"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-gray-100 flex items-center justify-end">
                  <a
                    href="#enroll"
                    onClick={(e) => {
                      if (isSchoolPage) {
                        e.preventDefault();
                        setShowEnrollModal(true);
                      }
                    }}
                    className="text-sm font-bold text-blue-700 hover:text-blue-900 inline-flex items-center"
                  >
                    Inquire for Mentorship <ArrowUpRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Study Hub, Sample Papers & Board PYQs Showcase Banner */}
      <section className="py-14 sm:py-18 bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 text-white relative overflow-hidden">
        <BannerMathBackdrop />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-sky-400/35 text-sky-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3.5 backdrop-blur-sm">
                <Zap className="h-3.5 w-3.5 text-sky-300" />
                Open Digital Resource
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2.5 sm:mb-3">
                Study Hub, Sample Papers &amp; Board PYQs
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-lg leading-relaxed max-w-2xl">
                Access chapter-wise ICSE &amp; ISC Computer Science notes with visual SVG diagrams &amp; K-Maps, free printable CISCE Sample Papers, verified 2023–2026 Board PYQs, plus interactive MCQs and digital tests inside the Student Portal.
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5 flex flex-col sm:flex-row flex-wrap gap-3 lg:justify-end">
              <a
                href="#/notes"
                onClick={handleOpenNotes}
                className="w-full sm:w-auto px-5 py-3 bg-white text-blue-950 hover:bg-blue-50 active:bg-blue-100 rounded-xl font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <BookOpen className="h-4 w-4 text-blue-700" />
                Study Hub
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="/sample-papers/"
                onClick={(e) => handleOpenSamplePapersShowcase(e)}
                className="w-full sm:w-auto px-5 py-3 bg-indigo-500/90 hover:bg-indigo-500 text-white border border-indigo-300/40 rounded-xl font-extrabold text-sm shadow-md backdrop-blur-sm transition-all flex items-center justify-center gap-2"
              >
                <FileCheck2 className="h-4 w-4 text-indigo-100" />
                Sample Papers
              </a>
              <a
                href="/pyqs/"
                onClick={handleOpenPyqShowcase}
                className="w-full sm:w-auto px-5 py-3 bg-emerald-500/90 hover:bg-emerald-500 text-white border border-emerald-300/40 rounded-xl font-extrabold text-sm shadow-md backdrop-blur-sm transition-all flex items-center justify-center gap-2"
              >
                <FileText className="h-4 w-4 text-emerald-100" />
                Board PYQs (23–26)
              </a>
            </div>
          </div>

          <div className="mt-7 sm:mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { cls: 'Class 8', id: 'class-8', desc: 'OS, GUI, Java & Sample Papers' },
              { cls: 'Class 9', id: 'class-9', desc: 'OOP Java, Loops & Sample Papers' },
              { cls: 'Class 10', id: 'class-10', desc: 'Arrays, Strings, PYQs & Mock PDFs' },
              { cls: 'Class 11', id: 'class-11', desc: 'Numbers, Logic & Sample Papers' },
              { cls: 'Class 12', id: 'class-12', desc: 'K-Maps, DSA, PYQs & Mock PDFs' },
            ].map((item, idx) => (
              <a
                key={item.cls}
                href={`/sample-papers/${item.id}/`}
                onClick={(e) => handleOpenSamplePapersShowcase(e, item.id)}
                className={`min-w-0 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-sky-300/45 p-3.5 sm:p-4 transition-all group backdrop-blur-md ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-white text-sm">{item.cls}</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="text-xs text-blue-200/85 mt-1">{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Free Sample Question Papers Showcase Strip */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/70 p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-700 text-white text-[11px] font-extrabold uppercase tracking-wider">
                    <FileCheck2 className="h-3.5 w-3.5" /> Free Printable Mock Papers
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold">
                    100% Free • Print-Friendly PDF
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  ICSE &amp; ISC Computer Sample Question Papers
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Practice full-length <strong>100-mark ICSE Class 10</strong> and <strong>70-mark ISC Class 12</strong> mock papers (plus Classes 8, 9 &amp; 11) designed by Subhasis Sir. Export clean, ink-friendly Question Paper PDFs anytime — sign in free to unlock step-by-step solutions, Java programs &amp; VDTs.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                <a
                  href="/sample-papers/"
                  onClick={(e) => handleOpenSamplePapersShowcase(e)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-extrabold shadow-md transition-colors"
                >
                  <FileCheck2 className="h-4 w-4" />
                  Browse All Sample Papers
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#/portal/sample-papers"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLaunchPortalSamplePapers();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-blue-900 border border-blue-200 text-sm font-extrabold transition-colors"
                >
                  <Lock className="h-4 w-4 text-blue-700" />
                  Sign In for Solutions
                </a>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-indigo-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { id: 'class-10', label: 'Class 10 (ICSE)', meta: '100 Marks • 2 hrs' },
                { id: 'class-12', label: 'Class 12 (ISC)', meta: '70 Marks • 3 hrs' },
                { id: 'class-9', label: 'Class 9 (ICSE)', meta: '100 Marks • 2 hrs' },
                { id: 'class-11', label: 'Class 11 (ISC)', meta: '70 Marks • 3 hrs' },
                { id: 'class-8', label: 'Class 8 (ICSE)', meta: '80 Marks • 2 hrs' },
              ].map((item, idx) => (
                <a
                  key={item.id}
                  href={`/sample-papers/${item.id}/`}
                  onClick={(e) => handleOpenSamplePapersShowcase(e, item.id)}
                  className={`rounded-2xl bg-white hover:bg-indigo-50/70 border border-gray-200 hover:border-indigo-300 p-3.5 transition-all group ${
                    idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-indigo-800">
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                  </div>
                  <p className="text-[11px] font-semibold text-gray-500 mt-1">{item.meta}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Interactive Labs: Logic Gate Lab + Free Calculus Lab */}
      <section id="logic-lab" className="relative py-16 sm:py-22 bg-slate-50 border-b border-gray-200/80 overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 border border-blue-500/25 p-6 sm:p-10 lg:p-12 shadow-2xl text-white relative overflow-hidden">
            {/* Subtle corner ambient glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden="true" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy & CTA */}
              <div className="min-w-0 lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-[11px] font-extrabold uppercase tracking-wider">
                    <Cpu className="h-3.5 w-3.5" /> Interactive Product • Student Portal
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
                    Free with Student Login
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                    Pi &amp; Pixels <span className="text-sky-400">Logic Gate Lab</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-3">
                    Design and run combinational digital circuits visually with{' '}
                    <strong className="text-white">AND, OR, NOT, NAND, NOR, XOR &amp; XNOR</strong> gates (2–4 inputs).
                    Type any <strong className="text-sky-300">Boolean expression</strong> to auto-generate &amp; minimize its circuit
                    into <strong className="text-emerald-400">Minimal SOP / POS</strong>, inspect full{' '}
                    <strong className="text-white">Truth Tables (Σ / Π)</strong>, and export A4 PDF lab reports.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs font-bold text-slate-200">
                  {[
                    '7 IEEE Gates (2–4 Inputs)',
                    'Expression → Auto Circuit',
                    'SOP / POS Exact Minimizer',
                    'PDF Lab Report & Truth Table',
                  ].map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10"
                    >
                      <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-1 space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href="#/portal/logic-lab"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLaunchLogicLab();
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-blue-600/30 transition-all"
                    >
                      <Lock className="h-4 w-4 text-sky-200" />
                      Sign In &amp; Launch Logic Lab
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href="/logic-lab/"
                      onClick={handleOpenLogicLabShowcase}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sky-200 hover:text-white font-bold text-sm transition-colors"
                    >
                      Explore &amp; Try Demo
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-snug">
                    Student login required • First-time users complete a quick profile setup (Name &amp; Class).
                  </p>
                </div>
              </div>

              {/* Right Visual Simulator Preview Card */}
              <div className="min-w-0 lg:col-span-6">
                <div className="rounded-2xl bg-slate-950/90 border border-sky-400/25 shadow-2xl overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-sky-300 truncate">
                      half_adder.circuit • Simulated
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-extrabold">
                      LIVE 1/0
                    </span>
                  </div>

                  <div className="p-3 sm:p-4">
                    <LogicLabPreviewSvg />
                  </div>

                  <div className="px-4 py-3 bg-slate-900/95 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-emerald-300 font-extrabold">S = A ⊕ B = 1</span>
                    <span className="text-slate-300 font-bold">C = A · B = 0</span>
                    <span className="text-sky-300 text-[11px] font-bold">SOP: Σ(1, 2)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Open Companion Strip: Free Interactive Calculus Lab (No Login Required) */}
          <div className="rounded-3xl border border-violet-200 bg-gradient-to-r from-violet-50 via-white to-blue-50 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-700 text-white text-[11px] font-extrabold uppercase tracking-wider">
                  <TrendingUp className="h-3.5 w-3.5" /> Interactive Calculus Lab
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold">
                  100% Free • Open Without Login
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                Visualize Derivatives, Integrals, Area Between Curves &amp; AI Gradient Descent
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Enter any function to inspect live <strong>Δx / Δy</strong> tangent slopes, <strong>LHD vs. RHD</strong> corners, <strong>+C</strong> antiderivative families, Riemann sum animators, and how machine learning uses derivatives to minimize loss — plus export branded A4 PDF lab sheets.
              </p>
            </div>
            <a
              href="/calculus-lab/"
              onClick={handleOpenCalculusLab}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-extrabold shadow-md transition-colors"
            >
              <TrendingUp className="h-4 w-4" />
              Launch Free Calculus Lab
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Outstanding Results Section */}
      <section id="results" className="relative py-16 sm:py-22 bg-white overflow-hidden">
        <OrganicMathBackdrop variant="results" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
            <span className="inline-block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full mb-3">
              Proven Track Record
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-4 flex items-center justify-center">
              <Trophy className="mr-2.5 sm:mr-3 h-7 w-7 sm:h-8 sm:w-8 text-blue-600" /> Outstanding Results
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-slate-900 to-blue-600 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Consistently achieving top scores and perfect centums in ICSE Computer Applications under the guidance of Subhasis Das.
            </p>
          </div>

          {/* Mobile-Only Batch Switcher Tabs */}
          <div className="md:hidden grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-gray-100 border border-gray-200 mb-5">
            {['2026', '2025'].map((year) => {
              const active = activeResultBatch === year;
              const batch = BATCH_RESULTS[year];
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setActiveResultBatch(year)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? 'bg-blue-700 text-white shadow-sm'
                      : 'text-gray-700 hover:bg-white/70'
                  }`}
                >
                  ICSE {year}
                  <span className={`block text-[10px] font-semibold mt-0.5 ${active ? 'text-blue-100' : 'text-gray-500'}`}>
                    Avg: {batch.avg}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile: Active Selected Batch Card */}
          <div className="md:hidden">
            {renderBatchCard(activeResultBatch)}
          </div>

          {/* Desktop: Both Batches Side-by-Side */}
          <div className="hidden md:grid md:grid-cols-2 gap-8">
            {renderBatchCard('2026')}
            {renderBatchCard('2025')}
          </div>
        </div>
      </section>

      {/* Dedicated Google Play Android App Spotlight Section (with Desktop QR Code) */}
      <AndroidAppSpotlightSection />

      {/* Enrollment Inquiry Section */}
      <section id="enroll" className="relative py-16 sm:py-22 bg-blue-50/70 overflow-hidden">
        <OrganicMathBackdrop variant="enroll" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-white border border-blue-200 px-3.5 py-1 rounded-full mb-3">
              <GraduationCap className="h-3.5 w-3.5" /> Admission Inquiry
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-4">
              Start Your Journey
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Fill out the inquiry form below, and we will reach out with batch schedules and enrollment guidance.
            </p>
          </div>

          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-xl p-5 sm:p-8 md:p-12 border border-blue-100">
            {formStatus === 'success' ? (
              <div className="text-center py-10 sm:py-12">
                <CheckCircle className="h-14 w-14 sm:h-16 sm:w-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  Inquiry Submitted Successfully!
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6">
                  Thank you for your interest. We will contact you shortly.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="px-6 py-2.5 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                      placeholder="e.g. +91 9876543210"
                    />
                  </div>

                  <div>
                    <label htmlFor="session" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                      Session *
                    </label>
                    <select
                      id="session"
                      name="session"
                      required
                      value={formData.session}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select Session</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="board" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                      Board / University *
                    </label>
                    <select
                      id="board"
                      name="board"
                      required
                      value={formData.board}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select Board</option>
                      <option value="ICSE">ICSE</option>
                      <option value="ISC">ISC</option>
                      <option value="CBSE">CBSE</option>
                      <option value="WBCHSE">WBCHSE</option>
                      <option value="College/Degree">College / Degree Program</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="grade" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                    Class / Grade / Program *
                  </label>
                  <input
                    type="text"
                    id="grade"
                    name="grade"
                    required
                    value={formData.grade}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                    placeholder="e.g. Class 10, Class 12 ISC, BCA 1st Year, B.Tech CSE"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                    Brief Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all resize-none"
                    placeholder="Any specific questions or course interests?"
                  ></textarea>
                </div>

                {formStatus === 'error' && (
                  <div className="p-3.5 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200">
                    There was an error submitting your inquiry. Please check your connection or contact us directly via WhatsApp.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-3.5 sm:py-4 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white rounded-xl font-bold text-base sm:text-lg transition-all shadow-md flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === 'submitting' ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Submit Inquiry <Send className="ml-2 h-5 w-5" />
                    </span>
                  )}
                </button>
                <p className="text-xs text-center text-gray-500 mt-3">
                  By submitting this form, you agree to allow Pi &amp; Pixels to contact you regarding enrollment.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-16 sm:py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-4">
              Contact &amp; Location
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Ready to begin? Reach out directly, follow our updates, or visit our academy in Shyamnagar.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 p-2">
            {/* Contact Info Panel */}
            <div className="min-w-0 p-4 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-blue-950 mb-5 sm:mb-7">Get In Touch</h3>

                <ul className="space-y-4 sm:space-y-6">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-50 border border-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <Phone className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Phone</h4>
                      <a href="tel:+917449858122" className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold">
                        +91 7449858122
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-50 border border-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <MessageCircle className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">WhatsApp</h4>
                      <a
                        href="https://wa.me/917449858122"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold"
                      >
                        +91 7449858122
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-50 border border-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <Mail className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Email</h4>
                      <a href="mailto:piandpixels@gmail.com" className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold break-all">
                        piandpixels@gmail.com
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-50 border border-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <Globe className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Website</h4>
                      <a
                        href="https://piandpixels.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold break-all"
                      >
                        https://piandpixels.in/
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-50 border border-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <MapPin className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Location</h4>
                      <p className="text-gray-700 text-sm sm:text-lg font-medium leading-snug">
                        Indradeep, Pincol, Shyamnagar, West Bengal
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social Media Handles */}
              <div className="mt-7 pt-5 border-t border-gray-100">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                  Follow Pi &amp; Pixels
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                  <a
                    href="https://www.instagram.com/piandpixelscs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-700 text-blue-800 hover:text-white border border-blue-200 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">@piandpixelscs</span>
                  </a>
                  <a
                    href="https://www.facebook.com/piandpixels"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-700 text-blue-800 hover:text-white border border-blue-200 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <FacebookIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">/piandpixels</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Map Panel */}
            <div className="min-w-0 h-[280px] sm:h-[380px] lg:h-full lg:min-h-[420px] bg-gray-100 rounded-2xl overflow-hidden p-1.5 sm:p-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1004.7515706930296!2d88.37474207361875!3d22.820671493656896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f891d334990c4f%3A0x5b9f5ce5fa945c6f!2sPi%20and%20Pixels%20-%20Subhasis%20Das!5e1!3m2!1sen!2sin!4v1793807622514!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-xl shadow-inner"
                title="Pi and Pixels Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-12 pb-24 sm:py-14 border-t border-slate-800 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-start pb-8 sm:pb-10 border-b border-slate-800">
            <div>
              <div className="flex items-center space-x-2.5 mb-3.5">
                <div className="bg-gradient-to-br from-blue-700 to-indigo-700 p-1.5 rounded-xl">
                  <PiLogoMark className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold text-white tracking-tight leading-none">
                    Pi <span className="text-sky-400">&amp;</span> Pixels
                  </span>
                  <span className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase mt-1">
                    Academy of Computer Science
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                Where Mathematics, Computing, Logic and Emerging Technologies converge. Explore. Understand. Create.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-3.5">
                Quick Navigation
              </h4>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                <li><a href="#method" className="hover:text-white transition-colors">Methodology</a></li>
                <li><a href="#programs" className="hover:text-white transition-colors">Courses</a></li>
                <li><a href="#/notes" onClick={handleOpenNotes} className="text-sky-300 hover:text-white font-semibold transition-colors">Study Material</a></li>
                <li><a href="#/portal" className="text-sky-300 hover:text-white font-semibold transition-colors">Student Portal</a></li>
                <li>
                  <a
                    href="/sample-papers/"
                    onClick={(e) => handleOpenSamplePapersShowcase(e)}
                    className="text-indigo-300 hover:text-white font-semibold transition-colors"
                  >
                    Sample Papers
                  </a>
                </li>
                <li>
                  <a
                    href="/pyqs/"
                    onClick={handleOpenPyqShowcase}
                    className="text-emerald-300 hover:text-white font-semibold transition-colors"
                  >
                    Board PYQs (23–26)
                  </a>
                </li>
                <li>
                  <a
                    href="/logic-lab/"
                    onClick={handleOpenLogicLabShowcase}
                    className="text-sky-300 hover:text-white font-semibold transition-colors"
                  >
                    Logic Gate Lab
                  </a>
                </li>
                <li>
                  <a
                    href="/calculus-lab/"
                    onClick={handleOpenCalculusLab}
                    className="text-violet-300 hover:text-white font-semibold transition-colors"
                  >
                    Calculus Lab (Free)
                  </a>
                </li>
                <li><a href="#android-app" className="text-emerald-300 hover:text-white font-semibold transition-colors">Android App</a></li>
                <li><a href="#results" className="hover:text-white transition-colors">Results</a></li>
                <li>
                  <a
                    href="#enroll"
                    onClick={(e) => {
                      if (isSchoolPage) {
                        e.preventDefault();
                        setShowEnrollModal(true);
                      }
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Enroll
                  </a>
                </li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-3.5">
                Connect With Us
              </h4>
              <div className="flex items-center gap-3 mb-4">
                <a
                  href="https://www.instagram.com/piandpixelscs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pi and Pixels Instagram"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-gray-300 hover:text-white border border-slate-800 transition-colors"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://www.facebook.com/piandpixels"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pi and Pixels Facebook"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-gray-300 hover:text-white border border-slate-800 transition-colors"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://wa.me/917449858122"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pi and Pixels WhatsApp"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-gray-300 hover:text-white border border-slate-800 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a
                  href="mailto:piandpixels@gmail.com"
                  aria-label="Email Pi and Pixels"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-gray-300 hover:text-white border border-slate-800 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
              <div className="mb-3.5">
                <PlayStoreBadge size="sm" />
              </div>
              <p className="text-xs text-gray-400">
                Indradeep, Pincol, Shyamnagar, West Bengal
              </p>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} Pi &amp; Pixels - Academy of Computer Science. Founded by Subhasis Das. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="/privacy/"
                className="text-gray-400 hover:text-sky-400 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#/admin"
                className="text-gray-500 hover:text-sky-400 transition-colors"
              >
                Admin Portal
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917449858122"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#25D366] text-white p-3.5 sm:p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:bg-[#128C7E] hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] transition-all duration-300 z-50 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          fill="currentColor"
          viewBox="0 0 16 16"
          className="w-6 h-6 sm:w-7 sm:h-7"
        >
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.056 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
        </svg>
      </a>
    </div>
  );
};

export default App;
