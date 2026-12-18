import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../../firebase';
import {
  PYQ_YEARS,
  SAMPLE_PAPER_CLASSES,
  CLASS_PAPER_DEFAULTS,
  isBoardPyqClass,
  resolvePaperKind,
  parsePyqPaperJson,
  countPaperQuestions,
  sanitizeForFirestore,
  restoreFromFirestore,
  SAMPLE_ICSE_PAPER_JSON,
  SAMPLE_ISC_PAPER_JSON,
  getSamplePaperTemplate,
} from '../../utils/pyqPaperSync';
import { openBrandedQuestionPaperPdf } from '../../utils/samplePaperPdfExporter';
import { STATIC_PYQ_PAPERS } from '../../data/pyqPapersData';
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Trash2,
  Eye,
  EyeOff,
  Download,
  FileDown,
  Edit3,
  Database,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

const ALL_CLASS_OPTIONS = [
  { id: 'class-8', label: 'Class 8 (ICSE — Sample Papers)' },
  { id: 'class-9', label: 'Class 9 (ICSE — Sample Papers)' },
  { id: 'class-10', label: 'Class 10 (ICSE — Board PYQs & Sample Papers)' },
  { id: 'class-11', label: 'Class 11 (ISC — Sample Papers)' },
  { id: 'class-12', label: 'Class 12 (ISC — Board PYQs & Sample Papers)' },
];

const PortalPyqPaperManager = ({ adminEmail = '' }) => {
  const fileInputRef = useRef(null);

  const [cloudPapers, setCloudPapers] = useState([]);
  const [loadingCloud, setLoadingCloud] = useState(true);
  const [cloudError, setCloudError] = useState('');

  // Upload Form Controls
  const [selectedClassId, setSelectedClassId] = useState('class-10');
  const [selectedPaperKind, setSelectedPaperKind] = useState('sample'); // 'pyq' | 'sample'
  const [selectedYear, setSelectedYear] = useState(2025);
  const [samplePaperNumber, setSamplePaperNumber] = useState(1);
  const [sampleShortLabel, setSampleShortLabel] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  // Filters for Uploaded Directory
  const [filterClassId, setFilterClassId] = useState('all');
  const [filterPaperKind, setFilterPaperKind] = useState('all'); // 'all' | 'pyq' | 'sample'

  const [publishing, setPublishing] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);
  const [copiedType, setCopiedType] = useState(null);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    if (!db) {
      setLoadingCloud(false);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'pyq_papers'),
      (snap) => {
        const list = snap.docs.map((d) => ({
          _docId: d.id,
          ...restoreFromFirestore(d.data()),
        }));
        list.sort((a, b) => {
          if ((a.classId || '') !== (b.classId || '')) {
            return (a.classId || '').localeCompare(b.classId || '', undefined, {
              numeric: true,
            });
          }
          const kindA = resolvePaperKind(a);
          const kindB = resolvePaperKind(b);
          if (kindA !== kindB) return kindA === 'pyq' ? -1 : 1;
          if (kindA === 'pyq') {
            return Number(b.year || 0) - Number(a.year || 0);
          }
          return Number(a.order ?? a.paperNumber ?? 99) - Number(b.order ?? b.paperNumber ?? 99);
        });
        setCloudPapers(list);
        setCloudError('');
        setLoadingCloud(false);
      },
      (err) => {
        console.error('Error loading pyq_papers:', err);
        setCloudError(
          'Could not read pyq_papers. Make sure Firestore Rules include match /pyq_papers/{paperId}.'
        );
        setLoadingCloud(false);
      }
    );

    return () => unsub();
  }, []);

  const canBePyq = isBoardPyqClass(selectedClassId);
  const effectivePaperKind = canBePyq ? selectedPaperKind : 'sample';
  const selectedIsPyq = effectivePaperKind === 'pyq';

  const handleClassSelectChange = (nextClassId) => {
    setSelectedClassId(nextClassId);
    if (!isBoardPyqClass(nextClassId)) {
      setSelectedPaperKind('sample');
    }
  };

  const validation = useMemo(() => {
    if (!jsonText.trim()) return { papers: null, error: '' };
    try {
      const parsed = parsePyqPaperJson(jsonText, {
        classId: selectedClassId,
        paperKind: effectivePaperKind,
        year: selectedYear,
        paperNumber: samplePaperNumber,
        shortLabel: sampleShortLabel.trim() || undefined,
      });
      return { papers: parsed, error: '' };
    } catch (err) {
      return { papers: null, error: err.message || 'Invalid Paper JSON.' };
    }
  }, [
    jsonText,
    selectedClassId,
    effectivePaperKind,
    selectedYear,
    samplePaperNumber,
    sampleShortLabel,
  ]);

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    setStatusBanner(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      setJsonText(String(ev.target?.result || ''));
    };
    reader.onerror = () => {
      setStatusBanner({ type: 'error', text: 'Failed to read selected JSON file.' });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopySchema = (type) => {
    let text = SAMPLE_ICSE_PAPER_JSON;
    if (type === 'isc') text = SAMPLE_ISC_PAPER_JSON;
    else if (type === 'sample-8-9') text = getSamplePaperTemplate('class-9', 1, 'sample');
    else if (type === 'sample-10') text = getSamplePaperTemplate('class-10', 1, 'sample');
    else if (type === 'sample-11') text = getSamplePaperTemplate('class-11', 1, 'sample');
    else if (type === 'sample-12') text = getSamplePaperTemplate('class-12', 1, 'sample');

    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1800);
  };

  const handlePublish = async () => {
    if (!db || !validation.papers) return;
    setPublishing(true);
    setStatusBanner(null);

    try {
      const nowIso = new Date().toISOString();
      let savedCount = 0;

      for (const paper of validation.papers) {
        const docId = paper.id;
        const firestorePayload = sanitizeForFirestore({
          ...paper,
          id: docId,
          updatedAt: nowIso,
          updatedBy: adminEmail || 'admin',
        });
        await setDoc(doc(db, 'pyq_papers', docId), firestorePayload);
        savedCount++;
      }

      setStatusBanner({
        type: 'success',
        text: `Published ${savedCount} Paper(s)! Students in the respective class can view them live immediately.`,
      });
      setJsonText('');
      setUploadedFileName('');
      setSampleShortLabel('');
    } catch (err) {
      console.error('Error publishing paper:', err);
      setStatusBanner({
        type: 'error',
        text: `Upload failed: ${err.message || 'Check Firestore rules for pyq_papers.'}`,
      });
    } finally {
      setPublishing(false);
    }
  };

  const handleTogglePublished = async (item) => {
    if (!db) return;
    setBusyId(item._docId);
    try {
      await updateDoc(doc(db, 'pyq_papers', item._docId), {
        published: item.published === false,
        updatedAt: new Date().toISOString(),
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item) => {
    if (!db) return;
    const isPyq = resolvePaperKind(item) === 'pyq';
    const label = isPyq
      ? `${item.board} ${item.year}`
      : `${item.shortLabel || item.examTitle}`;
    const ok = window.confirm(`Delete cloud paper "${label}" (${item.classId})?`);
    if (!ok) return;
    setBusyId(item._docId);
    try {
      await deleteDoc(doc(db, 'pyq_papers', item._docId));
    } finally {
      setBusyId(null);
    }
  };

  const handleLoadIntoEditor = (item) => {
    const clone = { ...item };
    delete clone._docId;
    delete clone._source;
    delete clone.updatedAt;
    delete clone.updatedBy;
    const kind = resolvePaperKind(item);
    setSelectedClassId(item.classId);
    setSelectedPaperKind(kind);
    if (kind === 'pyq') {
      setSelectedYear(Number(item.year) || 2025);
    } else {
      setSamplePaperNumber(Number(item.paperNumber || item.order || 1));
      setSampleShortLabel(item.shortLabel || '');
    }
    setJsonText(JSON.stringify(clone, null, 2));
    setUploadedFileName(
      `Editing: ${item.shortLabel || `${item.board} ${item.year}`}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadJson = (item) => {
    const clone = { ...item };
    delete clone._docId;
    delete clone._source;
    const blob = new Blob([JSON.stringify(clone, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id || item._docId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getPyqStatus = (classId, year) => {
    const cloud = cloudPapers.find(
      (p) =>
        p.classId === classId &&
        resolvePaperKind(p) === 'pyq' &&
        Number(p.year) === year
    );
    if (cloud) return cloud.published === false ? 'Hidden (Cloud)' : 'Live (Cloud)';
    const builtIn = STATIC_PYQ_PAPERS.find(
      (p) =>
        p.classId === classId &&
        resolvePaperKind(p) === 'pyq' &&
        Number(p.year) === year
    );
    if (builtIn) return 'Live (Built-in)';
    return 'Not Uploaded';
  };

  const sampleClassSummaries = useMemo(() => {
    return SAMPLE_PAPER_CLASSES.map((cid) => {
      const cfg = CLASS_PAPER_DEFAULTS[cid];
      const docs = cloudPapers.filter(
        (p) => p.classId === cid && resolvePaperKind(p) === 'sample'
      );
      const liveCount = docs.filter((p) => p.published !== false).length;
      const hiddenCount = docs.length - liveCount;
      return {
        classId: cid,
        label: cfg.label,
        board: cfg.board,
        maxMarks: cfg.maxMarks,
        liveCount,
        hiddenCount,
      };
    });
  }, [cloudPapers]);

  const filteredCloudPapers = useMemo(() => {
    return cloudPapers.filter((p) => {
      if (filterClassId !== 'all' && p.classId !== filterClassId) return false;
      if (filterPaperKind !== 'all' && resolvePaperKind(p) !== filterPaperKind) return false;
      return true;
    });
  }, [cloudPapers, filterClassId, filterPaperKind]);

  const getClassBadge = (cid) => {
    const cfg = CLASS_PAPER_DEFAULTS[cid];
    return cfg ? `${cfg.label} (${cfg.board})` : cid;
  };

  return (
    <div className="space-y-6">
      {/* 1. Sample Papers Overview Strip (All 5 Classes: 8, 9, 10, 11 & 12) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {sampleClassSummaries.map((sc) => (
          <button
            key={sc.classId}
            type="button"
            onClick={() => {
              setSelectedClassId(sc.classId);
              setSelectedPaperKind('sample');
              setFilterClassId(sc.classId);
              setFilterPaperKind('sample');
              setSamplePaperNumber(sc.liveCount + sc.hiddenCount + 1);
            }}
            className={`text-left rounded-2xl border p-4 transition-all ${
              filterClassId === sc.classId && filterPaperKind === 'sample'
                ? 'bg-blue-50 border-blue-400 shadow-xs'
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-blue-950">
                {sc.label} ({sc.board})
              </span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[9.5px] font-black uppercase">
                Sample
              </span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1">{sc.maxMarks} Marks Format</p>
            <div className="mt-2.5 flex items-center gap-3 text-xs font-bold">
              <span className="text-emerald-700">{sc.liveCount} Live</span>
              {sc.hiddenCount > 0 && (
                <span className="text-amber-700">{sc.hiddenCount} Hidden</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* 2. Board PYQ Coverage Matrix (Classes 10 & 12, 2023–2026) */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
        <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">
          Board PYQ Coverage Matrix — Class 10 &amp; Class 12 (2023–2026)
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs border border-gray-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-50 text-gray-700">
              <tr>
                <th className="px-4 py-2.5 text-left font-extrabold">Class / Board</th>
                {PYQ_YEARS.map((yr) => (
                  <th key={yr} className="px-4 py-2.5 text-center font-extrabold">
                    {yr}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {[
                { classId: 'class-10', label: 'Class 10 (ICSE)' },
                { classId: 'class-12', label: 'Class 12 (ISC)' },
              ].map((row) => (
                <tr key={row.classId}>
                  <td className="px-4 py-3 font-extrabold text-blue-950">{row.label}</td>
                  {PYQ_YEARS.map((yr) => {
                    const status = getPyqStatus(row.classId, yr);
                    const isLive = status.startsWith('Live');
                    return (
                      <td key={yr} className="px-4 py-3 text-center">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                            isLive
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : status.startsWith('Hidden')
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Unified JSON Uploader Card (PYQs + Sample Papers for Classes 8–12) */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-blue-700"/>
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                Upload Board PYQ &amp; Sample Paper JSON (Classes 8–12)
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Upload <strong>Sample Papers</strong> for Classes 8–12 (including ICSE 10 &amp; ISC 12 mock formats) or <strong>Board PYQ Papers</strong> for Classes 10 &amp; 12.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'sample-8-9', label: 'Class 8/9 Sample' },
              { id: 'sample-10', label: 'Class 10 Sample' },
              { id: 'sample-11', label: 'Class 11 Sample' },
              { id: 'sample-12', label: 'Class 12 Sample' },
              { id: 'icse', label: 'ICSE 10 PYQ' },
              { id: 'isc', label: 'ISC 12 PYQ' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleCopySchema(btn.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[11px] font-bold text-gray-700"
              >
                {copiedType === btn.id ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600"/> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-blue-700"/> {btn.label}
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {cloudError && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0"/>
            <span>{cloudError}</span>
          </div>
        )}

        {/* Dynamic Class + Paper Kind + Year/Sample # Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
              Target Class
            </label>
            <select
              value={selectedClassId}
              onChange={(e) => handleClassSelectChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
            >
              {ALL_CLASS_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
              Paper Section / Type
            </label>
            {canBePyq ? (
              <select
                value={effectivePaperKind}
                onChange={(e) => setSelectedPaperKind(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-blue-300 bg-blue-50/60 text-sm font-extrabold text-blue-950 outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="sample">Sample Paper (Mock)</option>
                <option value="pyq">Board PYQ Paper</option>
              </select>
            ) : (
              <div className="px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm font-bold text-gray-600">
                Sample Paper (Mock)
              </div>
            )}
          </div>

          {selectedIsPyq ? (
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
                Board Exam Year
              </label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
              >
                {PYQ_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y} Board Examination
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
                  Sample Paper # / Order
                </label>
                <input
                  type="number"
                  min="1"
                  max="99"
                  value={samplePaperNumber}
                  onChange={(e) => setSamplePaperNumber(Number(e.target.value) || 1)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
                  Tab Label (Optional)
                </label>
                <input
                  type="text"
                  value={sampleShortLabel}
                  onChange={(e) => setSampleShortLabel(e.target.value)}
                  placeholder={`e.g. Sample Paper ${samplePaperNumber}`}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </>
          )}
        </div>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFilePick}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
              >
                <Upload className="h-3.5 w-3.5 text-sky-300"/>
                Choose .json File
              </button>
              {uploadedFileName && (
                <span className="text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg">
                  {uploadedFileName}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setJsonText(
                    getSamplePaperTemplate(
                      selectedClassId,
                      samplePaperNumber,
                      effectivePaperKind
                    )
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold"
              >
                <Sparkles className="h-3.5 w-3.5"/> Load{' '}
                {CLASS_PAPER_DEFAULTS[selectedClassId]?.label}{' '}
                {selectedIsPyq ? 'PYQ' : 'Sample'} Template
              </button>
              {jsonText && (
                <button
                  type="button"
                  onClick={() => {
                    setJsonText('');
                    setUploadedFileName('');
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <textarea
            rows={10}
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              if (statusBanner) setStatusBanner(null);
            }}
            placeholder="Paste complete Sample Paper or Board PYQ JSON here (single object or bulk { papers: [...] })..."
            className="w-full rounded-xl border border-gray-300 bg-slate-50 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 p-3.5 font-mono text-xs text-gray-900 outline-none"
          />
        </div>

        {validation.error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5"/>
            <span>{validation.error}</span>
          </div>
        )}

        {validation.papers && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
            <p className="text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600"/>
              Validated {validation.papers.length} Paper(s) — Ready to Publish
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {validation.papers.map((p) => {
                const counts = countPaperQuestions(p);
                return (
                  <div
                    key={p.id}
                    className="bg-white rounded-xl border border-emerald-200 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-gray-900 truncate">
                        {p.examTitle}
                      </span>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          p.paperKind === 'pyq'
                            ? 'bg-blue-50 text-blue-800'
                            : 'bg-indigo-50 text-indigo-800'
                        }`}
                      >
                        {p.paperKind === 'pyq' ? 'Board PYQ' : 'Sample Paper'}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-gray-600">
                      ID: {p.id} • {getClassBadge(p.classId)} • {p.maxMarks} Marks •{' '}
                      {counts.questions} Main Qs ({counts.subItems} items)
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {statusBanner && (
          <div
            className={`p-3.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border ${
              statusBanner.type === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}
          >
            {statusBanner.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0"/>
            ) : (
              <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0"/>
            )}
            <span>{statusBanner.text}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            disabled={publishing || !validation.papers}
            onClick={handlePublish}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold shadow-sm disabled:opacity-45"
          >
            {publishing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin"/> Publishing...
              </>
            ) : (
              <>
                <Database className="h-4 w-4"/> Publish Paper(s)
              </>
            )}
          </button>
        </div>
      </div>

      {/* 4. Uploaded Cloud Papers Directory (Filterable by Class & Type) */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
          <h3 className="text-base font-extrabold text-gray-900">
            Cloud-Uploaded Papers ({filteredCloudPapers.length})
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterPaperKind}
              onChange={(e) => setFilterPaperKind(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs font-extrabold text-gray-800 outline-none"
            >
              <option value="all">All Types</option>
              <option value="sample">Sample Papers Only</option>
              <option value="pyq">Board PYQs Only</option>
            </select>

            <select
              value={filterClassId}
              onChange={(e) => setFilterClassId(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs font-extrabold text-gray-800 outline-none"
            >
              <option value="all">All Classes ({cloudPapers.length})</option>
              {ALL_CLASS_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label} ({cloudPapers.filter((p) => p.classId === c.id).length})
                </option>
              ))}
            </select>
          </div>
        </div>

        {loadingCloud ? (
          <p className="text-xs text-gray-500 text-center py-6">Loading...</p>
        ) : filteredCloudPapers.length === 0 ? (
          <p className="text-xs text-gray-500 text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            No cloud papers uploaded for this filter yet.
          </p>
        ) : (
          <div className="space-y-2.5">
            {filteredCloudPapers.map((item) => {
              const counts = countPaperQuestions(item);
              const isPublished = item.published !== false;
              const isBusy = busyId === item._docId;
              const isPyq = resolvePaperKind(item) === 'pyq';

              return (
                <div
                  key={item._docId}
                  className="rounded-xl border border-gray-200 p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 text-[10.5px] font-extrabold">
                        {getClassBadge(item.classId)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10.5px] font-extrabold uppercase ${
                          isPyq
                            ? 'bg-slate-100 text-slate-800'
                            : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                        }`}
                      >
                        {isPyq
                          ? `Board PYQ ${item.year}`
                          : item.shortLabel || `Sample #${item.paperNumber || 1}`}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[10.5px] font-mono font-bold">
                        {item.paperCode}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10.5px] font-extrabold ${
                          isPublished
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {isPublished ? 'Live' : 'Hidden'}
                      </span>
                    </div>
                    <p className="text-sm font-extrabold text-gray-900">
                      {item.examTitle} — {item.subject}
                    </p>
                    <p className="text-[11px] font-mono text-gray-500">
                      ID: {item._docId} • {counts.questions} Main Qs ({counts.subItems} items) •{' '}
                      {item.maxMarks} Marks
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {!isPyq && (
                      <button
                        type="button"
                        onClick={() =>
                          openBrandedQuestionPaperPdf(item, {
                            classLabel: getClassBadge(item.classId),
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-xs font-bold text-indigo-800"
                        title="Export branded Pi & Pixels Question Paper PDF (no solutions)"
                      >
                        <FileDown className="h-3.5 w-3.5"/> Share PDF
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleLoadIntoEditor(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-xs font-bold text-blue-800"
                    >
                      <Edit3 className="h-3.5 w-3.5"/> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadJson(item)}
                      className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600"
                      title="Download JSON"
                    >
                      <Download className="h-3.5 w-3.5"/>
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleTogglePublished(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 disabled:opacity-40"
                    >
                      {isPublished ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5 text-amber-600"/> Hide
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5 text-emerald-600"/> Publish
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 disabled:opacity-40"
                      title="Delete paper"
                    >
                      <Trash2 className="h-3.5 w-3.5"/>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortalPyqPaperManager;