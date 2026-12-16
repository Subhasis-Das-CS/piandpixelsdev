import React, { useState, useEffect, useMemo } from 'react';
import PiLogoMark from '../components/PiLogoMark';
import {
  PYQ_TRACKS,
  PYQ_PAPER_CATALOG,
  PYQ_FAQS,
} from '../data/pyqSeoCatalog';
import {
  FileText,
  Lock,
  Eye,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Cpu,
  Clock,
  Award,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  Printer,
} from 'lucide-react';

const parsePyqRouteFromPath = () => {
  if (typeof window === 'undefined') return { trackSlug: 'all', year: null };
  const parts = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .split('/');
  // Expected: ['pyqs', trackSlug?, year?]
  if (parts[0] !== 'pyqs') return { trackSlug: 'all', year: null };

  const matchedTrack = PYQ_TRACKS.find((t) => t.slug === parts[1]);
  if (!matchedTrack) return { trackSlug: 'all', year: null };

  const yr = Number(parts[2]);
  const matchedPaper = PYQ_PAPER_CATALOG.find(
    (p) => p.trackSlug === matchedTrack.slug && p.year === yr
  );
  return {
    trackSlug: matchedTrack.slug,
    year: matchedPaper ? matchedPaper.year : null,
  };
};

const PyqShowcasePage = ({
  onBackHome,
  onLaunchPortalPyqs,
  onOpenNotes,
  onOpenLogicLab,
}) => {
  const initialRoute = useMemo(() => parsePyqRouteFromPath(), []);
  const [selectedTrack, setSelectedTrack] = useState(initialRoute.trackSlug); // 'all' | 'icse-class-10' | 'isc-class-12'
  const [selectedYear, setSelectedYear] = useState(initialRoute.year); // null | 2023..2026

  // Sync browser Back/Forward navigation cleanly
  useEffect(() => {
    const onPopState = () => {
      const next = parsePyqRouteFromPath();
      setSelectedTrack(next.trackSlug);
      setSelectedYear(next.year);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeTrackObj = useMemo(
    () => PYQ_TRACKS.find((t) => t.slug === selectedTrack) || null,
    [selectedTrack]
  );

  const focusedPaper = useMemo(() => {
    if (!selectedYear || selectedTrack === 'all') return null;
    return (
      PYQ_PAPER_CATALOG.find(
        (p) => p.trackSlug === selectedTrack && p.year === selectedYear
      ) || null
    );
  }, [selectedTrack, selectedYear]);

  const visiblePapers = useMemo(() => {
    if (selectedTrack === 'all') return PYQ_PAPER_CATALOG;
    return PYQ_PAPER_CATALOG.filter((p) => p.trackSlug === selectedTrack);
  }, [selectedTrack]);

  // Keep clean URL + document.title synced as visitors browse board/year filters
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let targetPath = '/pyqs/';
    let nextTitle =
      'ICSE & ISC Board PYQ Papers (2023–2026) with Solutions | Pi & Pixels';

    if (focusedPaper) {
      targetPath = `/pyqs/${focusedPaper.trackSlug}/${focusedPaper.year}/`;
      nextTitle = focusedPaper.seoTitle;
    } else if (activeTrackObj) {
      targetPath = `/pyqs/${activeTrackObj.slug}/`;
      nextTitle = activeTrackObj.seoTitle;
    }

    if (window.location.pathname !== targetPath) {
      window.history.replaceState({}, '', targetPath);
    }
    document.title = nextTitle;
  }, [focusedPaper, activeTrackObj]);

  const handleOpenInPortal = (paper = null) => {
    try {
      if (paper) {
        sessionStorage.setItem(
          'pi_pyq_intent',
          JSON.stringify({ classId: paper.classId, year: paper.year })
        );
      } else if (activeTrackObj) {
        sessionStorage.setItem(
          'pi_pyq_intent',
          JSON.stringify({ classId: activeTrackObj.classId, year: 2026 })
        );
      }
    } catch {
      // ignore storage errors in restricted browsing modes
    }

    if (onLaunchPortalPyqs) {
      onLaunchPortalPyqs();
      return;
    }
    window.history.pushState({}, '', '/#/portal/pyq-papers');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  const handleSelectTrack = (slug) => {
    setSelectedTrack(slug);
    setSelectedYear(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFocusPaper = (paper) => {
    setSelectedTrack(paper.trackSlug);
    setSelectedYear(paper.year);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans flex flex-col">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <div className="bg-blue-700 p-1.5 rounded-lg shrink-0">
              <PiLogoMark className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-sm sm:text-base text-blue-950 leading-none truncate">
                Pi &amp; Pixels <span className="text-blue-600">Board PYQs</span>
              </p>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mt-0.5 hidden sm:block">
                ICSE Class 10 &amp; ISC Class 12 Archive (2023–2026)
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs sm:text-sm font-bold transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Website</span>
            </button>
            <button
              type="button"
              onClick={() => handleOpenInPortal(focusedPaper)}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
            >
              <Lock className="h-3.5 w-3.5 text-sky-200" />
              <span>Sign In &amp; Open Papers</span>
            </button>
          </div>
        </div>
      </header>

      {/* Dark Navy SEO Hero Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-sky-200/90"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-white underline-offset-2 hover:underline"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <button
              type="button"
              onClick={() => handleSelectTrack('all')}
              className={
                selectedTrack === 'all'
                  ? 'text-white font-extrabold'
                  : 'hover:text-white underline-offset-2 hover:underline'
              }
            >
              Board PYQ Papers
            </button>
            {activeTrackObj && (
              <>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                <button
                  type="button"
                  onClick={() => handleSelectTrack(activeTrackObj.slug)}
                  className={
                    !focusedPaper
                      ? 'text-white font-extrabold'
                      : 'hover:text-white underline-offset-2 hover:underline'
                  }
                >
                  {activeTrackObj.board} {activeTrackObj.classLabel}
                </button>
              </>
            )}
            {focusedPaper && (
              <>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                <span className="text-white font-extrabold">
                  {focusedPaper.year} ({focusedPaper.paperCode})
                </span>
              </>
            )}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-sky-400/30 text-sky-200 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                Verified Official CISCE Papers • 2023 to 2026
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                {focusedPaper
                  ? `${focusedPaper.examTitle} — ${focusedPaper.subject}`
                  : activeTrackObj
                  ? `${activeTrackObj.board} ${activeTrackObj.classLabel} ${activeTrackObj.subject} PYQ Papers (2023–2026)`
                  : 'ICSE Class 10 & ISC Class 12 Board PYQ Papers (2023–2026)'}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                {focusedPaper
                  ? focusedPaper.seoDescription
                  : activeTrackObj
                  ? activeTrackObj.seoDescription
                  : 'Solve authentic CISCE board question papers in real exam-sheet format. Solutions stay hidden until you click Show Solution—complete with Java code, Variable Description Tables (VDT), SVG Karnaugh Maps, and printable PDF mode.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenInPortal(focusedPaper)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold shadow-lg shadow-blue-900/40 transition-all"
                >
                  <span>
                    {focusedPaper
                      ? `Open Full ${focusedPaper.board} ${focusedPaper.year} Paper & Solutions`
                      : 'Sign In Free to Solve Full Papers'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  100% Free with Google Sign-In • Guided by Subhasis Sir
                </span>
              </div>
            </div>

            {/* Right Quick Features Card */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                Inside the Student Portal PYQ Engine
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Eye className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Exam-First Mode:</strong> Answers stay hidden until you tap <em>Show Solution</em>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Board-Ready Answers:</strong> Copyable Java code, Variable Description Tables (VDT) &amp; SVG K-Maps.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Printer className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    <strong>Print / Save PDF:</strong> Clean CISCE paper masthead ready for offline mock practice.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Board Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
            {[
              { slug: 'all', label: 'All Board Papers (8)' },
              { slug: 'icse-class-10', label: 'ICSE Class 10 — Computer Applications (2023–2026)' },
              { slug: 'isc-class-12', label: 'ISC Class 12 — Computer Science (2023–2026)' },
            ].map((tab) => {
              const active = selectedTrack === tab.slug && !focusedPaper;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => handleSelectTrack(tab.slug)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors ${
                    active
                      ? 'bg-white text-blue-950 shadow-sm'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10 flex-1">
        {/* Focused Single Paper Detail View (when /pyqs/<board>/<year>/ is active) */}
        {focusedPaper && (
          <section className="bg-white rounded-2xl border-2 border-blue-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 via-white to-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-700 text-white text-xs font-extrabold">
                    {focusedPaper.board} {focusedPaper.classLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-sky-300 text-xs font-mono font-bold">
                    {focusedPaper.paperCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-600">
                    <Award className="h-3.5 w-3.5 text-blue-700" /> {focusedPaper.maxMarks} Marks
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-600">
                    <Clock className="h-3.5 w-3.5 text-blue-700" /> {focusedPaper.timeAllowed}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  {focusedPaper.examTitle} — Paper Preview &amp; Key Questions
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleOpenInPortal(focusedPaper)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
              >
                <Lock className="h-4 w-4 text-sky-200" />
                Unlock Full Question Paper &amp; Solutions
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* What's Covered */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
                  Complete Paper Coverage ({focusedPaper.questionCountLabel})
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {focusedPaper.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sample Verified Questions Preview */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
                  Sample Questions From This Official Paper
                </h3>
                <div className="space-y-3">
                  {focusedPaper.sampleQuestions.map((sq, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-gray-200 p-4 bg-white space-y-2"
                    >
                      <span className="inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                        {sq.tag}
                      </span>
                      <p className="text-sm sm:text-[15px] font-semibold text-gray-900 leading-relaxed">
                        {sq.prompt}
                      </p>
                      {sq.options && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                          {sq.options.map((opt, oi) => (
                            <div
                              key={oi}
                              className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700"
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Gated Full Paper Banner */}
              <div className="rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                    Full Board Paper + Hidden Solutions Inside Student Portal
                  </p>
                  <h3 className="text-lg sm:text-xl font-extrabold">
                    View all questions, step-by-step explanations, Java code, VDTs &amp; SVG K-Maps
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Sign in free with Google to practice {focusedPaper.board} {focusedPaper.year} ({focusedPaper.paperCode}) in authentic exam format—plus get topic-wise MCQs and Logic Gate Lab.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenInPortal(focusedPaper)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold shadow-md shrink-0"
                >
                  <span>Sign In with Google (Free)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Complete 2023–2026 Archive Cards Grid */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                {focusedPaper
                  ? `More ${activeTrackObj?.board} ${activeTrackObj?.classLabel} Board Papers`
                  : activeTrackObj
                  ? `${activeTrackObj.board} ${activeTrackObj.classLabel} Papers (2023–2026)`
                  : 'All Official Board Question Papers (2023–2026)'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                Select any year to preview questions or sign in directly to open the interactive board paper sheet.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visiblePapers.map((paper) => {
              const isFocused = focusedPaper?.id === paper.id;
              return (
                <article
                  key={paper.id}
                  className={`rounded-2xl border bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4 transition-all ${
                    isFocused
                      ? 'border-blue-500 ring-2 ring-blue-100'
                      : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                            paper.board === 'ICSE'
                              ? 'bg-blue-50 text-blue-800 border border-blue-200'
                              : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                          }`}
                        >
                          {paper.board} {paper.classLabel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 text-xs font-mono font-bold">
                          {paper.paperCode}
                        </span>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        {paper.year} • Verified
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-950">
                        {paper.examTitle} — {paper.subject}
                      </h3>
                      <p className="text-xs text-gray-500 font-semibold mt-1">
                        {paper.maxMarks} Marks • {paper.timeAllowed} • {paper.questionCountLabel}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-xs text-gray-700">
                      {paper.highlights.slice(0, 2).map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <FileText className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenInPortal(paper)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold transition-colors"
                    >
                      <Lock className="h-3.5 w-3.5 text-sky-200" />
                      Open Full Paper &amp; Solutions
                    </button>
                    {!isFocused && (
                      <button
                        type="button"
                        onClick={() => handleFocusPaper(paper)}
                        className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 text-xs font-bold transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5 text-blue-700" />
                        Preview
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cross-Links to Study Hub & Logic Lab + Classes 8/9/11 Sample Papers */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold text-gray-900">
              Classes 8, 9 &amp; 11 Sample Papers
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Full-syllabus CISCE pattern sample papers for ICSE Classes 8 &amp; 9 and ISC Class 11 are also unlocked inside the Student Portal.
            </p>
            <button
              type="button"
              onClick={() => handleOpenInPortal(null)}
              className="text-xs font-extrabold text-indigo-700 hover:underline inline-flex items-center gap-1"
            >
              Sign In to Access <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-2.5">
            <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold text-gray-900">
              Free ICSE &amp; ISC Study Hub Notes
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Revise chapter-wise Java, Boolean Algebra, K-Maps, Recursion, and Data Structures before solving board papers.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenNotes
                  ? onOpenNotes()
                  : (window.location.href = '/notes/')
              }
              className="text-xs font-extrabold text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              Browse Study Notes <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-2.5">
            <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold text-gray-900">
              Interactive Logic Gate Lab
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Test ISC Section A Boolean expressions, auto-generate circuits, minimize K-Maps, and export A4 lab PDFs.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenLogicLab
                  ? onOpenLogicLab()
                  : (window.location.href = '/logic-lab/')
              }
              className="text-xs font-extrabold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              Explore Logic Lab <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* SEO FAQ Section */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg sm:text-xl font-black text-slate-950">
              Frequently Asked Questions — Board PYQ Papers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PYQ_FAQS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-extrabold text-slate-900">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-6 px-4 text-center text-xs">
        <p className="font-semibold text-slate-300">
          Pi &amp; Pixels — Academy of Computer Science • Guided by Subhasis Das (Subhasis Sir)
        </p>
        <p className="mt-1">
          ICSE &amp; ISC Board Previous Year Question Papers (2023–2026) • Shyamnagar, West Bengal
        </p>
      </footer>
    </div>
  );
};

export default PyqShowcasePage;
