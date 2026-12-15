import React, { useState, useMemo } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../../firebase';
import { PORTAL_CLASSES, getTopicsForClass } from '../../../data/portalConfig';
import {
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Sparkles,
  ClipboardPaste,
  Copy,
  Check,
  X,
  BarChart3,
} from 'lucide-react';

const SAMPLE_AI_JSON_TEMPLATE = `{
  "title": "Unit Test 1 — Java Arrays",
  "classId": "class-10",
  "durationMinutes": 20,
  "description": "Covers 1D arrays, linear search, and bubble sort.",
  "questions": [
    {
      "question": "What is the index of the last element in an array of length 10?",
      "options": ["10", "9", "8", "0"],
      "correctIndex": 1,
      "explanation": "Java arrays are 0-indexed, so the last index is length - 1 = 9."
    }
  ]
}`;

const LETTER_TO_INDEX = { A: 0, B: 1, C: 2, D: 3 };

const AdminTestBuilder = ({
  tests,
  attempts,
  onTestsChange,
  onInspectTestResults,
}) => {
  const [testTitle, setTestTitle] = useState('');
  const [testDesc, setTestDesc] = useState('');
  const [testClassId, setTestClassId] = useState('class-10');
  const [testDuration, setTestDuration] = useState(20);
  const [testQuestions, setTestQuestions] = useState([]);
  const [autoPickTopicId, setAutoPickTopicId] = useState('all');
  const [autoPickCount, setAutoPickCount] = useState(15);

  const [bulkJson, setBulkJson] = useState('');
  const [bulkStatus, setBulkStatus] = useState({ type: '', text: '' });
  const [copiedFormat, setCopiedFormat] = useState(false);

  const [customQ, setCustomQ] = useState({
    question: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctIndex: 0,
    explanation: '',
  });
  const [savingTest, setSavingTest] = useState(false);

  const getClassLabel = (cid) =>
    cid === 'all'
      ? 'All Classes'
      : PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  const availableTopicsForTestClass = useMemo(
    () => getTopicsForClass(testClassId),
    [testClassId]
  );

  // Quick-Fill from Class MCQ Bank with duplicate protection
  const handleAutoPickFromBank = () => {
    const topics =
      autoPickTopicId === 'all'
        ? availableTopicsForTestClass
        : availableTopicsForTestClass.filter((t) => t.id === autoPickTopicId);

    const existingTexts = new Set(testQuestions.map((q) => q.question.trim()));
    const pool = topics
      .flatMap((t) =>
        t.questions.map((q) => ({
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation || '',
        }))
      )
      .filter((q) => !existingTexts.has(q.question.trim()));

    if (pool.length === 0) {
      alert('No remaining unique MCQs found for this selection.');
      return;
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, Number(autoPickCount) || 10);
    setTestQuestions((prev) => [...prev, ...picked]);
  };

  // Bulk Paste / AI JSON Importer (100% preserved)
  const handleImportBulkJson = (mode = 'replace') => {
    setBulkStatus({ type: '', text: '' });
    if (!bulkJson.trim()) {
      setBulkStatus({ type: 'error', text: 'Paste the JSON test block first.' });
      return;
    }

    try {
      const cleaned = bulkJson
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();

      const parsed = JSON.parse(cleaned);
      const rawQuestions = Array.isArray(parsed) ? parsed : parsed?.questions;

      if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
        setBulkStatus({
          type: 'error',
          text: 'Valid JSON, but no "questions" array found.',
        });
        return;
      }

      const normalized = [];
      for (let i = 0; i < rawQuestions.length; i++) {
        const item = rawQuestions[i];
        const qText = String(item?.question || '').trim();
        const opts = Array.isArray(item?.options)
          ? item.options.map((o) => String(o).trim()).filter(Boolean)
          : [];

        let cIdx = item?.correctIndex;
        if (typeof cIdx === 'string') {
          const upper = cIdx.trim().toUpperCase();
          cIdx = LETTER_TO_INDEX[upper] !== undefined ? LETTER_TO_INDEX[upper] : Number(upper);
        } else if (cIdx === undefined && typeof item?.answer === 'string') {
          cIdx = LETTER_TO_INDEX[item.answer.trim().toUpperCase()];
        }

        if (
          !qText ||
          opts.length < 2 ||
          !Number.isInteger(cIdx) ||
          cIdx < 0 ||
          cIdx >= opts.length
        ) {
          setBulkStatus({
            type: 'error',
            text: `Question #${i + 1} is invalid. Ensure it has "question", at least 2 "options", and a valid "correctIndex" (0–3).`,
          });
          return;
        }

        normalized.push({
          question: qText,
          options: opts,
          correctIndex: cIdx,
          explanation: String(item?.explanation || '').trim(),
        });
      }

      if (!Array.isArray(parsed)) {
        if (parsed.title) setTestTitle(String(parsed.title));
        if (parsed.description) setTestDesc(String(parsed.description));
        if (
          parsed.classId &&
          (parsed.classId === 'all' || PORTAL_CLASSES.some((c) => c.id === parsed.classId))
        ) {
          setTestClassId(parsed.classId);
        }
        if (parsed.durationMinutes) setTestDuration(Number(parsed.durationMinutes) || 20);
      }

      if (mode === 'replace') {
        setTestQuestions(normalized);
      } else {
        setTestQuestions((prev) => [...prev, ...normalized]);
      }

      setBulkJson('');
      setBulkStatus({
        type: 'success',
        text: `Imported ${normalized.length} question(s) successfully! Review below and click "Publish Digital Test".`,
      });
    } catch (err) {
      setBulkStatus({
        type: 'error',
        text: `Invalid JSON format: ${err.message}`,
      });
    }
  };

  const handleCopyPromptTemplate = () => {
    const promptText = `Generate 15 MCQs for [CLASS & TOPIC] strictly in this JSON format for Pi & Pixels Digital Test:\n\n${SAMPLE_AI_JSON_TEMPLATE}`;
    navigator.clipboard.writeText(promptText);
    setCopiedFormat(true);
    setTimeout(() => setCopiedFormat(false), 1800);
  };

  const handleAddCustomQuestion = () => {
    if (!customQ.question.trim() || !customQ.optA.trim() || !customQ.optB.trim()) {
      alert('Please enter the question and at least Options A and B.');
      return;
    }
    const options = [customQ.optA, customQ.optB, customQ.optC, customQ.optD].map((o) => o.trim());
    setTestQuestions((prev) => [
      ...prev,
      {
        question: customQ.question.trim(),
        options,
        correctIndex: Number(customQ.correctIndex),
        explanation: customQ.explanation.trim(),
      },
    ]);
    setCustomQ({
      question: '',
      optA: '',
      optB: '',
      optC: '',
      optD: '',
      correctIndex: 0,
      explanation: '',
    });
  };

  const handleCreateTest = async (e) => {
    e.preventDefault();
    if (!testTitle.trim() || testQuestions.length === 0) {
      alert('Enter a test title and add at least 1 question.');
      return;
    }
    setSavingTest(true);
    const payload = {
      title: testTitle.trim(),
      description: testDesc.trim(),
      classId: testClassId,
      durationMinutes: Number(testDuration) || 20,
      questions: testQuestions,
      published: true,
      createdAt: new Date().toISOString(),
    };
    try {
      const ref = await addDoc(collection(db, 'digital_tests'), payload);
      onTestsChange((prev) => [{ id: ref.id, ...payload }, ...prev]);
      setTestTitle('');
      setTestDesc('');
      setTestQuestions([]);
      setBulkStatus({ type: '', text: '' });
      alert('Digital test published!');
    } catch (err) {
      console.error('Create test error:', err);
      alert('Could not save test.');
    } finally {
      setSavingTest(false);
    }
  };

  const handleToggleTestPublish = async (t) => {
    const next = !t.published;
    await updateDoc(doc(db, 'digital_tests', t.id), { published: next });
    onTestsChange((prev) =>
      prev.map((item) => (item.id === t.id ? { ...item, published: next } : item))
    );
  };

  const handleDeleteTest = async (id) => {
    if (!window.confirm('Delete this digital test? Existing attempts will stay archived.')) return;
    await deleteDoc(doc(db, 'digital_tests', id));
    onTestsChange((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCreateTest}
        className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4"
      >
        <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Plus className="h-4 w-4 text-blue-700" /> Create New Digital Test
        </h3>

        {/* METHOD 1: BULK PASTE FROM AI (JSON) */}
        <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-indigo-950 flex items-center gap-1.5">
                <ClipboardPaste className="h-4 w-4 text-indigo-700" />
                Bulk Paste Test / Questions (AI JSON Format)
              </p>
              <p className="text-[11px] text-indigo-800">
                Ask Gemini for test JSON, paste it below, and auto-fill the entire test in 1 click.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyPromptTemplate}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-[11px] font-bold"
            >
              {copiedFormat ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied Prompt!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy AI Prompt Format
                </>
              )}
            </button>
          </div>

          <textarea
            rows="4"
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            placeholder='Paste JSON here (full test object { "title": "...", "questions": [...] } OR just a [ ... ] questions array)'
            className="w-full px-3 py-2 rounded-xl border border-indigo-200 bg-white font-mono text-xs outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {bulkStatus.text && (
            <p
              className={`text-xs font-bold px-3 py-2 rounded-lg border ${
                bulkStatus.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {bulkStatus.text}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleImportBulkJson('replace')}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold"
            >
              Parse &amp; Fill New Test
            </button>
            <button
              type="button"
              onClick={() => handleImportBulkJson('append')}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-indigo-100 text-indigo-800 border border-indigo-300 text-xs font-bold"
            >
              + Append Questions Only
            </button>
          </div>
        </div>

        {/* Test Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={testTitle}
            onChange={(e) => setTestTitle(e.target.value)}
            placeholder="Test Title (e.g. Unit Test 1 — Java Arrays)"
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-600"
          />
          <select
            value={testClassId}
            onChange={(e) => {
              setTestClassId(e.target.value);
              setAutoPickTopicId('all');
            }}
            className="px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
          >
            {PORTAL_CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
            <option value="all">All Classes</option>
          </select>
          <input
            type="number"
            min="5"
            max="180"
            value={testDuration}
            onChange={(e) => setTestDuration(e.target.value)}
            placeholder="Duration (minutes)"
            className="px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
          />
          <input
            type="text"
            value={testDesc}
            onChange={(e) => setTestDesc(e.target.value)}
            placeholder="Short instructions / syllabus (optional)"
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
          />
        </div>

        {/* METHOD 2: QUICK-FILL FROM MCQ BANK */}
        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-2.5">
          <div className="text-xs text-blue-900">
            <p className="font-extrabold flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" /> Quick-Fill From {getClassLabel(testClassId)} MCQ Bank
            </p>
            <p className="text-blue-700">
              Randomly pick unique questions from all topics or a specific chapter.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={autoPickTopicId}
              onChange={(e) => setAutoPickTopicId(e.target.value)}
              className="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-lg border border-blue-300 text-xs font-bold bg-white"
            >
              <option value="all">
                All Topics (
                {availableTopicsForTestClass.reduce((sum, t) => sum + t.questions.length, 0)} Qs)
              </option>
              {availableTopicsForTestClass.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.questions.length} Qs)
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              max="50"
              value={autoPickCount}
              onChange={(e) => setAutoPickCount(e.target.value)}
              className="w-16 px-2 py-1.5 rounded-lg border border-blue-300 text-xs font-bold text-center bg-white"
            />
            <button
              type="button"
              onClick={handleAutoPickFromBank}
              className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
            >
              + Add Random Qs
            </button>
          </div>
        </div>

        {/* METHOD 3: SINGLE CUSTOM QUESTION */}
        <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 space-y-2.5">
          <p className="text-xs font-extrabold text-gray-700 uppercase">
            Or Add Single Custom Question
          </p>
          <textarea
            rows="2"
            value={customQ.question}
            onChange={(e) => setCustomQ({ ...customQ, question: e.target.value })}
            placeholder="Enter question text (use new lines for code snippets)..."
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs bg-white"
          />
          <div className="grid grid-cols-2 gap-2">
            {['optA', 'optB', 'optC', 'optD'].map((k, idx) => (
              <input
                key={k}
                type="text"
                value={customQ[k]}
                onChange={(e) => setCustomQ({ ...customQ, [k]: e.target.value })}
                placeholder={`Option ${['A', 'B', 'C', 'D'][idx]}`}
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={customQ.correctIndex}
              onChange={(e) => setCustomQ({ ...customQ, correctIndex: Number(e.target.value) })}
              className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
            >
              <option value={0}>Correct: A</option>
              <option value={1}>Correct: B</option>
              <option value={2}>Correct: C</option>
              <option value={3}>Correct: D</option>
            </select>
            <input
              type="text"
              value={customQ.explanation}
              onChange={(e) => setCustomQ({ ...customQ, explanation: e.target.value })}
              placeholder="Explanation (optional)"
              className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
            />
            <button
              type="button"
              onClick={handleAddCustomQuestion}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              + Add Q
            </button>
          </div>
        </div>

        {/* DRAFT PREVIEW */}
        {testQuestions.length > 0 && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs text-emerald-900 font-extrabold">
              <span>Draft Test Preview ({testQuestions.length} Questions Ready)</span>
              <button
                type="button"
                onClick={() => setTestQuestions([])}
                className="text-rose-600 hover:underline"
              >
                Clear All
              </button>
            </div>
            <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
              {testQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 bg-white px-3 py-2 rounded-lg border border-emerald-100 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 truncate">
                      Q{idx + 1}. {q.question.split('\n')[0]}
                    </p>
                    <p className="text-[11px] text-emerald-700 font-semibold">
                      Ans: ({['A', 'B', 'C', 'D'][q.correctIndex]}) {q.options[q.correctIndex]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTestQuestions((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-1 rounded hover:bg-rose-50 text-gray-400 hover:text-rose-600 shrink-0"
                    title="Remove question"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={savingTest}
          className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-sm disabled:opacity-60"
        >
          {savingTest ? 'Publishing Test...' : 'Publish Digital Test'}
        </button>
      </form>

      {/* Published Tests List */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
        <h3 className="text-base font-extrabold text-gray-900">
          Published Tests ({tests.length})
        </h3>
        {tests.length === 0 ? (
          <p className="text-xs text-gray-500">No digital tests created yet.</p>
        ) : (
          <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
            {tests.map((t) => {
              const testAtts = attempts.filter((a) => a.testId === t.id);
              const avgPct =
                testAtts.length > 0
                  ? Math.round(
                      testAtts.reduce((sum, a) => sum + (a.percentage || 0), 0) / testAtts.length
                    )
                  : null;
              return (
                <div
                  key={t.id}
                  className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            t.published ? 'bg-emerald-500' : 'bg-gray-400'
                          }`}
                        />
                        <p className="text-sm font-extrabold text-gray-900 truncate">{t.title}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {getClassLabel(t.classId)} • {t.questions?.length || 0} Qs •{' '}
                        {t.durationMinutes}m •{' '}
                        <span className="font-bold text-blue-700">
                          {testAtts.length} attempt(s)
                        </span>
                        {avgPct !== null && (
                          <span className="font-bold text-emerald-700"> • Avg {avgPct}%</span>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleTestPublish(t)}
                        className="p-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-blue-700"
                        title={t.published ? 'Hide test from students' : 'Publish test'}
                      >
                        {t.published ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTest(t.id)}
                        className="p-1.5 rounded-lg bg-white border border-gray-200 text-rose-600 hover:bg-rose-50"
                        title="Delete test"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectTestResults(t.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                  >
                    <BarChart3 className="h-3.5 w-3.5" /> Live Submissions &amp; Question Difficulty →
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTestBuilder;