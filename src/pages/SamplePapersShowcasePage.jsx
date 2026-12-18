import React, { useState, useEffect, useMemo } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import MathText from '../components/MathText';
import DiagramBlock from '../components/DiagramBlock';
import KMapBlock from '../components/KMapBlock';
import PiLogoMark from '../components/PiLogoMark';
import { STATIC_PYQ_PAPERS } from '../data/pyqPapersData';
import {
  SAMPLE_PAPER_CLASSES,
  CLASS_PAPER_DEFAULTS,
  mergeStaticAndCloudPyqPapers,
  countPaperQuestions,
} from '../utils/pyqPaperSync';
import {
  shareBrandedQuestionPaperPdf,
  openBrandedQuestionPaperPdf,
} from '../utils/samplePaperPdfExporter';
import {
  ArrowLeft,
  FileCheck2,
  Share2,
  Printer,
  Lock,
  Clock,
  Award,
  BookOpen,
  FileText,
  Sparkles,
  ChevronRight,
  LayoutDashboard,
  RefreshCw,
} from 'lucide-react';

const SITE_URL = 'https://piandpixels.in';

const CLASS_META_ORDER = ['class-10', 'class-12', 'class-9', 'class-11', 'class-8'];

const parseRouteState = () => {
  if (typeof window === 'undefined') return { classId: 'all', paperId: null };
  const rawPath = window.location.pathname || '';
  const rawHash = window.location.hash || '';

  let tail = '';
  if (rawPath.toLowerCase().startsWith('/sample-papers')) {
    tail = rawPath.slice('/sample-papers'.length);
  } else if (rawHash.toLowerCase().startsWith('#/sample-papers')) {
    tail = rawHash.slice('#/sample-papers'.length);
  }

  const parts = tail.split('/').filter(Boolean);
  const first = parts[0] || '';
  const second = parts[1] || null;

  if (SAMPLE_PAPER_CLASSES.includes(first)) {
    return { classId: first, paperId: second };
  }
  return { classId: 'all', paperId: null };
};

const upsertMetaTag = (selector, attrName, attrVal, content) => {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonical = (url) => {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
};

const SamplePapersShowcasePage = ({
  onBackHome,
  onLaunchPortalSamples,
  onOpenNotes,
  onOpenPyqs,
}) => {
  const initialRoute = useMemo(() => parseRouteState(), []);
  const [selectedClassId, setSelectedClassId] = useState(initialRoute.classId);
  const [selectedPaperId, setSelectedPaperId] = useState(initialRoute.paperId);

  const [cloudSamples, setCloudSamples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [sharingPdfId, setSharingPdfId] = useState(null);

  // Sync browser Back / Forward buttons cleanly
  useEffect(() => {
    const syncFromUrl = () => {
      const next = parseRouteState();
      setSelectedClassId(next.classId);
      setSelectedPaperId(next.paperId);
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Fetch all published sample papers directly from Firestore
  useEffect(() => {
    let cancelled = false;
    const fetchSamples = async () => {
      if (!db) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setLoadError('');
      try {
        const q = query(
          collection(db, 'pyq_papers'),
          where('paperKind', '==', 'sample'),
          where('published', '==', true)
        );
        const snap = await getDocs(q);
        if (!cancelled) {
          setCloudSamples(
            snap.docs.map((d) => ({
              _docId: d.id,
              ...d.data(),
            }))
          );
        }
      } catch (err) {
        console.error('Public sample papers fetch error:', err);
        if (!cancelled) {
          setLoadError(
            'Live sample papers could not be loaded right now. Sign in to the Student Portal to access all papers and solutions.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchSamples();
    return () => {
      cancelled = true;
    };
  }, []);

  // Merge static + cloud sample papers grouped by class
  const papersByClass = useMemo(() => {
    const map = {};
    CLASS_META_ORDER.forEach((cid) => {
      map[cid] = mergeStaticAndCloudPyqPapers(STATIC_PYQ_PAPERS, cloudSamples, cid, {
        paperKind: 'sample',
      });
    });
    return map;
  }, [cloudSamples]);

  const allSamplePapers = useMemo(
    () => CLASS_META_ORDER.flatMap((cid) => papersByClass[cid] || []),
    [papersByClass]
  );

  const visiblePapers = useMemo(() => {
    if (selectedClassId === 'all') return allSamplePapers;
    return papersByClass[selectedClassId] || [];
  }, [selectedClassId, allSamplePapers, papersByClass]);

  const activePaper = useMemo(() => {
    if (!selectedPaperId) return null;
    return (
      allSamplePapers.find((p) => p.id === selectedPaperId) ||
      visiblePapers.find((p) => p.id === selectedPaperId) ||
      null
    );
  }, [selectedPaperId, allSamplePapers, visiblePapers]);

  // Update clean URL + SEO tags dynamically as visitors browse classes & papers
  useEffect(() => {
    let title =
      'Free ICSE & ISC Computer Science Sample Papers (Classes 8–12) | Pi & Pixels';
    let desc =
      'Download free ICSE Class 8, 9, 10 Computer Applications and ISC Class 11, 12 Computer Science Sample Question Papers in authentic CISCE exam format by Subhasis Sir (Pi & Pixels).';
    let canonical = `${SITE_URL}/sample-papers/`;

    if (activePaper) {
      const cfg = CLASS_PAPER_DEFAULTS[activePaper.classId] || CLASS_PAPER_DEFAULTS['class-10'];
      title = `${activePaper.examTitle} (${cfg.board} ${cfg.label}) — Free PDF | Pi & Pixels`;
      desc = `Free ${cfg.board} ${cfg.label} ${activePaper.subject} Sample Question Paper (${activePaper.maxMarks} Marks, ${activePaper.timeAllowed}) by Subhasis Sir at Pi & Pixels. Share or download PDF and sign in free for complete step-by-step model solutions.`;
      canonical = `${SITE_URL}/sample-papers/${activePaper.classId}/${activePaper.id}/`;
    } else if (selectedClassId !== 'all') {
      const cfg = CLASS_PAPER_DEFAULTS[selectedClassId];
      if (cfg) {
        title = `${cfg.board} ${cfg.label} ${cfg.subject} Sample Papers (Free PDF) | Pi & Pixels`;
        desc = `Practice authentic ${cfg.maxMarks}-mark ${cfg.board} ${cfg.label} ${cfg.subject} Sample Question Papers by Subhasis Sir (Pi & Pixels). Free shareable question paper PDFs with step-by-step solutions inside the Student Portal.`;
        canonical = `${SITE_URL}/sample-papers/${selectedClassId}/`;
      }
    }

    document.title = title;
    upsertMetaTag('meta[name="description"]', 'name', 'description', desc);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', desc);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertCanonical(canonical);
  }, [selectedClassId, activePaper]);

  const navigateTo = (nextClassId, nextPaperId = null) => {
    setSelectedClassId(nextClassId);
    setSelectedPaperId(nextPaperId);

    let nextPath = '/sample-papers/';
    if (nextClassId !== 'all') {
      nextPath = nextPaperId
        ? `/sample-papers/${nextClassId}/${nextPaperId}/`
        : `/sample-papers/${nextClassId}/`;
    }
    window.history.pushState({}, '', nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generates a real .pdf File (Questions ONLY) and opens native OS Share Sheet / Share Options Modal
  const handleSharePdf = async (paper) => {
    if (!paper || sharingPdfId) return;
    const cfg = CLASS_PAPER_DEFAULTS[paper.classId] || CLASS_PAPER_DEFAULTS['class-10'];
    setSharingPdfId(paper.id);
    try {
      await shareBrandedQuestionPaperPdf(paper, {
        classLabel: `${cfg.label} ${cfg.board}`,
      });
    } finally {
      setSharingPdfId(null);
    }
  };

  // Explicit Print View (only triggered when user clicks Print)
  const handlePrintPdf = (paper) => {
    if (!paper) return;
    const cfg = CLASS_PAPER_DEFAULTS[paper.classId] || CLASS_PAPER_DEFAULTS['class-10'];
    openBrandedQuestionPaperPdf(paper, {
      classLabel: `${cfg.label} ${cfg.board}`,
    });
  };

  const handleScrollToSection = (secId) => {
    const el = document.getElementById(`sp-sec-${secId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold transition-colors shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <div className="bg-blue-700 p-1.5 rounded-lg shrink-0">
                <PiLogoMark className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-extrabold text-blue-950 leading-none truncate">
                  Pi &amp; Pixels — Sample Papers
                </p>
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mt-0.5 truncate">
                  100% Free CISCE Exam Pattern
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenNotes && (
              <button
                type="button"
                onClick={onOpenNotes}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" /> Study Notes
              </button>
            )}
            {onOpenPyqs && (
              <button
                type="button"
                onClick={onOpenPyqs}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors"
              >
                <FileText className="h-3.5 w-3.5" /> Board PYQs
              </button>
            )}
            <button
              type="button"
              onClick={onLaunchPortalSamples}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs transition-colors"
            >
              <Lock className="h-3.5 w-3.5 text-sky-300" />
              <span>Sign In for Solutions</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-blue-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" /> 100% Free Sample Question Papers
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-200 text-[11px] font-bold">
              ICSE (Classes 8–10) &amp; ISC (Classes 11–12)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {activePaper
                  ? `${activePaper.examTitle} — ${activePaper.subject}`
                  : selectedClassId !== 'all' && CLASS_PAPER_DEFAULTS[selectedClassId]
                  ? `${CLASS_PAPER_DEFAULTS[selectedClassId].board} ${CLASS_PAPER_DEFAULTS[selectedClassId].label} Computer Sample Papers`
                  : 'ICSE & ISC Computer Science Sample Question Papers'}
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 max-w-3xl leading-relaxed">
                Curated by <strong>Subhasis Sir (Subhasis Das)</strong> in exact CISCE board exam sheet format (100 Marks for ICSE, 70 Marks for ISC). Read online or share branded PDFs for free — sign in to the free <strong>Pi &amp; Pixels Student Portal</strong> anytime to unlock full step-by-step model solutions, Java programs &amp; VDTs.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
              <button
                type="button"
                onClick={onLaunchPortalSamples}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold shadow-lg transition-all"
              >
                <LayoutDashboard className="h-4 w-4 text-sky-200" />
                Unlock Free Solutions in Portal
              </button>
            </div>
          </div>

          {/* Class Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigateTo('all', null)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                selectedClassId === 'all' && !activePaper
                  ? 'bg-white text-blue-950 border-white shadow-sm'
                  : 'bg-white/10 text-blue-100 border-white/15 hover:bg-white/20'
              }`}
            >
              All Classes ({allSamplePapers.length})
            </button>
            {CLASS_META_ORDER.map((cid) => {
              const cfg = CLASS_PAPER_DEFAULTS[cid];
              const count = (papersByClass[cid] || []).length;
              const isActive = selectedClassId === cid;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => navigateTo(cid, null)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                    isActive
                      ? 'bg-white text-blue-950 border-white shadow-sm'
                      : 'bg-white/10 text-blue-100 border-white/15 hover:bg-white/20'
                  }`}
                >
                  <span>
                    {cfg.label} ({cfg.board})
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                      isActive
                        ? 'bg-blue-100 text-blue-900'
                        : 'bg-white/15 text-sky-200'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-3 shadow-xs">
            <RefreshCw className="h-7 w-7 text-blue-700 animate-spin mx-auto" />
            <p className="text-sm font-bold text-gray-600">
              Loading free Sample Question Papers...
            </p>
          </div>
        ) : loadError && allSamplePapers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-amber-200 p-8 text-center space-y-3 shadow-xs">
            <p className="text-sm font-bold text-amber-900">{loadError}</p>
            <button
              type="button"
              onClick={onLaunchPortalSamples}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold"
            >
              Open Student Portal <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : activePaper ? (
          /* ================================================================= */
          /* FULL PUBLIC QUESTION PAPER VIEWER (SOLUTIONS LOCKED BEHIND LOGIN) */
          /* ================================================================= */
          <div className="space-y-5">
            {/* Breadcrumb & Action Bar */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo(activePaper.classId, null)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-blue-700 hover:text-blue-900"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to {CLASS_PAPER_DEFAULTS[activePaper.classId]?.label || 'All'} Sample Papers
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={sharingPdfId === activePaper.id}
                    onClick={() => handleSharePdf(activePaper)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-65 text-white text-xs font-extrabold shadow-xs transition-colors"
                  >
                    {sharingPdfId === activePaper.id ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        Preparing PDF...
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        Share PDF (No Solution)
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePrintPdf(activePaper)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-extrabold transition-colors"
                  >
                    <Printer className="h-3.5 w-3.5 text-slate-700" />
                    Print
                  </button>

                  <button
                    type="button"
                    onClick={onLaunchPortalSamples}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Sign In Free for Solutions
                  </button>
                </div>
              </div>

              {/* Section Quick Jump */}
              {activePaper.sections?.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-gray-100">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mr-1">
                    Jump to:
                  </span>
                  {activePaper.sections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleScrollToSection(sec.id)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-gray-700 font-bold text-[11px] transition-colors"
                    >
                      {sec.title} {sec.marksLabel}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Authentic CISCE Exam Sheet */}
            <article className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden">
              <header className="px-6 sm:px-10 py-7 sm:py-8 border-b-2 border-slate-900 bg-slate-50/70 space-y-5">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600 uppercase tracking-wider gap-2">
                  <span>{activePaper.paperCode}</span>
                  <span className="text-right">{activePaper.examTitle}</span>
                </div>

                <div className="text-center space-y-1.5">
                  <h2 className="text-xl sm:text-3xl font-black tracking-wide text-slate-950 uppercase font-serif">
                    {activePaper.subject}
                  </h2>
                  <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 pt-2 text-xs sm:text-sm font-bold text-slate-800">
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-4 w-4 text-blue-700" />
                      Maximum Marks: {activePaper.maxMarks}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-blue-700" />
                      Time allowed: {activePaper.timeAllowed}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-300 bg-white p-4 sm:p-5 space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed font-serif">
                  {(activePaper.instructions || []).map((line, i) => (
                    <p key={i} className={i === 1 ? 'italic font-semibold text-slate-900' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </header>

              {/* Paper Sections (Questions Only — Solutions Gated Behind Free Portal Login) */}
              <div className="px-5 sm:px-10 py-7 sm:py-9 space-y-10">
                {(activePaper.sections || []).map((sec) => (
                  <section key={sec.id} id={`sp-sec-${sec.id}`} className="space-y-6 scroll-mt-24">
                    <div className="text-center border-y-2 border-slate-900 py-3 space-y-1 bg-slate-50/70">
                      {sec.partLabel && (
                        <p className="text-xs font-extrabold tracking-widest text-blue-900 uppercase">
                          {sec.partLabel}
                        </p>
                      )}
                      <h3 className="text-base sm:text-lg font-black tracking-wide text-slate-950 uppercase font-serif">
                        {sec.title}{' '}
                        {sec.marksLabel && (
                          <span className="font-bold text-slate-700">{sec.marksLabel}</span>
                        )}
                      </h3>
                      {sec.subtitle && (
                        <p className="text-xs sm:text-sm italic font-medium text-slate-700">
                          {sec.subtitle}
                        </p>
                      )}
                    </div>

                    {sec.note && (
                      <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-4 py-3 text-xs sm:text-[13px] text-amber-950 italic leading-relaxed">
                        {sec.note}
                      </div>
                    )}

                    <div className="space-y-8">
                      {(sec.questions || []).map((q) => {
                        const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;

                        return (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4 shadow-2xs"
                          >
                            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                              <div>
                                <h4 className="text-base sm:text-lg font-black text-slate-950 font-serif">
                                  {q.heading}
                                </h4>
                                {q.instruction && (
                                  <p className="text-xs sm:text-sm text-slate-600 mt-1 italic">
                                    {q.instruction}
                                  </p>
                                )}
                              </div>
                              {q.marks !== null && q.marks !== undefined && (
                                <span className="shrink-0 font-mono text-xs sm:text-sm font-black text-slate-900 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">
                                  [{q.marks}]
                                </span>
                              )}
                            </div>

                            {q.prompt && (
                              <div className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                                <MathText text={q.prompt} />
                              </div>
                            )}

                            {q.code && (
                              <pre className="p-3.5 rounded-xl bg-slate-950 text-blue-100 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed">
                                <code>{q.code}</code>
                              </pre>
                            )}

                            {q.table && (
                              <div className="overflow-x-auto rounded-xl border border-slate-200 max-w-xl">
                                <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
                                  <thead className="bg-slate-100 text-slate-900">
                                    <tr>
                                      {(q.table.headers || []).map((h, hi) => (
                                        <th key={hi} className="px-4 py-2 text-left font-extrabold">
                                          <MathText text={h} />
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 bg-white">
                                    {(q.table.rows || []).map((row, ri) => (
                                      <tr key={ri}>
                                        {row.map((cell, ci) => (
                                          <td key={ci} className="px-4 py-2 text-slate-800">
                                            <MathText text={cell} />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}

                            {q.diagram && (
                              <div data-paper-diagram={`${activePaper.id}:${q.id}`}>
                                <DiagramBlock diagram={q.diagram} />
                              </div>
                            )}
                            {q.kmap && <KMapBlock kmap={q.kmap} />}

                            {hasSub && (
                              <div className="divide-y divide-slate-100">
                                {q.subQuestions.map((sq) => (
                                  <div key={sq.id} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                                    <div className="flex items-start justify-between gap-3">
                                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                                        <span className="font-serif font-bold text-slate-900 text-sm sm:text-[15px] shrink-0 mt-0.5">
                                          {sq.label}
                                        </span>
                                        <div className="text-sm sm:text-[15px] text-slate-800 leading-relaxed min-w-0 flex-1">
                                          <MathText text={sq.prompt} />
                                        </div>
                                      </div>
                                      {sq.marks !== null && sq.marks !== undefined && (
                                        <span className="shrink-0 font-mono text-xs font-bold text-slate-700">
                                          [{sq.marks}]
                                        </span>
                                      )}
                                    </div>

                                    {sq.code && (
                                      <pre className="ml-6 sm:ml-8 p-3 rounded-xl bg-slate-950 text-blue-100 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed">
                                        <code>{sq.code}</code>
                                      </pre>
                                    )}

                                    {sq.table && (
                                      <div className="ml-6 sm:ml-8 overflow-x-auto rounded-lg border border-slate-200 max-w-lg">
                                        <table className="min-w-full divide-y divide-slate-200 text-xs">
                                          <thead className="bg-slate-100 text-slate-900">
                                            <tr>
                                              {(sq.table.headers || []).map((h, hi) => (
                                                <th key={hi} className="px-3 py-1.5 text-left font-bold">
                                                  <MathText text={h} />
                                                </th>
                                              ))}
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-slate-100">
                                            {(sq.table.rows || []).map((row, ri) => (
                                              <tr key={ri}>
                                                {row.map((cell, ci) => (
                                                  <td key={ci} className="px-3 py-1.5 text-slate-800">
                                                    <MathText text={cell} />
                                                  </td>
                                                ))}
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}

                                    {sq.diagram && (
                                      <div
                                        className="ml-6 sm:ml-8"
                                        data-paper-diagram={`${activePaper.id}:${sq.id}`}
                                      >
                                        <DiagramBlock diagram={sq.diagram} />
                                      </div>
                                    )}
                                    {sq.kmap && (
                                      <div className="ml-6 sm:ml-8">
                                        <KMapBlock kmap={sq.kmap} />
                                      </div>
                                    )}

                                    {Array.isArray(sq.options) && sq.options.length > 0 && (
                                      <div className="ml-6 sm:ml-8 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                        {sq.options.map((opt, oi) => (
                                          <div
                                            key={oi}
                                            className="px-3 py-2 rounded-lg border bg-slate-50/70 border-slate-200 text-slate-800 text-xs sm:text-sm flex items-start gap-2"
                                          >
                                            <span className="font-mono font-bold text-slate-500 shrink-0">
                                              ({String.fromCharCode(97 + oi)})
                                            </span>
                                            <span className="whitespace-pre-line">
                                              <MathText text={opt} />
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {sq.solution && (
                                      <div className="ml-6 sm:ml-8 pt-1">
                                        <button
                                          type="button"
                                          onClick={onLaunchPortalSamples}
                                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 transition-colors"
                                        >
                                          <Lock className="h-3.5 w-3.5 text-blue-600" />
                                          Sign In Free to View Solution
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            {!hasSub && q.solution && (
                              <div className="pt-2">
                                <button
                                  type="button"
                                  onClick={onLaunchPortalSamples}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                                >
                                  <Lock className="h-4 w-4 text-sky-200" />
                                  Sign In Free to Unlock Java Solution &amp; VDT
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}

                {/* Bottom Conversion Banner */}
                <div className="rounded-2xl border-2 border-blue-600 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-700 text-white text-[10px] font-extrabold uppercase tracking-wider">
                      100% Free Student Access
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-blue-950">
                      Unlock All Step-by-Step Model Solutions, Java Programs &amp; VDTs
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 max-w-2xl">
                      Sign in free with Google on the Pi &amp; Pixels Student Portal (or our Android App) to reveal every solution in this paper, track chapter-wise MCQs, and access verified Board PYQs.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onLaunchPortalSamples}
                    className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold shadow-md transition-colors"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Sign In Free &amp; View Solutions
                  </button>
                </div>
              </div>
            </article>
          </div>
        ) : (
          /* ================================================================= */
          /* DIRECTORY / SHOWCASE GRID OF ALL SAMPLE PAPERS                    */
          /* ================================================================= */
          <div className="space-y-6">
            {visiblePapers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center space-y-3 shadow-xs">
                <FileCheck2 className="h-10 w-10 text-gray-300 mx-auto" />
                <h2 className="text-lg font-extrabold text-gray-900">
                  {selectedClassId !== 'all' && CLASS_PAPER_DEFAULTS[selectedClassId]
                    ? `${CLASS_PAPER_DEFAULTS[selectedClassId].label} (${CLASS_PAPER_DEFAULTS[selectedClassId].board}) Sample Papers — Uploading Soon`
                    : 'Sample Papers — Uploading Soon'}
                </h2>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Full-length CISCE pattern sample papers curated by Subhasis Sir are added regularly. Browse another class above or open the Study Hub in the meantime.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visiblePapers.map((paper) => {
                  const cfg =
                    CLASS_PAPER_DEFAULTS[paper.classId] || CLASS_PAPER_DEFAULTS['class-10'];
                  const counts = countPaperQuestions(paper);
                  const isSharingThis = sharingPdfId === paper.id;

                  return (
                    <div
                      key={paper.id}
                      className="bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-extrabold">
                            {cfg.label} ({cfg.board})
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold uppercase">
                            Free PDF
                          </span>
                        </div>

                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-gray-900 leading-snug">
                            {paper.examTitle || paper.shortLabel}
                          </h2>
                          <p className="text-xs font-bold text-gray-500 mt-0.5">
                            {paper.subject} • {paper.paperCode}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-600 pt-1">
                          <span className="inline-flex items-center gap-1">
                            <Award className="h-3.5 w-3.5 text-blue-600" />
                            {paper.maxMarks} Marks
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-blue-600" />
                            {paper.timeAllowed}
                          </span>
                          <span>• {counts.questions} Qs</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-100 space-y-2">
                        <button
                          type="button"
                          onClick={() => navigateTo(paper.classId, paper.id)}
                          className="w-full py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                          Open Question Paper <ChevronRight className="h-4 w-4" />
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            disabled={Boolean(sharingPdfId)}
                            onClick={() => handleSharePdf(paper)}
                            className="py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 disabled:opacity-60 text-indigo-900 border border-indigo-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                          >
                            {isSharingThis ? (
                              <>
                                <RefreshCw className="h-3.5 w-3.5 animate-spin text-indigo-700" />
                                Preparing...
                              </>
                            ) : (
                              <>
                                <Share2 className="h-3.5 w-3.5 text-indigo-700" />
                                Share PDF
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={onLaunchPortalSamples}
                            className="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Lock className="h-3.5 w-3.5" /> Solutions
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* SEO Info & Portal Funnel Footer Box */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-blue-950">
                  How to Practice with Pi &amp; Pixels Sample Question Papers
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Share or download any print-friendly PDF (without solutions), set a timer for 2 hours (ICSE) or 3 hours (ISC), write out Java programs with Variable Description Tables on paper, and then log in free to the <strong>Pi &amp; Pixels Student Portal</strong> to check every answer against Subhasis Sir&apos;s step-by-step model solutions.
                </p>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <button
                  type="button"
                  onClick={onLaunchPortalSamples}
                  className="w-full md:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <LayoutDashboard className="h-4 w-4 text-sky-300" />
                  Open Free Student Portal
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default SamplePapersShowcasePage;