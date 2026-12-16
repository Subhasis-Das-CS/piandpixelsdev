import React, { useState, useMemo, useEffect } from 'react';
import MathText from '../MathText';
import MathBlock from '../MathBlock';
import DiagramBlock from '../DiagramBlock';
import KMapBlock from '../KMapBlock';
import { PYQ_YEARS } from '../../utils/pyqPaperSync';
import {
  FileText,
  Eye,
  EyeOff,
  Copy,
  Check,
  Printer,
  Clock,
  Award,
  BookOpen,
  CheckCircle2,
  Upload,
  Lock,
} from 'lucide-react';

const PortalPyqPapers = ({
  classId = 'class-10',
  papers = [],
  isAdmin = false,
  onOpenAdminUpload = null,
}) => {
  const isClass10 = classId === 'class-10';
  const boardName = isClass10 ? 'ICSE' : 'ISC';
  const subjectTitle = isClass10
    ? 'Computer Applications (Code 86)'
    : 'Computer Science — Paper 1 Theory (Code 868)';

  const papersByYear = useMemo(() => {
    const map = new Map();
    papers.forEach((p) => {
      if (p && p.classId === classId) {
        map.set(Number(p.year), p);
      }
    });
    return map;
  }, [papers, classId]);

  // Default to the latest available year (e.g. 2026 if uploaded, otherwise 2023)
  const defaultYear = useMemo(() => {
    const firstAvailable = PYQ_YEARS.find((y) => papersByYear.has(y));
    return firstAvailable || PYQ_YEARS[0];
  }, [papersByYear]);

  const [selectedYear, setSelectedYear] = useState(defaultYear);
  const [revealedSolutions, setRevealedSolutions] = useState({});
  const [copiedKey, setCopiedKey] = useState(null);

  // When switching between Class 10 and Class 12 (e.g., Admin preview), reset to latest available paper
  useEffect(() => {
    const nextDefault = PYQ_YEARS.find((y) => papersByYear.has(y)) || PYQ_YEARS[0];
    setSelectedYear(nextDefault);
    setRevealedSolutions({});
  }, [classId, papersByYear]);

  const activePaper = papersByYear.get(selectedYear) || null;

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

  const handleScrollToSection = (secId) => {
    const el = document.getElementById(`pyq-sec-${secId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSolutionPanel = (solution, solKey) => {
    if (!solution) return null;
    return (
      <div className="mt-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Board Solution
          </span>
        </div>

        {solution.answer && (
          <div className="font-semibold text-gray-900 text-sm leading-relaxed">
            <MathText text={solution.answer} />
          </div>
        )}

        {solution.explanation && (
          <div className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            <MathText text={solution.explanation} />
          </div>
        )}

        {solution.math && (
          <MathBlock
            label={solution.mathLabel || 'Working / Derivation'}
            latex={solution.math}
          />
        )}

        {solution.kmap && <KMapBlock kmap={solution.kmap} />}
        {solution.diagram && <DiagramBlock diagram={solution.diagram} />}

        {solution.table && (
          <div className="overflow-x-auto rounded-lg border border-emerald-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-xs">
              <thead className="bg-emerald-100/70 text-emerald-950">
                <tr>
                  {(solution.table.headers || []).map((h, hi) => (
                    <th key={hi} className="px-3 py-2 text-left font-extrabold">
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(solution.table.rows || []).map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 text-gray-800">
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
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xs">
            <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-sky-300">
                {solution.codeTitle || 'Java Solution'}
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(solution.code, solKey)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold print:hidden"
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
            <pre className="p-3.5 text-xs sm:text-[13px] font-mono text-blue-100 overflow-x-auto leading-relaxed">
              <code>{solution.code}</code>
            </pre>
          </div>
        )}

        {Array.isArray(solution.vdt) && solution.vdt.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-900">
              Variable Description Table (VDT)
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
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
                      <td className="px-3 py-1.5 font-mono font-bold text-blue-900">
                        {row.name}
                      </td>
                      <td className="px-3 py-1.5 font-mono text-gray-700">{row.type}</td>
                      <td className="px-3 py-1.5 text-gray-700">{row.purpose}</td>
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
    <div className="space-y-5">
      {/* Top Year Selector & Exam Controls Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm space-y-4 print:hidden">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-blue-700" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                  {boardName} Board PYQ Question Papers (2023–2026)
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-extrabold">
                  {isClass10 ? 'Class 10 • 100 Marks' : 'Class 12 • 70 Marks'}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {subjectTitle} • Presented in authentic CISCE board exam sheet format. All solutions stay hidden until you click <strong>Show Solution</strong>.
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
              Upload / Edit PYQ JSON
            </button>
          )}
        </div>

        {/* Year Switcher Tabs (2026 -> 2023) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
          <div className="flex flex-wrap items-center gap-2">
            {PYQ_YEARS.map((yr) => {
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
            })}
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
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-extrabold transition-colors"
                title="Print or Save Question Paper as PDF"
              >
                <Printer className="h-3.5 w-3.5 text-blue-700" />
                Print / PDF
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

      {/* Empty State if Selected Year Paper Not Yet Uploaded */}
      {!activePaper ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center space-y-3 shadow-xs">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-extrabold text-gray-900">
            {boardName} {selectedYear} Board Question Paper — Uploading Soon
          </h3>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            We only publish verified, official CISCE board papers verbatim. Select another available year above (like <strong>ICSE 2023</strong>) to practice now.
          </p>
          {isAdmin && onOpenAdminUpload && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAdminUpload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold shadow-sm"
              >
                <Upload className="h-4 w-4" />
                Upload {boardName} {selectedYear} Paper JSON Now
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Authentic CISCE Board Examination Paper Sheet */
        <article className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden print:border-0 print:shadow-none">
          {/* Official CISCE Exam Paper Masthead */}
          <header className="px-6 sm:px-10 py-7 sm:py-8 border-b-2 border-slate-900 bg-slate-50/70 space-y-5">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600 uppercase tracking-wider">
              <span>{activePaper.paperCode}</span>
              <span>{activePaper.examTitle}</span>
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

            {/* Official Boxed Reading-Time & Exam Instructions */}
            <div className="rounded-xl border border-slate-300 bg-white p-4 sm:p-5 space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed font-serif">
              {(activePaper.instructions || []).map((line, i) => (
                <p key={i} className={i === 1 ? 'italic font-semibold text-slate-900' : ''}>
                  {line}
                </p>
              ))}
            </div>
          </header>

          {/* Paper Sections */}
          <div className="px-5 sm:px-10 py-7 sm:py-9 space-y-10">
            {(activePaper.sections || []).map((sec) => (
              <section key={sec.id} id={`pyq-sec-${sec.id}`} className="space-y-6 scroll-mt-20">
                {/* Part / Section Banner */}
                <div className="text-center border-y-2 border-slate-900 py-3 space-y-1 bg-slate-50/70">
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
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-4 py-3 text-xs sm:text-[13px] text-amber-950 italic leading-relaxed">
                    {sec.note}
                  </div>
                )}

                {/* Questions inside this Section */}
                <div className="space-y-8">
                  {(sec.questions || []).map((q) => {
                    const hasSub = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
                    const qSolKey = `${activePaper.id}:${q.id}`;
                    const qRevealed = Boolean(revealedSolutions[qSolKey]);

                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4 shadow-2xs"
                      >
                        {/* Question Header */}
                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                          <div>
                            <h3 className="text-base sm:text-lg font-black text-slate-950 font-serif">
                              {q.heading}
                            </h3>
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

                        {/* Top-level Question Prompt (e.g., Section B Programming Questions) */}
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

                        {q.diagram && <DiagramBlock diagram={q.diagram} />}
                        {q.kmap && <KMapBlock kmap={q.kmap} />}

                        {/* Sub-Questions List (e.g. Question 1 (i)-(xx), Question 2 (i)-(x)) */}
                        {hasSub && (
                          <div className="divide-y divide-slate-100">
                            {q.subQuestions.map((sq) => {
                              const sqKey = `${activePaper.id}:${sq.id}`;
                              const sqRevealed = Boolean(revealedSolutions[sqKey]);

                              return (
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
                                    <div className="ml-6 sm:ml-8">
                                      <DiagramBlock diagram={sq.diagram} />
                                    </div>
                                  )}
                                  {sq.kmap && (
                                    <div className="ml-6 sm:ml-8">
                                      <KMapBlock kmap={sq.kmap} />
                                    </div>
                                  )}

                                  {/* MCQ Options Grid (highlights correct answer ONLY when revealed) */}
                                  {Array.isArray(sq.options) && sq.options.length > 0 && (
                                    <div className="ml-6 sm:ml-8 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                      {sq.options.map((opt, oi) => {
                                        const isCorrectOpt =
                                          sqRevealed && sq.correctOptionIndex === oi;
                                        return (
                                          <div
                                            key={oi}
                                            className={`px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-start gap-2 transition-colors ${
                                              isCorrectOpt
                                                ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                                                : 'bg-slate-50/70 border-slate-200 text-slate-800'
                                            }`}
                                          >
                                            <span className="font-mono font-bold text-slate-500 shrink-0">
                                              ({String.fromCharCode(97 + oi)})
                                            </span>
                                            <span className="whitespace-pre-line">
                                              <MathText text={opt} />
                                            </span>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}

                                  {/* Individual Sub-Question Show / Hide Solution Button */}
                                  {sq.solution && (
                                    <div className="ml-6 sm:ml-8 pt-1">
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
                              );
                            })}
                          </div>
                        )}

                        {/* Whole-Question Show / Hide Solution Button (for Section B/C Programs) */}
                        {!hasSub && q.solution && (
                          <div className="pt-2">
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
                                  <EyeOff className="h-4 w-4" /> Hide Solution &amp; VDT
                                </>
                              ) : (
                                <>
                                  <Eye className="h-4 w-4" /> Show Complete Solution &amp; VDT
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

            {/* Authentic End-of-Paper Footer */}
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
