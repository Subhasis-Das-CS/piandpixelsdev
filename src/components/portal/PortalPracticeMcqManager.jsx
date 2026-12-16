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
  PORTAL_CLASSES,
  PORTAL_BOARDS,
  getTopicsForClass,
} from '../../data/portalConfig';
import {
  parsePracticeMcqJson,
  SAMPLE_PRACTICE_JSON_TEMPLATE,
  slugifyTopicId,
} from '../../utils/practiceMcqSync';
import {
  Upload,
  FileJson,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Trash2,
  Eye,
  EyeOff,
  Download,
  Edit3,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Database,
  RefreshCw,
} from 'lucide-react';

const PortalPracticeMcqManager = ({ adminEmail = '' }) => {
  const fileInputRef = useRef(null);

  // Cloud-stored practice topics (from Firestore collection: practice_mcq_banks)
  const [cloudDocs, setCloudDocs] = useState([]);
  const [loadingCloud, setLoadingCloud] = useState(true);
  const [cloudError, setCloudError] = useState('');

  // Upload / Editor Form State
  const [selectedClassId, setSelectedClassId] = useState('class-11');
  const [selectedBoard, setSelectedBoard] = useState('All');
  const [overrideClassFromUi, setOverrideClassFromUi] = useState(false);
  const [fallbackTitle, setFallbackTitle] = useState('');
  const [displayOrder, setDisplayOrder] = useState('');
  const [mergeMode, setMergeMode] = useState('replace'); // 'replace' | 'append'
  const [jsonText, setJsonText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  const [publishing, setPublishing] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null); // { type: 'success'|'error', text }
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  // Management List State
  const [filterClassId, setFilterClassId] = useState('all');
  const [expandedDocId, setExpandedDocId] = useState(null);
  const [busyDocId, setBusyDocId] = useState(null);

  useEffect(() => {
    if (!db) {
      setLoadingCloud(false);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'practice_mcq_banks'),
      (snap) => {
        const list = snap.docs.map((d) => ({
          _docId: d.id,
          ...d.data(),
        }));
        list.sort((a, b) => {
          if ((a.classId || '') !== (b.classId || '')) {
            return (a.classId || '').localeCompare(b.classId || '');
          }
          if ((a.order ?? 99) !== (b.order ?? 99)) {
            return (a.order ?? 99) - (b.order ?? 99);
          }
          return (a.title || '').localeCompare(b.title || '');
        });
        setCloudDocs(list);
        setCloudError('');
        setLoadingCloud(false);
      },
      (err) => {
        console.error('Error reading practice_mcq_banks:', err);
        setCloudError(
          'Could not read practice_mcq_banks. Make sure Firestore Rules include match /practice_mcq_banks/{docId}.'
        );
        setLoadingCloud(false);
      }
    );

    return () => unsub();
  }, []);

  // Live local JSON validation preview
  const validation = useMemo(() => {
    if (!jsonText.trim()) return { topics: null, error: '' };
    try {
      const parsedTopics = parsePracticeMcqJson(jsonText, {
        classId: selectedClassId,
        board: selectedBoard,
        title: fallbackTitle,
        order: displayOrder,
      });

      const finalTopics = overrideClassFromUi
        ? parsedTopics.map((t) => ({
            ...t,
            classId: selectedClassId,
            board: selectedBoard,
          }))
        : parsedTopics;

      return { topics: finalTopics, error: '' };
    } catch (err) {
      return { topics: null, error: err.message || 'Invalid JSON.' };
    }
  }, [jsonText, selectedClassId, selectedBoard, fallbackTitle, displayOrder, overrideClassFromUi]);

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    setStatusBanner(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || '');
      setJsonText(content);
    };
    reader.onerror = () => {
      setStatusBanner({ type: 'error', text: 'Failed to read selected file.' });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(SAMPLE_PRACTICE_JSON_TEMPLATE);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 1800);
  };

  const handlePublish = async () => {
    if (!db) {
      setStatusBanner({ type: 'error', text: 'Firebase database is not initialized.' });
      return;
    }
    if (!validation.topics || validation.topics.length === 0) {
      setStatusBanner({
        type: 'error',
        text: validation.error || 'Paste or upload valid Practice MCQ JSON first.',
      });
      return;
    }

    setPublishing(true);
    setStatusBanner(null);

    try {
      const existingByDocId = new Map(cloudDocs.map((d) => [d._docId, d]));
      const nowIso = new Date().toISOString();
      let totalTopicsSaved = 0;
      let totalQuestionsSaved = 0;

      for (const topic of validation.topics) {
        const safeDocId = `${topic.classId}__${slugifyTopicId(topic.id)}`;
        const existingDoc = existingByDocId.get(safeDocId);

        let finalQuestions = topic.questions;

        if (mergeMode === 'append' && existingDoc && Array.isArray(existingDoc.questions)) {
          const existingMap = new Map(existingDoc.questions.map((q) => [q.id, q]));
          topic.questions.forEach((q) => {
            existingMap.set(q.id, q);
          });
          finalQuestions = Array.from(existingMap.values()).map((q, idx) => ({
            ...q,
            number: idx + 1,
          }));
        }

        const payload = {
          topicId: topic.id,
          id: topic.id,
          classId: topic.classId,
          board: topic.board || 'All',
          title: topic.title,
          shortTitle: topic.shortTitle || topic.title,
          description: topic.description || '',
          order: typeof topic.order === 'number' ? topic.order : 50,
          published: topic.published !== false,
          questions: finalQuestions,
          questionCount: finalQuestions.length,
          updatedAt: nowIso,
          updatedBy: adminEmail || 'admin',
          createdAt: existingDoc?.createdAt || nowIso,
        };

        await setDoc(doc(db, 'practice_mcq_banks', safeDocId), payload);
        totalTopicsSaved++;
        totalQuestionsSaved += finalQuestions.length;
      }

      setStatusBanner({
        type: 'success',
        text: `Published ${totalTopicsSaved} topic(s) with ${totalQuestionsSaved} MCQs! Students in the respective class can see them live immediately.`,
      });
      setJsonText('');
      setUploadedFileName('');
      setFallbackTitle('');
      setDisplayOrder('');
    } catch (err) {
      console.error('Publish practice MCQ error:', err);
      setStatusBanner({
        type: 'error',
        text: `Upload failed: ${err.message || 'Check Firestore security rules for practice_mcq_banks.'}`,
      });
    } finally {
      setPublishing(false);
    }
  };

  const handleTogglePublished = async (item) => {
    if (!db) return;
    setBusyDocId(item._docId);
    try {
      await updateDoc(doc(db, 'practice_mcq_banks', item._docId), {
        published: item.published === false,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Toggle publish error:', err);
      alert('Failed to update visibility.');
    } finally {
      setBusyDocId(null);
    }
  };

  const handleDeleteTopic = async (item) => {
    if (!db) return;
    const ok = window.confirm(
      `Delete cloud MCQ topic "${item.title}" (${item.questions?.length || 0} Qs) from ${item.classId}?`
    );
    if (!ok) return;

    setBusyDocId(item._docId);
    try {
      await deleteDoc(doc(db, 'practice_mcq_banks', item._docId));
    } catch (err) {
      console.error('Delete topic error:', err);
      alert('Failed to delete topic.');
    } finally {
      setBusyDocId(null);
    }
  };

  const handleLoadIntoEditor = (item) => {
    const cleanExport = {
      id: item.topicId || item.id,
      classId: item.classId,
      board: item.board || 'All',
      order: item.order ?? 1,
      title: item.title,
      shortTitle: item.shortTitle || item.title,
      description: item.description || '',
      published: item.published !== false,
      questions: item.questions || [],
    };
    setSelectedClassId(item.classId || 'class-11');
    setSelectedBoard(item.board || 'All');
    setMergeMode('replace');
    setJsonText(JSON.stringify(cleanExport, null, 2));
    setUploadedFileName(`Editing: ${item.title}`);
    setStatusBanner(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadJson = (item) => {
    const cleanExport = {
      id: item.topicId || item.id,
      classId: item.classId,
      board: item.board || 'All',
      order: item.order ?? 1,
      title: item.title,
      shortTitle: item.shortTitle || item.title,
      description: item.description || '',
      questions: item.questions || [],
    };
    const blob = new Blob([JSON.stringify(cleanExport, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.classId}-${slugifyTopicId(item.topicId || item.title)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Summary counts per class (Built-in Code + Cloud Firestore)
  const classSummaries = useMemo(() => {
    return PORTAL_CLASSES.map((cls) => {
      const staticTopics = getTopicsForClass(cls.id) || [];
      const staticQs = staticTopics.reduce((s, t) => s + (t.questions?.length || 0), 0);

      const classCloud = cloudDocs.filter((d) => d.classId === cls.id && d.published !== false);
      const cloudQs = classCloud.reduce((s, d) => s + (d.questions?.length || 0), 0);

      return {
        ...cls,
        staticTopicCount: staticTopics.length,
        staticQs,
        cloudTopicCount: classCloud.length,
        cloudQs,
      };
    });
  }, [cloudDocs]);

  const filteredCloudDocs = useMemo(() => {
    if (filterClassId === 'all') return cloudDocs;
    return cloudDocs.filter((d) => d.classId === filterClassId);
  }, [cloudDocs, filterClassId]);

  const getClassLabel = (id) =>
    PORTAL_CLASSES.find((c) => c.id === id)?.label || id || 'Unknown';

  const previewQuestionTotal = validation.topics
    ? validation.topics.reduce((sum, t) => sum + t.questions.length, 0)
    : 0;

  return (
    <div className="space-y-6">
      {/* Top Overview Strip: Code vs Cloud MCQs per Class */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {classSummaries.map((cs) => (
          <button
            key={cs.id}
            type="button"
            onClick={() => {
              setSelectedClassId(cs.id);
              setFilterClassId(cs.id);
            }}
            className={`text-left rounded-2xl border p-3.5 transition-all ${
              filterClassId === cs.id
                ? 'bg-blue-50 border-blue-400 shadow-xs'
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}
          >
            <p className="text-xs font-extrabold text-blue-950 truncate">{cs.label}</p>
            <div className="mt-2 space-y-0.5 text-[11px] font-semibold">
              <p className="text-gray-500">
                Code: <strong className="text-gray-800">{cs.staticTopicCount}T</strong> ({cs.staticQs} Qs)
              </p>
              <p className="text-emerald-700">
                Cloud: <strong>{cs.cloudTopicCount}T</strong> ({cs.cloudQs} Qs)
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* JSON Uploader & Live Validator Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <FileJson className="h-5 w-5 text-blue-700" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                Upload Practice MCQs via JSON (No Code Deploy Needed)
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Upload a <code>.json</code> file or paste JSON directly—topics go live immediately in the respective class&apos;s Practice MCQs section.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyTemplate}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-gray-700"
            >
              {copiedTemplate ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> Template Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-blue-700" /> Copy JSON Schema
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setJsonText(SAMPLE_PRACTICE_JSON_TEMPLATE)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-xs font-bold text-blue-800"
            >
              <Sparkles className="h-3.5 w-3.5" /> Load Sample
            </button>
          </div>
        </div>

        {cloudError && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>{cloudError}</span>
          </div>
        )}

        {/* Target Class, Board, Order & Merge Strategy Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
              Target Class *
            </label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
            >
              {PORTAL_CLASSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
              Board Filter
            </label>
            <select
              value={selectedBoard}
              onChange={(e) => setSelectedBoard(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="All">All Boards (Recommended)</option>
              {PORTAL_BOARDS.map((b) => (
                <option key={b} value={b}>
                  {b} Only
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
              If Same Topic ID Exists
            </label>
            <select
              value={mergeMode}
              onChange={(e) => setMergeMode(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="replace">Replace Topic Questions</option>
              <option value="append">Append / Merge New Qs</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">
              Order # (Optional)
            </label>
            <input
              type="number"
              min="1"
              max="999"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
              placeholder="e.g. 2"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Optional Override Toggle + Fallback Title (for raw question arrays) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={overrideClassFromUi}
              onChange={(e) => setOverrideClassFromUi(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Force override JSON&apos;s classId/board with dropdown values above</span>
          </label>

          <input
            type="text"
            value={fallbackTitle}
            onChange={(e) => setFallbackTitle(e.target.value)}
            placeholder="Fallback Topic Title (only needed if pasting a raw questions array)"
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-800 outline-none focus:bg-white focus:border-blue-500"
          />
        </div>

        {/* File Picker + Paste JSON Area */}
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs transition-colors"
              >
                <Upload className="h-3.5 w-3.5 text-sky-300" />
                Choose .json File
              </button>
              {uploadedFileName && (
                <span className="text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg">
                  {uploadedFileName}
                </span>
              )}
            </div>

            {jsonText && (
              <button
                type="button"
                onClick={() => {
                  setJsonText('');
                  setUploadedFileName('');
                  setStatusBanner(null);
                }}
                className="text-xs font-bold text-rose-600 hover:underline"
              >
                Clear JSON Box
              </button>
            )}
          </div>

          <textarea
            rows={10}
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              if (statusBanner) setStatusBanner(null);
            }}
            placeholder='Paste your Practice MCQ JSON here (single topic object, array of topics, or array of questions)...'
            className="w-full rounded-xl border border-gray-300 bg-slate-50 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 p-3.5 font-mono text-xs text-gray-900 outline-none transition-all"
          />
        </div>

        {/* Live Validation Feedback */}
        {validation.error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{validation.error}</span>
          </div>
        )}

        {validation.topics && validation.topics.length > 0 && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Ready to Publish: {validation.topics.length} Topic(s) • {previewQuestionTotal} MCQs Validated
              </p>
              <span className="text-[11px] font-bold text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                Mode: {mergeMode === 'replace' ? 'Replace Topic' : 'Append & Merge'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {validation.topics.map((t) => (
                <div
                  key={`${t.classId}-${t.id}`}
                  className="bg-white rounded-xl border border-emerald-200/80 p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-gray-900 truncate">{t.title}</span>
                    <span className="shrink-0 font-mono text-[10.5px] font-extrabold px-2 py-0.5 rounded bg-blue-50 text-blue-800">
                      {getClassLabel(t.classId)} • {t.questions.length} Qs
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-mono truncate">
                    ID: {t.id} • Board: {t.board} • Order: #{t.order}
                  </p>
                  <p className="text-[11px] text-gray-600 truncate">
                    Q1: {t.questions[0]?.question}
                  </p>
                </div>
              ))}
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
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
            )}
            <span>{statusBanner.text}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            disabled={publishing || !validation.topics}
            onClick={handlePublish}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold shadow-sm transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
          >
            {publishing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> Publishing to Firestore...
              </>
            ) : (
              <>
                <Database className="h-4 w-4" /> Publish to Practice Arena
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live Cloud Topics Directory */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-700" />
            <div>
              <h3 className="text-base font-extrabold text-gray-900">
                Uploaded Cloud Practice Topics ({filteredCloudDocs.length})
              </h3>
              <p className="text-xs text-gray-500">
                Stored in Firestore (<code>practice_mcq_banks</code>) and auto-merged with built-in code MCQs.
              </p>
            </div>
          </div>

          <select
            value={filterClassId}
            onChange={(e) => setFilterClassId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs font-extrabold text-gray-800 outline-none"
          >
            <option value="all">All Classes ({cloudDocs.length})</option>
            {PORTAL_CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label} ({cloudDocs.filter((d) => d.classId === c.id).length})
              </option>
            ))}
          </select>
        </div>

        {loadingCloud ? (
          <p className="text-xs font-bold text-gray-500 py-8 text-center">
            Loading uploaded practice topics...
          </p>
        ) : filteredCloudDocs.length === 0 ? (
          <div className="py-10 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200 space-y-1.5">
            <p className="text-sm font-extrabold text-gray-700">
              No cloud-uploaded MCQ topics for this filter yet
            </p>
            <p className="text-xs text-gray-500">
              Upload a JSON file above to publish topics directly to the Practice MCQs tab without deploying code.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredCloudDocs.map((item) => {
              const isPublished = item.published !== false;
              const isExpanded = expandedDocId === item._docId;
              const isBusy = busyDocId === item._docId;
              const qList = Array.isArray(item.questions) ? item.questions : [];

              return (
                <div
                  key={item._docId}
                  className={`rounded-2xl border p-4 transition-all ${
                    isPublished
                      ? 'bg-white border-gray-200'
                      : 'bg-gray-50 border-gray-200 opacity-80'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-800 text-[10.5px] font-extrabold">
                          {getClassLabel(item.classId)}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10.5px] font-bold">
                          {item.board || 'All'} Boards
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-extrabold ${
                            isPublished
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {isPublished ? 'Live' : 'Hidden'}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-gray-500">
                          {qList.length} MCQs • #{item.order ?? 50}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base font-extrabold text-gray-900">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-gray-600">{item.description}</p>
                      )}
                      <p className="text-[10.5px] font-mono text-gray-400">
                        ID: {item.topicId || item.id}
                        {item.updatedAt
                          ? ` • Updated ${new Date(item.updatedAt).toLocaleString('en-IN')}`
                          : ''}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedDocId(isExpanded ? null : item._docId)
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-gray-700"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" /> Hide Qs
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" /> Preview
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleLoadIntoEditor(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-xs font-bold text-blue-800"
                        title="Load JSON into editor above to update"
                      >
                        <Edit3 className="h-3.5 w-3.5" /> Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadJson(item)}
                        className="p-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-600"
                        title="Download JSON backup"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleTogglePublished(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 disabled:opacity-40"
                        title={isPublished ? 'Hide from students' : 'Make visible to students'}
                      >
                        {isPublished ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5 text-amber-600" /> Hide
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5 text-emerald-600" /> Publish
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDeleteTopic(item)}
                        className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 disabled:opacity-40"
                        title="Delete topic permanently"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-3 border-t border-gray-100 max-h-80 overflow-y-auto space-y-2.5 pr-1">
                      {qList.map((q, idx) => (
                        <div
                          key={q.id || idx}
                          className="p-3 rounded-xl bg-slate-50 border border-gray-200 text-xs space-y-1.5"
                        >
                          <p className="font-bold text-gray-900">
                            <span className="font-mono text-blue-700 mr-1.5">
                              Q{idx + 1} ({q.id}):
                            </span>
                            {q.question}
                          </p>
                          {q.code && (
                            <pre className="p-2 rounded-lg bg-slate-900 text-sky-200 font-mono text-[11px] overflow-x-auto">
                              {q.code}
                            </pre>
                          )}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                            {(q.options || []).map((opt, oi) => (
                              <div
                                key={oi}
                                className={`px-2 py-1 rounded-md font-medium ${
                                  oi === q.correctIndex
                                    ? 'bg-emerald-100 text-emerald-900 font-bold border border-emerald-300'
                                    : 'bg-white text-gray-600 border border-gray-200'
                                }`}
                              >
                                ({String.fromCharCode(65 + oi)}) {opt}
                              </div>
                            ))}
                          </div>
                          {q.explanation && (
                            <p className="text-[11px] text-gray-600">
                              <strong>Explanation:</strong> {q.explanation}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortalPracticeMcqManager;
