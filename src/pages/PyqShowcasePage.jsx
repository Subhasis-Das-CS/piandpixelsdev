import React, { useState, useEffect, useMemo } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import MathText from '../components/MathText';
import DiagramBlock from '../components/DiagramBlock';
import KMapBlock from '../components/KMapBlock';
import PiLogoMark from '../components/PiLogoMark';
import {
  PYQ_TRACKS,
  PYQ_PAPER_CATALOG,
  PYQ_FAQS,
} from '../data/pyqSeoCatalog';
import { STATIC_PYQ_PAPERS } from '../data/pyqPapersData';
import {
  mergeStaticAndCloudPyqPapers,
  countPaperQuestions,
} from '../utils/pyqPaperSync';
import {
  shareBrandedQuestionPaperPdf,
  openBrandedQuestionPaperPdf,
  buildSamplePaperShareText,
} from '../utils/samplePaperPdfExporter';
import {
  FileText,
  FileCheck2,
  Share2,
  Check,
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
  RefreshCw,
} from 'lucide-react';

const SITE_URL = 'https://piandpixels.in';

const parsePyqRouteFromPath = () => {
  if (typeof window === 'undefined') return { trackSlug: 'all', year: null };

  const rawPath = window.location.pathname || '';
  const rawHash = window.location.hash || '';
  let tail = '';

  if (rawPath.toLowerCase().startsWith('/pyqs')) {
    tail = rawPath.slice('/pyqs'.length);
  } else if (rawHash.toLowerCase().startsWith('#/pyqs')) {
    tail = rawHash.slice('#/pyqs'.length);
  }

  const parts = tail.toLowerCase().split('/').filter(Boolean);
  const matchedTrack = PYQ_TRACKS.find((t) => t.slug === parts[0]);
  if (!matchedTrack) return { trackSlug: 'all', year: null };

  const yr = Number(parts[1]);
  const matchedPaper = PYQ_PAPER_CATALOG.find(
    (p) => p.trackSlug === matchedTrack.slug && p.year === yr
  );
  return {
    trackSlug: matchedTrack.slug,
    year: matchedPaper ? matchedPaper.year : null,
  };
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

const PyqShowcasePage = ({
  onBackHome,
  onLaunchPortalPyqs,
  onOpenNotes,
  onOpenLogicLab,
  onOpenSamplePapers,
}) => {
  const initialRoute = useMemo(() => parsePyqRouteFromPath(), []);
  const [selectedTrack, setSelectedTrack] = useState(initialRoute.trackSlug); // 'all' | 'icse-class-10' | 'isc-class-12'
  const [selectedYear, setSelectedYear] = useState(initialRoute.year); // null | 2023..2026

  const [cloudPapers, setCloudPapers] = useState([]);
  const [loadingCloud, setLoadingCloud] = useState(true);
  const [shareCopiedId, setShareCopiedId] = useState(null);
  const [sharingPdfId, setSharingPdfId] = useState(null);

  // Sync browser Back/Forward navigation cleanly
  useEffect(() => {
    const syncFromUrl = () => {
      const next = parsePyqRouteFromPath();
      setSelectedTrack(next.trackSlug);
      setSelectedYear(next.year);
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Fetch all published Board PYQ papers from Firestore
  useEffect(() => {
    let cancelled = false;
    const fetchPublishedPyqs = async () => {
      if (!db) {
        setLoadingCloud(false);
        return;
      }
      setLoadingCloud(true);
      try {
        const q = query(
          collection(db, 'pyq_papers'),
          where('published', '==', true)
        );
        const snap = await getDocs(q);
        if (!cancelled) {
          setCloudPapers(
            snap.docs.map((d) => ({
              _docId: d.id,
              ...d.data(),
            }))
          );
        }
      } catch (err) {
        console.error('Public Board PYQ fetch error:', err);
      } finally {
        if (!cancelled) setLoadingCloud(false);
      }
    };

    fetchPublishedPyqs();
    return () => {
      cancelled = true;
    };
  }, []);

  // Merge built-in STATIC_PYQ_PAPERS + cloud-uploaded Board PYQ papers
  const fullPaperMap = useMemo(() => {
    const map = new Map();
    ['class-10', 'class-12'].forEach((cid) => {
      const merged = mergeStaticAndCloudPyqPapers(
        STATIC_PYQ_PAPERS,
        cloudPapers,
        cid,
        { paperKind: 'pyq' }
      );
      merged.forEach((p) => {
        map.set(`${p.classId}-${Number(p.year)}`, p);
      });
    });
    return map;
  }, [cloudPapers]);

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

  // Resolved full CISCE paper JSON (with all sections & questions) for the focused year
  const activeFullPaper = useMemo(() => {
    if (!focusedPaper) return null;
    return fullPaperMap.get(`${focusedPaper.classId}-${Number(focusedPaper.year)}`) || null;
  }, [focusedPaper, fullPaperMap]);

  const visiblePapers = useMemo(() => {
    if (selectedTrack === 'all') return PYQ_PAPER_CATALOG;
    return PYQ_PAPER_CATALOG.filter((p) => p.trackSlug === selectedTrack);
  }, [selectedTrack]);

  // Keep clean URL + SEO tags synced as visitors browse board/year filters
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let targetPath = '/pyqs/';
    let nextTitle =
      'ICSE & ISC Board PYQ Papers (2023–2026) with Solutions | Pi & Pixels';
    let nextDesc =
      'Read official ICSE Class 10 Computer Applications and ISC Class 12 Computer Science Board Question Papers (2023–2026) online or share printable PDFs free. Sign in free on Pi & Pixels Student Portal for step-by-step solutions.';

    if (focusedPaper) {
      targetPath = `/pyqs/${focusedPaper.trackSlug}/${focusedPaper.year}/`;
      nextTitle = focusedPaper.seoTitle;
      nextDesc = focusedPaper.seoDescription;
    } else if (activeTrackObj) {
      targetPath = `/pyqs/${activeTrackObj.slug}/`;
      nextTitle = activeTrackObj.seoTitle;
      nextDesc = activeTrackObj.seoDescription;
    }

    const canonical = `${SITE_URL}${targetPath}`;
    document.title = nextTitle;
    upsertMetaTag('meta[name="description"]', 'name', 'description', nextDesc);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', nextTitle);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', nextDesc);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertCanonical(canonical);
  }, [focusedPaper, activeTrackObj]);

  const navigatePyq = (nextTrack, nextYear = null) => {
    setSelectedTrack(nextTrack);
    setSelectedYear(nextYear);
    let nextPath = '/pyqs/';
    if (nextTrack !== 'all') {
      nextPath = nextYear ? `/pyqs/${nextTrack}/${nextYear}/` : `/pyqs/${nextTrack}/`;
    }
    window.history.pushState({}, '', nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  // Generates a real .pdf File (Questions ONLY) and opens native OS Share Sheet / Share Options Modal
  const handleSharePdf = async (fullPaper, catalogPaper) => {
    if (!fullPaper || !catalogPaper || sharingPdfId) return;
    setSharingPdfId(catalogPaper.id);
    try {
      await shareBrandedQuestionPaperPdf(
        { ...fullPaper, paperKind: 'pyq', year: catalogPaper.year || fullPaper.year },
        {
          classLabel: `${catalogPaper.classLabel || ''} ${
            catalogPaper.board || fullPaper.board || ''
          }`.trim(),
        }
      );
    } finally {
      setSharingPdfId(null);
    }
  };

  // Explicit Print View (only triggered when user clicks Print)
  const handlePrintPdf = (fullPaper, catalogPaper) => {
    if (!fullPaper) return;
    openBrandedQuestionPaperPdf(
      { ...fullPaper, paperKind: 'pyq', year: catalogPaper?.year || fullPaper.year },
      {
        classLabel: `${catalogPaper?.classLabel || ''} ${
          catalogPaper?.board || fullPaper.board || ''
        }`.trim(),
      }
    );
  };

  const handleSharePaper = async (fullPaper, catalogPaper) => {
    if (!catalogPaper) return;
    const url = `${SITE_URL}/pyqs/${catalogPaper.trackSlug}/${catalogPaper.year}/`;
    const paperObj = {
      ...(fullPaper || catalogPaper),
      paperKind: 'pyq',
      classId: catalogPaper.classId,
      year: catalogPaper.year,
    };
    const text = buildSamplePaperShareText(
      paperObj,
      `${catalogPaper.classLabel} (${catalogPaper.board})`
    );

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${catalogPaper.examTitle} — ${catalogPaper.subject} | Pi & Pixels`,
          text,
          url,
        });
        return;
      }
    } catch {
      // fallback to clipboard
    }

    try {
      await navigator.clipboard.writeText(text);
      setShareCopiedId(catalogPaper.id);
      setTimeout(() => setShareCopiedId(null), 2200);
    } catch {
      alert(text);
    }
  };

  const handleScrollToSection = (secId) => {
    const el = document.getElementById(`public-pyq-sec-${secId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
              <span>Sign In for Solutions</span>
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
              onClick={() => navigatePyq('all', null)}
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
                  onClick={() => navigatePyq(activeTrackObj.slug, null)}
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
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-sky-400/30 text-sky-200 text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                  Verified Official CISCE Papers • 2023 to 2026
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-xs font-extrabold">
                  Full Question Papers Free Without Login
                </span>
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
                  : 'Read complete official CISCE board question papers online or share branded PDFs without signing in. Sign in free with Google anytime to reveal board-ready solutions, Java code, Variable Description Tables (VDT), and SVG Karnaugh Maps.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenInPortal(focusedPaper)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold shadow-lg shadow-blue-900/40 transition-all"
                >
                  <Lock className="h-4 w-4 text-sky-200" />
                  <span>
                    {focusedPaper
                      ? `Sign In Free for ${focusedPaper.board} ${focusedPaper.year} Solutions`
                      : 'Sign In Free to Unlock All Solutions'}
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
                How Board PYQ Practice Works
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Eye className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Open Question Papers:</strong> View every question &amp; diagram right here with zero login required.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Share2 className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    <strong>Share &amp; Save PDF:</strong> Send clean, low-ink question paper PDFs directly via WhatsApp, Gmail &amp; more.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Verified Solutions (Free Login):</strong> Sign in once to unlock Java code, VDTs &amp; SVG K-Maps.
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
                  onClick={() => navigatePyq(tab.slug, null)}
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
        {/* ================================================================= */}
        {/* FOCUSED SINGLE BOARD PAPER VIEW (FULL PAPER WITHOUT LOGIN)        */}
        {/* ================================================================= */}
        {focusedPaper && (
          <section className="space-y-5">
            {/* Top Controls & Quick Section Jump Bar */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigatePyq(focusedPaper.trackSlug, null)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-blue-700 hover:text-blue-900"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All {focusedPaper.board} {focusedPaper.classLabel} PYQ Years
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {activeFullPaper && (
                    <>
                      <button
                        type="button"
                        disabled={sharingPdfId === focusedPaper.id}
                        onClick={() => handleSharePdf(activeFullPaper, focusedPaper)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-65 text-white text-xs font-extrabold shadow-xs transition-colors"
                      >
                        {sharingPdfId === focusedPaper.id ? (
                          <>
                            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                            Preparing PDF...
                          </>
                        ) : (
                          <>
                            <Share2 className="h-3.5 w-3.5" />
                            Share PDF (No Solutions)
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePrintPdf(activeFullPaper, focusedPaper)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-extrabold transition-colors"
                      >
                        <Printer className="h-3.5 w-3.5 text-slate-700" />
                        Print
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => handleSharePaper(activeFullPaper, focusedPaper)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-extrabold transition-colors"
                  >
                    {shareCopiedId === focusedPaper.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied Link
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" /> Share Link
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenInPortal(focusedPaper)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Sign In Free for Solutions
                  </button>
                </div>
              </div>

              {activeFullPaper?.sections?.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-gray-100">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mr-1">
                    Jump to:
                  </span>
                  {activeFullPaper.sections.map((sec) => (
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

            {loadingCloud && !activeFullPaper ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-3 shadow-xs">
                <RefreshCw className="h-7 w-7 text-blue-700 animate-spin mx-auto" />
                <p className="text-sm font-bold text-gray-600">
                  Loading {focusedPaper.board} {focusedPaper.year} Question Paper...
                </p>
              </div>
            ) : activeFullPaper ? (
              /* AUTHENTIC FULL CISCE QUESTION PAPER SHEET (NO LOGIN REQUIRED; ANSWERS LOCKED) */
              <article className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden">
                <header className="px-6 sm:px-10 py-7 sm:py-8 border-b-2 border-slate-900 bg-slate-50/70 space-y-5">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600 uppercase tracking-wider gap-2">
                    <span>{activeFullPaper.paperCode}</span>
                    <span className="text-right">{activeFullPaper.examTitle}</span>
                  </div>

                  <div className="text-center space-y-1.5">
                    <h2 className="text-xl sm:text-3xl font-black tracking-wide text-slate-950 uppercase font-serif">
                      {activeFullPaper.subject}
                    </h2>
                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 pt-2 text-xs sm:text-sm font-bold text-slate-800">
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-blue-700" />
                        Maximum Marks: {activeFullPaper.maxMarks}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-blue-700" />
                        Time allowed: {activeFullPaper.timeAllowed}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-300 bg-white p-4 sm:p-5 space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed font-serif">
                    {(activeFullPaper.instructions || []).map((line, i) => (
                      <p key={i} className={i === 1 ? 'italic font-semibold text-slate-900' : ''}>
                        {line}
                      </p>
                    ))}
                  </div>
                </header>

                {/* All Sections & Questions (Solutions Gated Behind Free Portal Login) */}
                <div className="px-5 sm:px-10 py-7 sm:py-9 space-y-10">
                  {(activeFullPaper.sections || []).map((sec) => (
                    <section
                      key={sec.id}
                      id={`public-pyq-sec-${sec.id}`}
                      className="space-y-6 scroll-mt-24"
                    >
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
                          const hasSub =
                            Array.isArray(q.subQuestions) && q.subQuestions.length > 0;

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
                                <div data-paper-diagram={`${activeFullPaper.id}:${q.id}`}>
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
                                          data-paper-diagram={`${activeFullPaper.id}:${sq.id}`}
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
                                            onClick={() => handleOpenInPortal(focusedPaper)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 transition-colors"
                                          >
                                            <Lock className="h-3.5 w-3.5 text-blue-600" />
                                            Sign In Free to View Board Solution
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
                                    onClick={() => handleOpenInPortal(focusedPaper)}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                                  >
                                    <Lock className="h-4 w-4 text-sky-200" />
                                    Sign In Free to Unlock Board Solution &amp; VDT
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}

                  {/* Bottom Free Solutions CTA Banner */}
                  <div className="rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white p-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                        Verified Board Solutions • 100% Free with Login
                      </p>
                      <h3 className="text-lg sm:text-xl font-extrabold">
                        Unlock Complete Step-by-Step Solutions, Java Code, VDTs &amp; SVG K-Maps
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Sign in free with Google on the Pi &amp; Pixels Student Portal to check every answer for {focusedPaper.board} {focusedPaper.year} ({focusedPaper.paperCode}) and practice topic-wise MCQs.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenInPortal(focusedPaper)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold shadow-md shrink-0"
                    >
                      <Lock className="h-4 w-4 text-sky-200" />
                      <span>Sign In with Google (Free)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <footer className="pt-6 border-t-2 border-slate-900 text-center space-y-1 text-xs text-slate-500 font-serif">
                    <p className="font-bold text-slate-800 uppercase tracking-widest">
                      — End of Question Paper ({activeFullPaper.paperCode}) —
                    </p>
                    <p>
                      Pi &amp; Pixels — Academy of Computer Science • Guided by Subhasis Das
                    </p>
                  </footer>
                </div>
              </article>
            ) : (
              /* Fallback Preview Card if a particular year's full JSON has not been uploaded yet */
              <div className="bg-white rounded-2xl border-2 border-blue-200 shadow-sm overflow-hidden">
                <div className="px-6 py-5 bg-gradient-to-r from-blue-50 via-white to-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-blue-700 text-white text-xs font-extrabold">
                        {focusedPaper.board} {focusedPaper.classLabel}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-sky-300 text-xs font-mono font-bold">
                        {focusedPaper.paperCode}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                        Full Paper Uploading Soon
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                      {focusedPaper.examTitle} — Paper Highlights &amp; Sample Questions
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenInPortal(focusedPaper)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
                  >
                    <Lock className="h-4 w-4 text-sky-200" />
                    Open Portal Archive
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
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

                  <div className="space-y-3">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
                      Sample Questions From This Official Paper
                    </h3>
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
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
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
                Open any paper directly to read all questions or share a branded PDF — sign in free whenever you want to check solutions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visiblePapers.map((paper) => {
              const isFocused = focusedPaper?.id === paper.id;
              const livePaper = fullPaperMap.get(`${paper.classId}-${Number(paper.year)}`) || null;
              const liveCounts = livePaper ? countPaperQuestions(livePaper) : null;
              const isSharingThis = sharingPdfId === paper.id;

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
                      <span
                        className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${
                          livePaper
                            ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                            : 'text-amber-800 bg-amber-50 border-amber-200'
                        }`}
                      >
                        {livePaper ? `${paper.year} • Full Paper Ready` : `${paper.year} • Preview`}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-950">
                        {paper.examTitle} — {paper.subject}
                      </h3>
                      <p className="text-xs text-gray-500 font-semibold mt-1">
                        {paper.maxMarks} Marks • {paper.timeAllowed} •{' '}
                        {liveCounts
                          ? `${liveCounts.questions} Main Qs (${liveCounts.subItems} items)`
                          : paper.questionCountLabel}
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

                  <div className="pt-3 border-t border-gray-100 space-y-2">
                    <button
                      type="button"
                      onClick={() => navigatePyq(paper.trackSlug, paper.year)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      {livePaper ? 'View Full Question Paper (Free)' : 'View Paper Preview'}
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      {livePaper ? (
                        <button
                          type="button"
                          disabled={Boolean(sharingPdfId)}
                          onClick={() => handleSharePdf(livePaper, paper)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 disabled:opacity-60 text-indigo-900 border border-indigo-200 text-xs font-bold transition-colors"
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
                      ) : (
                        <button
                          type="button"
                          onClick={() => navigatePyq(paper.trackSlug, paper.year)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                        >
                          <FileText className="h-3.5 w-3.5 text-blue-700" />
                          Highlights
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenInPortal(paper)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        Solutions
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cross-Links to Sample Papers, Study Hub & Logic Lab */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold text-gray-900">
              Free Sample Question Papers (Classes 8–12)
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Practice fresh CISCE-pattern mock papers for ICSE Classes 8–10 and ISC Classes 11–12 with shareable PDF export.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenSamplePapers
                  ? onOpenSamplePapers()
                  : (window.location.href = '/sample-papers/')
              }
              className="text-xs font-extrabold text-indigo-700 hover:underline inline-flex items-center gap-1"
            >
              Browse Free Sample Papers <ArrowRight className="h-3.5 w-3.5" />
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