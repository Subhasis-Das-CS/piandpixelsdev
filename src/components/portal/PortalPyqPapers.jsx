import React, { useState, useMemo, useEffect } from 'react';
import MathText from '../MathText';
import MathBlock from '../MathBlock';
import DiagramBlock from '../DiagramBlock';
import KMapBlock from '../KMapBlock';
import {
  PYQ_YEARS,
  CLASS_PAPER_DEFAULTS,
  isBoardPyqClass,
  resolvePaperKind,
} from '../../utils/pyqPaperSync';
import {
  shareBrandedQuestionPaperPdf,
  buildSamplePaperShareText,
} from '../../utils/samplePaperPdfExporter';
import {
  FileText,
  Eye,
  EyeOff,
  Copy,
  Check,
  Printer,
  Share2,
  Clock,
  Award,
  CheckCircle2,
  Upload,
  Lock,
  RefreshCw,
} from 'lucide-react';

const PortalPyqPapers = ({
  classId = 'class-10',
  mode = null, // 'pyq' | 'sample' (auto-detected if omitted)
  papers = [],
  isAdmin = false,
  onOpenAdminUpload = null,
}) => {
  const effectiveMode = mode || (isBoardPyqClass(classId) ? 'pyq' : 'sample');
  const isPyqMode = effectiveMode === 'pyq';
  const classInfo = CLASS_PAPER_DEFAULTS[classId] || CLASS_PAPER_DEFAULTS['class-10'];
  const boardName = classInfo.board;

  const classPapers = useMemo(
    () =>
      papers.filter(
        (p) => p && p.classId === classId && resolvePaperKind(p) === effectiveMode
      ),
    [papers, classId, effectiveMode]
  );

  // PYQ Mode: map papers by Year (2023–2026)
  const papersByYear = useMemo(() => {
    const map = new Map();
    if (!isPyqMode) return map;
    classPapers.forEach((p) => {
      map.set(Number(p.year), p);
    });
    return map;
  }, [classPapers, isPyqMode]);

  const [selectedYear, setSelectedYear] = useState(
    () => PYQ_YEARS.find((y) => papersByYear.has(y)) || PYQ_YEARS[0]
  );
  const [selectedSampleId, setSelectedSampleId] = useState(
    () => classPapers[0]?.id || null
  );

  const [revealedSolutions, setRevealedSolutions] = useState({});
  const [copiedKey, setCopiedKey] = useState(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [sharingPdf, setSharingPdf] = useState(false);

  // Reset active selection cleanly when switching classes or between PYQ and Sample Papers
  useEffect(() => {
    if (isPyqMode) {
      const nextYr = PYQ_YEARS.find((y) => papersByYear.has(y)) || PYQ_YEARS[0];
      setSelectedYear(nextYr);
    } else {
      setSelectedSampleId((prev) =>
        prev && classPapers.some((p) => p.id === prev)
          ? prev
          : classPapers[0]?.id || null
      );
    }
    setRevealedSolutions({});
  }, [classId, effectiveMode, isPyqMode, papersByYear, classPapers]);

  const activePaper = isPyqMode
    ? papersByYear.get(selectedYear) || null
    : classPapers.find((p) => p.id === selectedSampleId) || classPapers[0] || null;

  // Collect all solution keys for the active paper to power Reveal All / Hide All
  const allSolutionKeys = useMemo(() => {
    if (!activePaper) return [];
    const keys = [];
    (activePaper.sections || []).forEach((sec) => {
      (sec.questions || []).forEach((q) => {
        if (Array.isArray(q.subQuestions) && q.subQuestions.length > 0) {
          q.subQuestions.forEach((sq) => {
            if (sq.solution) keys.push(`${activePaper.id}:${sq.id}`);
          });
        } else if (q.solution) {
          keys.push(`${activePaper.id}:${q.id}`);
        }
      });
    });
    return keys;
  }, [activePaper]);

  const revealedCount = allSolutionKeys.filter((k) => revealedSolutions[k]).length;
  const allRevealed =
    allSolutionKeys.length > 0 && revealedCount === allSolutionKeys.length;

  const toggleSolution = (key) => {
    setRevealedSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAllSolutions = () => {
    if (allRevealed) {
      setRevealedSolutions({});
    } else {
      const next = {};
      allSolutionKeys.forEach((k) => {
        next[k] = true;
      });
      setRevealedSolutions(next);
    }
  };

  const handleCopyCode = (code, key) => {
    navigator.clipboard.writeText(code);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleSharePdf = async () => {
    if (!activePaper || sharingPdf) return;
    setSharingPdf(true);
    try {
      await shareBrandedQuestionPaperPdf(
        { ...activePaper, paperKind: effectiveMode },
        { classLabel: `${classInfo.label} ${boardName}` }
      );
    } finally {
      setSharingPdf(false);
    }
  };

  const handleShareInvite = async () => {
    if (!activePaper) return;
    const paperWithKind = { ...activePaper, paperKind: effectiveMode };
    const text = buildSamplePaperShareText(
      paperWithKind,
      `${classInfo.label} (${boardName})`
    );
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${activePaper.examTitle} — Free ${
            isPyqMode ? 'Board PYQ Paper' : 'Sample Paper'
          } | Pi & Pixels`,
          text,
        });
        return;
      }
    } catch {
      // User dismissed share sheet or native share unavailable; fall back to clipboard
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2200);
    } catch {
      alert(text);
    }
  };

  const handleScrollToSection = (secId) => {
    const el = document.getElementById(`pyq-sec-${secId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSolutionPanel = (solution, solKey) => {
    if (!solution) return null;
    return (
      <div className="mt-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 sm:p-4 space-y-3 text-sm min-w-0 max-w-full">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            {isPyqMode ? 'Board Solution' : 'Model Solution'}
          </span>
        </div>

        {solution.answer && (
          <div className="font-semibold text-gray-900 text-sm leading-relaxed min-w-0 break-words [overflow-wrap:anywhere]">
            <MathText text={solution.answer} />
          </div>
        )}

        {solution.explanation && (
          <div className="text-xs sm:text-sm text-gray-700 leading-relaxed min-w-0 break-words [overflow-wrap:anywhere]">
            <MathText text={solution.explanation} />
          </div>
        )}

        {solution.math && (
          <div className="min-w-0 max-w-full overflow-x-auto">
            <MathBlock
              label={solution.mathLabel || 'Working / Derivation'}
              latex={solution.math}
            />
          </div>
        )}

        {solution.kmap && (
          <div className="min-w-0 max-w-full overflow-x-auto">
            <KMapBlock kmap={solution.kmap} />
          </div>
        )}
        {solution.diagram && (
          <div className="min-w-0 max-w-full overflow-x-auto">
            <DiagramBlock diagram={solution.diagram} />
          </div>
        )}

        {solution.table && (
          <div className="w-full max-w-full overflow-x-auto rounded-lg border border-emerald-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-xs">
              <thead className="bg-emerald-100/70 text-emerald-950">
                <tr>
                  {(solution.table.headers || []).map((h, hi) => (
                    <th
                      key={hi}
                      className="px-3 py-2 text-left font-extrabold break-words [overflow-wrap:anywhere]"
                    >
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(solution.table.rows || []).map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="px-3 py-2 text-gray-800 break-words [overflow-wrap:anywhere]"
                      >
                        <MathText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {solution.code && (
          <div className="w-full max-w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xs">
            <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-sky-300 truncate">
                {solution.codeTitle || 'Java Solution'}
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(solution.code, solKey)}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold print:hidden"
              >
                {copiedKey === solKey ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="w-full max-w-full p-3.5 text-xs sm:text-[13px] font-mono text-blue-100 overflow-x-auto leading-relaxed">
              <code className="block whitespace-pre">{solution.code}</code>
            </pre>
          </div>
        )}

        {Array.isArray(solution.vdt) && solution.vdt.length > 0 && (
          <div className="space-y-1.5 pt-1 min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-900">
              Variable Description Table (VDT)
            </p>
            <div className="w-full max-w-full overflow-x-auto rounded-lg border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-200 text-xs">
                <thead className="bg-blue-50 text-blue-950">
                  <tr>
                    <th className="px-3 py-2 text-left font-extrabold">Variable Name</th>
                    <th className="px-3 py-2 text-left font-extrabold">Data Type</th>
                    <th className="px-3 py-2 text-left font-extrabold">Purpose / Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {solution.vdt.map((row, vi) => (
                    <tr key={vi}>
                      <td className="px-3 py-1.5 font-mono font-bold text-blue-900 break-words">
                        {row.name}
                      </td>
                      <td className="px-3 py-1.5 font-mono text-gray-700 whitespace-nowrap">
                        {row.type}
                      </td>
                      <td className="px-3 py-1.5 text-gray-700 break-words [overflow-wrap:anywhere]">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5 min-w-0">
      {/* Top Paper Selector & Exam Controls Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm space-y-4 print:hidden min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-11 w-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-blue-700" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                  {isPyqMode
                    ? `${boardName} Board PYQ Question Papers (2023–2026)`
                    : `${classInfo.label} (${boardName}) Sample Question Papers`}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-extrabold">
                  {classInfo.label} • {activePaper?.maxMarks || classInfo.maxMarks} Marks
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold">
                  100% Free
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {activePaper?.subject || classInfo.subject} • Presented in authentic {boardName} exam sheet format. All solutions stay hidden until you click <strong>Show Solution</strong>.
              </p>
            </div>
          </div>

          {isAdmin && onOpenAdminUpload && (
            <button
              type="button"
              onClick={onOpenAdminUpload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs transition-colors"
            >
              <Upload className="h-3.5 w-3.5 text-sky-300" />
              {isPyqMode ? 'Upload / Edit PYQ JSON' : 'Upload Sample Paper JSON'}
            </button>
          )}
        </div>

        {/* Switcher Row: Year Tabs (PYQ Mode) OR Sample Paper Tabs (Sample Mode) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
          <div className="flex flex-wrap items-center gap-2">
            {isPyqMode ? (
              PYQ_YEARS.map((yr) => {
                const hasPaper = papersByYear.has(yr);
                const active = selectedYear === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setSelectedYear(yr);
                      setRevealedSolutions({});
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                      active
                        ? 'bg-blue-700 border-blue-700 text-white shadow-sm'
                        : hasPaper
                        ? 'bg-white border-gray-200 text-gray-800 hover:border-blue-300 hover:bg-blue-50/50'
                        : 'bg-gray-50 border-dashed border-gray-300 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    <span>
                      {boardName} {yr}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9.5px] font-black uppercase ${
                        active
                          ? 'bg-white/20 text-white'
                          : hasPaper
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {hasPaper ? 'Ready' : 'Soon'}
                    </span>
                  </button>
                );
              })
            ) : classPapers.length > 0 ? (
              classPapers.map((p, idx) => {
                const active = activePaper?.id === p.id;
                const label = p.shortLabel || `Sample Paper ${p.paperNumber || idx + 1}`;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedSampleId(p.id);
                      setRevealedSolutions({});
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                      active
                        ? 'bg-blue-700 border-blue-700 text-white shadow-sm'
                        : 'bg-white border-gray-200 text-gray-800 hover:border-blue-300 hover:bg-blue-50/50'
                    }`}
                  >
                    <span>{label}</span>
                    {p.term && (
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-black uppercase ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        }`}
                      >
                        {p.term}
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <span className="text-xs font-bold text-gray-500">
                No sample papers published yet for {classInfo.label}.
              </span>
            )}
          </div>

          {activePaper && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAllSolutions}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  allRevealed
                    ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                    : 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                }`}
              >
                {allRevealed ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Hide All (Exam Mode)
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Show All Solutions ({revealedCount}/
                    {allSolutionKeys.length})
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={sharingPdf}
                onClick={handleSharePdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-65 text-white text-xs font-extrabold shadow-xs transition-colors"
                title="Generate branded Pi & Pixels Question Paper PDF (no solutions) and open share options"
              >
                {sharingPdf ? (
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
                onClick={handleShareInvite}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-extrabold transition-colors"
                title={`Share Pi & Pixels free ${isPyqMode ? 'Board PYQ' : 'sample paper'} link`}
              >
                {shareCopied ? (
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
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-extrabold transition-colors"
                title="Print current view"
              >
                <Printer className="h-3.5 w-3.5 text-blue-700" />
                Print
              </button>
            </div>
          )}
        </div>

        {/* Quick Section Jump Pills */}
        {activePaper && activePaper.sections?.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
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

      {/* Empty State */}
      {!activePaper ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center space-y-3 shadow-xs">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-extrabold text-gray-900">
            {isPyqMode
              ? `${boardName} ${selectedYear} Board Question Paper — Uploading Soon`
              : `${classInfo.label} (${boardName}) Sample Papers — Coming Soon`}
          </h3>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            {isPyqMode
              ? 'We only publish verified, official CISCE board papers verbatim. Select another available year above to practice now.'
              : `Full-length ${classInfo.label} ${boardName} pattern Sample Question Papers with hidden model solutions will appear right here as soon as Subhasis Sir publishes them.`}
          </p>
          {isAdmin && onOpenAdminUpload && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAdminUpload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-sm"
              >
                <Upload className="h-4 w-4" />
                {isPyqMode
                  ? `Upload ${boardName} ${selectedYear} Paper JSON Now`
                  : `Upload ${classInfo.label} Sample Paper JSON Now`}
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Authentic CISCE Exam Paper Sheet */
        <article className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden print:border-0 print:shadow-none min-w-0">
          {/* Official Exam Paper Masthead */}
          <header className="px-4 sm:px-10 py-6 sm:py-8 border-b-2 border-slate-900 bg-slate-50/70 space-y-5">
            <div className="flex flex-wrap items-center justify-between text-xs font-mono font-bold text-slate-600 uppercase tracking-wider gap-2">
              <span>{activePaper.paperCode}</span>
              <span className="text-right">{activePaper.examTitle}</span>
            </div>

            <div className="text-center space-y-1.5">
              <h1 className="text-xl sm:text-3xl font-black tracking-wide text-slate-950 uppercase font-serif">
                {activePaper.subject}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 pt-2 text-xs sm:text-sm font-bold text-slate-800">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-blue-700 print:hidden" />
                  Maximum Marks: {activePaper.maxMarks}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-blue-700 print:hidden" />
                  Time allowed: {activePaper.timeAllowed}
                </span>
              </div>
            </div>

            {/* Boxed Reading-Time & Exam Instructions */}
            <div className="rounded-xl border border-slate-300 bg-white p-3.5 sm:p-5 space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed font-serif">
              {(activePaper.instructions || []).map((line, i) => (
                <p key={i} className={i === 1 ? 'italic font-semibold text-slate-900' : ''}>
                  {line}
                </p>
              ))}
            </div>
          </header>

          {/* Paper Sections */}
          <div className="px-3.5 sm:px-10 py-6 sm:py-9 space-y-8 sm:space-y-10 min-w-0">
            {(activePaper.sections || []).map((sec) => (
              <section key={sec.id} id={`pyq-sec-${sec.id}`} className="space-y-6 scroll-mt-20 min-w-0">
                {/* Part / Section Banner */}
                <div className="text-center border-y-2 border-slate-900 py-3 px-2 space-y-1 bg-slate-50/70">
                  {sec.partLabel && (
                    <p className="text-xs font-extrabold tracking-widest text-blue-900 uppercase">
                      {sec.partLabel}
                    </p>
                  )}
                  <h2 className="text-base sm:text-lg font-black tracking-wide text-slate-950 uppercase font-serif">
                    {sec.title}{' '}
                    {sec.marksLabel && (
                      <span className="font-bold text-slate-700">{sec.marksLabel}</span>
                    )}
                  </h2>
                  {sec.subtitle && (
                    <p className="text-xs sm:text-sm italic font-medium text-slate-700">
                      {sec.subtitle}
                    </p>
                  )}
                </div>

                {sec.note && (
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-3.5 sm:px-4 py-3 text-xs sm:text-[13px] text-amber-950 italic leading-relaxed break-words">
                    {sec.note}
                  </div>
                )}

                {/* Questions inside this Section */}
                <div className="space-y-6 sm:space-y-8 min-w-0">
                  {(sec.questions || []).map((q) => {
                    const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
                    const qSolKey = `${activePaper.id}:${q.id}`;
                    const qRevealed = Boolean(revealedSolutions[qSolKey]);

                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-6 space-y-4 shadow-2xs min-w-0 max-w-full"
                      >
                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3 min-w-0">
                          <div className="min-w-0 flex-1">
                            <h3 className="text-base sm:text-lg font-black text-slate-950 font-serif">
                              {q.heading}
                            </h3>
                            {q.instruction && (
                              <p className="text-xs sm:text-sm text-slate-600 mt-1 italic break-words">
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
                          <div className="text-sm sm:text-[15px] text-slate-800 leading-relaxed min-w-0 break-words [overflow-wrap:anywhere]">
                            <MathText text={q.prompt} />
                          </div>
                        )}

                        {q.code && (
                          <pre className="w-full max-w-full p-3 sm:p-3.5 rounded-xl bg-slate-950 text-blue-100 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed">
                            <code className="block whitespace-pre">{q.code}</code>
                          </pre>
                        )}

                        {q.table && (
                          <div className="w-full max-w-xl overflow-x-auto rounded-xl border border-slate-200">
                            <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
                              <thead className="bg-slate-100 text-slate-900">
                                <tr>
                                  {(q.table.headers || []).map((h, hi) => (
                                    <th
                                      key={hi}
                                      className="px-3 sm:px-4 py-2 text-left font-extrabold break-words [overflow-wrap:anywhere]"
                                    >
                                      <MathText text={h} />
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 bg-white">
                                {(q.table.rows || []).map((row, ri) => (
                                  <tr key={ri}>
                                    {row.map((cell, ci) => (
                                      <td
                                        key={ci}
                                        className="px-3 sm:px-4 py-2 text-slate-800 break-words [overflow-wrap:anywhere]"
                                      >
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
                          <div
                            className="min-w-0 max-w-full overflow-x-auto"
                            data-paper-diagram={`${activePaper.id}:${q.id}`}
                          >
                            <DiagramBlock diagram={q.diagram} />
                          </div>
                        )}
                        {q.kmap && (
                          <div className="min-w-0 max-w-full overflow-x-auto">
                            <KMapBlock kmap={q.kmap} />
                          </div>
                        )}

                        {/* Sub-Questions List */}
                        {hasSub && (
                          <div className="divide-y divide-slate-100 min-w-0">
                            {q.subQuestions.map((sq) => {
                              const sqKey = `${activePaper.id}:${sq.id}`;
                              const sqRevealed = Boolean(revealedSolutions[sqKey]);

                              return (
                                <div
                                  key={sq.id}
                                  className="py-4 first:pt-1 last:pb-1 space-y-2.5 min-w-0"
                                >
                                  {/* Prompt Row: Label + Wrapping Text + Marks */}
                                  <div className="flex items-start justify-between gap-2 sm:gap-3 min-w-0">
                                    <div className="flex items-start gap-2 sm:gap-2.5 min-w-0 flex-1">
                                      <span className="font-serif font-bold text-slate-900 text-sm sm:text-[15px] shrink-0 mt-0.5">
                                        {sq.label}
                                      </span>
                                      <div className="text-sm sm:text-[15px] text-slate-800 leading-relaxed min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                                        <MathText text={sq.prompt} />
                                      </div>
                                    </div>
                                    {sq.marks !== null && sq.marks !== undefined && (
                                      <span className="shrink-0 font-mono text-xs font-bold text-slate-700 pt-0.5">
                                        [{sq.marks}]
                                      </span>
                                    )}
                                  </div>

                                  {/* Body: Full-width on phones, indented cleanly on sm+ */}
                                  <div className="sm:ml-8 space-y-2.5 min-w-0 max-w-full">
                                    {sq.code && (
                                      <pre className="w-full max-w-full p-3 rounded-xl bg-slate-950 text-blue-100 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed">
                                        <code className="block whitespace-pre">{sq.code}</code>
                                      </pre>
                                    )}

                                    {sq.table && (
                                      <div className="w-full max-w-lg overflow-x-auto rounded-lg border border-slate-200">
                                        <table className="min-w-full divide-y divide-slate-200 text-xs">
                                          <thead className="bg-slate-100 text-slate-900">
                                            <tr>
                                              {(sq.table.headers || []).map((h, hi) => (
                                                <th
                                                  key={hi}
                                                  className="px-3 py-1.5 text-left font-bold break-words [overflow-wrap:anywhere]"
                                                >
                                                  <MathText text={h} />
                                                </th>
                                              ))}
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-slate-100">
                                            {(sq.table.rows || []).map((row, ri) => (
                                              <tr key={ri}>
                                                {row.map((cell, ci) => (
                                                  <td
                                                    key={ci}
                                                    className="px-3 py-1.5 text-slate-800 break-words [overflow-wrap:anywhere]"
                                                  >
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
                                        className="min-w-0 max-w-full overflow-x-auto"
                                        data-paper-diagram={`${activePaper.id}:${sq.id}`}
                                      >
                                        <DiagramBlock diagram={sq.diagram} />
                                      </div>
                                    )}
                                    {sq.kmap && (
                                      <div className="min-w-0 max-w-full overflow-x-auto">
                                        <KMapBlock kmap={sq.kmap} />
                                      </div>
                                    )}

                                    {Array.isArray(sq.options) && sq.options.length > 0 && (
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 min-w-0">
                                        {sq.options.map((opt, oi) => {
                                          const isCorrectOpt =
                                            sqRevealed && sq.correctOptionIndex === oi;
                                          return (
                                            <div
                                              key={oi}
                                              className={`px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-start gap-2 min-w-0 transition-colors ${
                                                isCorrectOpt
                                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                                                  : 'bg-slate-50/70 border-slate-200 text-slate-800'
                                              }`}
                                            >
                                              <span className="font-mono font-bold text-slate-500 shrink-0">
                                                ({String.fromCharCode(97 + oi)})
                                              </span>
                                              <span className="whitespace-pre-line min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                                                <MathText text={opt} />
                                              </span>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}

                                    {sq.solution && (
                                      <div className="pt-1 min-w-0">
                                        <button
                                          type="button"
                                          onClick={() => toggleSolution(sqKey)}
                                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors print:hidden ${
                                            sqRevealed
                                              ? 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                                              : 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
                                          }`}
                                        >
                                          {sqRevealed ? (
                                            <>
                                              <EyeOff className="h-3.5 w-3.5" /> Hide Solution
                                            </>
                                          ) : (
                                            <>
                                              <Eye className="h-3.5 w-3.5" /> Show Solution
                                            </>
                                          )}
                                        </button>

                                        {sqRevealed && renderSolutionPanel(sq.solution, sqKey)}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Whole-Question Show / Hide Solution Button */}
                        {!hasSub && q.solution && (
                          <div className="pt-2 min-w-0">
                            <button
                              type="button"
                              onClick={() => toggleSolution(qSolKey)}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors print:hidden ${
                                qRevealed
                                  ? 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                                  : 'bg-blue-700 border-blue-700 text-white hover:bg-blue-800 shadow-xs'
                              }`}
                            >
                              {qRevealed ? (
                                <>
                                  <EyeOff className="h-4 w-4" /> Hide Solution
                                </>
                              ) : (
                                <>
                                  <Eye className="h-4 w-4" /> Show Complete Solution
                                </>
                              )}
                            </button>

                            {qRevealed && renderSolutionPanel(q.solution, qSolKey)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* End-of-Paper Footer */}
            <footer className="pt-6 border-t-2 border-slate-900 text-center space-y-1 text-xs text-slate-500 font-serif">
              <p className="font-bold text-slate-800 uppercase tracking-widest">
                — End of Question Paper ({activePaper.paperCode}) —
              </p>
              <p>
                Pi &amp; Pixels — Academy of Computer Science • Guided by Subhasis Das
              </p>
            </footer>
          </div>
        </article>
      )}
    </div>
  );
};

export default PortalPyqPapers;