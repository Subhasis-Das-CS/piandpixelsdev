import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import PiLogoMark from '../components/PiLogoMark';
import { analyzeBooleanExpression } from '../components/logic-lab/booleanExpressionEngine';
import {
  Cpu,
  Wand2,
  SlidersHorizontal,
  Table2,
  FileDown,
  Maximize2,
  Lock,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle,
  Share2,
  Check,
  BookOpen,
  LayoutDashboard,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const SHARE_URL = 'https://piandpixels.in/logic-lab/';

const DEMO_EXPRESSIONS = [
  {
    label: "A'B + AB' + AB",
    subtitle: 'Reduces 3 terms → 1 OR gate!',
  },
  {
    label: "A'B'C' + A'B'C + A'BC' + ABC",
    subtitle: '3-variable ISC minimization',
  },
  {
    label: '(A + B)(A + C)',
    subtitle: 'Distributive law simplification',
  },
  {
    label: "A'B'D' + A'B'D + B'CD + BCD + A'BD",
    subtitle: '4-variable K-Map reduction',
  },
];

const FAQS = [
  {
    q: 'Is the Pi & Pixels Logic Gate Lab free to use?',
    a: 'Yes! Any school or college student can access the full Logic Gate Lab for free inside the Pi & Pixels Student Portal using Google Sign-In. First-time users simply complete a 10-second profile setup (Name, Class & Board).',
  },
  {
    q: 'Can I generate a logic circuit directly from a Boolean expression?',
    a: 'Yes. Type any Boolean expression (such as A\'B + C\'D, (A+B)(A+C), or A ⊕ B) and click Build Circuit to auto-draw and wire the entire gate schematic on screen—or click Minimize & Build to simplify it via Quine–McCluskey and draw the minimized SOP or POS circuit.',
  },
  {
    q: 'Which logic gates and input sizes are supported?',
    a: 'All 7 IEEE-standard logic gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) are supported, including configurable 2-input, 3-input, and 4-input gates for 3-variable and 4-variable ISC Karnaugh Map implementations.',
  },
  {
    q: 'Can I export my circuit and truth table for ISC / B.Tech lab files?',
    a: 'Yes! One click on Export PDF generates a crisp A4 Lab Report containing the light-theme vector circuit diagram, Boolean expressions, Cardinal SOP (Σ) & POS (Π), Canonical algebraic forms, and the complete 2ⁿ truth table stamped with your name and class.',
  },
];

const LogicLabShowcasePage = ({ onBackHome, onLaunchLab }) => {
  const [signedInUser, setSignedInUser] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [demoInput, setDemoInput] = useState(DEMO_EXPRESSIONS[0].label);
  const [demoResult, setDemoResult] = useState(() =>
    analyzeBooleanExpression(DEMO_EXPRESSIONS[0].label)
  );
  const [demoError, setDemoError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.title =
      'Logic Gate Lab — Free Boolean Expression to Circuit & Minimizer | Pi & Pixels';
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (u) => setSignedInUser(u));
    return () => unsub();
  }, []);

  const handleRunDemoPreview = (exprText) => {
    setDemoInput(exprText);
    setDemoError('');
    try {
      const res = analyzeBooleanExpression(exprText);
      setDemoResult(res);
    } catch (err) {
      setDemoError(err.message || 'Check expression syntax.');
    }
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined' && window.location.hostname === 'piandpixels.in'
        ? SHARE_URL
        : typeof window !== 'undefined'
        ? `${window.location.origin}/logic-lab/`
        : SHARE_URL;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Pi & Pixels Logic Gate Lab — Interactive Circuit Simulator & Minimizer',
          text: 'Build logic circuits visually, auto-generate circuits from Boolean expressions, minimize SOP/POS, and export PDF lab reports!',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if user cancels native share sheet
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures on non-HTTPS previews
    }
  };

  const launchCtaText = signedInUser
    ? 'Open Logic Gate Lab'
    : 'Sign In & Launch Logic Lab';

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <div className="bg-blue-600 p-1.5 rounded-lg shrink-0">
              <PiLogoMark className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-sm sm:text-base leading-none truncate">
                Pi <span className="text-sky-400">&amp;</span> Pixels
              </p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5 truncate">
                Logic Gate Lab Showcase
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/notes/"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#/notes';
              }}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs font-bold text-slate-200 transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-300" /> Study Hub
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-sky-200 transition-colors"
              title="Copy shareable link to this Logic Gate Lab page"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" /> Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" /> Share
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onLaunchLab}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
            >
              <Cpu className="h-4 w-4" />
              <span className="hidden sm:inline">{launchCtaText}</span>
              <span className="sm:hidden">Launch</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-20 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Pi &amp; Pixels Home
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" /> Interactive Digital Electronics Studio
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                  100% Free for Students
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Visual Logic Gate Lab,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-200 to-emerald-300">
                  Expression Builder &amp; Minimizer
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                Design combinational circuits with <strong className="text-white">AND, OR, NOT, NAND, NOR, XOR &amp; XNOR</strong>{' '}
                (2, 3 &amp; 4 inputs), type any <strong className="text-sky-300">Boolean expression</strong> to auto-generate and minimize
                its circuit using <strong className="text-emerald-300">Quine–McCluskey (SOP / POS)</strong>, verify every row of the{' '}
                <strong className="text-white">Truth Table</strong>, and export crisp <strong className="text-white">A4 PDF Lab Reports</strong>.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={onLaunchLab}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 transition-all"
                >
                  {!signedInUser && <Lock className="h-4 w-4 text-sky-200" />}
                  <span>{launchCtaText}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" /> Share Link Copied!
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4 text-sky-300" /> Share with Classmates
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-400 font-medium">
                {signedInUser
                  ? `Signed in as ${signedInUser.displayName || signedInUser.email} — click above to open the live workspace immediately.`
                  : 'Requires free Student Portal Google Sign-In • First-time students add Name, Class & Board in 10 seconds.'}
              </p>
            </div>

            {/* Right Interactive Expression Minimizer Teaser Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-slate-950/90 border border-sky-400/30 shadow-2xl overflow-hidden">
                <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-xs font-bold text-sky-300">
                    live_minimizer.preview
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-extrabold">
                    INTERACTIVE DEMO
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Test the Boolean Minimizer Engine Right Here:
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleRunDemoPreview(demoInput);
                    }}
                    className="flex items-center gap-2 bg-slate-900 border border-slate-700 focus-within:border-sky-400 rounded-xl px-3 py-2"
                  >
                    <span className="font-mono text-xs font-extrabold text-sky-400">F =</span>
                    <input
                      type="text"
                      value={demoInput}
                      onChange={(e) => setDemoInput(e.target.value)}
                      className="w-full bg-transparent font-mono text-sm font-bold text-white outline-none"
                      aria-label="Test Boolean expression"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shrink-0"
                    >
                      Minimize
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-1.5">
                    {DEMO_EXPRESSIONS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleRunDemoPreview(item.label)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border transition-colors ${
                          demoInput === item.label
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.1]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {demoError ? (
                    <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/40 text-rose-200 text-xs font-bold">
                      {demoError}
                    </div>
                  ) : (
                    demoResult && (
                      <div className="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 space-y-3 font-mono text-xs">
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                          <span className="text-slate-400">
                            Original ({demoResult.originalCircuit.gateCount} gates)
                          </span>
                          <span className="text-white font-bold break-all">
                            {demoResult.originalFormatted}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-emerald-400 font-extrabold">
                            Minimized SOP ({demoResult.sopCircuit.gateCount} gates)
                          </span>
                          <span className="text-emerald-300 font-black text-sm break-all">
                            {demoResult.outputLabel} = {demoResult.minResult.minimizedSop}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sky-400 font-extrabold">
                            Minimized POS ({demoResult.posCircuit.gateCount} gates)
                          </span>
                          <span className="text-sky-200 font-bold break-all">
                            {demoResult.outputLabel} = {demoResult.minResult.minimizedPos}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-3 text-[11px]">
                          <span className="text-emerald-300/90">
                            {demoResult.minResult.cardinalSop}
                          </span>
                          <span className="text-rose-300/90">
                            {demoResult.minResult.cardinalPos}
                          </span>
                        </div>
                      </div>
                    )
                  )}

                  <button
                    type="button"
                    onClick={onLaunchLab}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Wand2 className="h-4 w-4" />
                    Draw &amp; Simulate This Circuit Live in Logic Lab →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Capabilities Grid */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full mb-3">
              Built for ICSE, ISC &amp; Engineering CS
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Everything You Need for Digital Logic Design
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-3">
              Move beyond static textbook diagrams—wire, test, minimize, and document complete combinational circuits in one workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Cpu,
                title: '7 IEEE Gates (2, 3 & 4 Inputs)',
                desc: 'Drag and wire AND, OR, NOT, NAND, NOR, XOR, and XNOR gates with configurable 2/3/4 input pins for multi-variable K-Map circuits.',
              },
              {
                icon: Wand2,
                title: 'Expression → Auto Circuit',
                desc: 'Type any Boolean formula like A\'B + C\'D or (A+B)(A+C) and watch the engine automatically lay out and wire the complete circuit on screen.',
              },
              {
                icon: SlidersHorizontal,
                title: 'Exact SOP & POS Minimizer',
                desc: 'Uses Quine–McCluskey + Petrick’s Method to simplify expressions or your hand-wired canvas circuit, comparing gate counts before and after.',
              },
              {
                icon: Table2,
                title: 'Interactive 2ⁿ Truth Table & Σ / Π',
                desc: 'Automatically simulates all input combinations (up to 5 variables), lists Cardinal SOP (Σ) & POS (Π), and lets you click any row to test it live.',
              },
              {
                icon: FileDown,
                title: 'Publication-Grade PDF Lab Reports',
                desc: 'Export an ink-friendly A4 PDF containing the vector circuit diagram, Boolean expressions, cardinals, canonical forms, and full truth table.',
              },
              {
                icon: Maximize2,
                title: 'Pan, Zoom & Classroom Fullscreen',
                desc: 'Smooth scroll-wheel zoom (40%–220%), infinite drag-panning, Fit-to-Screen, Undo/Redo, and fullscreen projection mode for teachers and students.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all space-y-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900">{feat.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Access Works (3 Simple Steps) */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Start Simulating in 30 Seconds
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Sign In with Google',
                desc: 'Click Launch Logic Lab to enter the Pi & Pixels Student Portal securely with one tap.',
              },
              {
                step: '02',
                title: 'Quick Student Profile',
                desc: 'First-time learners enter Name, Class & Board once—unlocking MCQs, Study Hub & Logic Lab together.',
              },
              {
                step: '03',
                title: 'Build, Minimize & Export',
                desc: 'Wire circuits manually or type a Boolean expression, minimize SOP/POS, and download your A4 PDF report.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-slate-50 border border-gray-200 p-6 space-y-2"
              >
                <span className="font-mono text-xs font-black px-2.5 py-1 rounded-lg bg-blue-700 text-white">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-extrabold text-gray-900 pt-1">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-extrabold text-sm sm:text-base text-gray-900 hover:bg-gray-50"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-blue-700 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Final CTA Banner */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white p-7 sm:p-9 text-center space-y-4 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-extrabold">
              Ready to Build &amp; Minimize Your First Circuit?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl mx-auto">
              Guided by Subhasis Das (Pi &amp; Pixels — Academy of Computer Science). Free access for ICSE, ISC, CBSE, B.Tech, BCA &amp; MCA learners.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onLaunchLab}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base shadow-lg"
              >
                <LayoutDashboard className="h-4 w-4 text-sky-200" />
                {launchCtaText} →
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm"
              >
                Explore Pi &amp; Pixels Website
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LogicLabShowcasePage;
