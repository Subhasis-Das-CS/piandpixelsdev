import React, { useState, useEffect, useMemo } from 'react';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../../firebase';
import {
  PORTAL_CLASSES,
  getAvatarById,
  getTopicsForClass,
} from '../../data/portalConfig';
import {
  Users,
  FileSpreadsheet,
  Video,
  MessageSquareWarning,
  Download,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  Send,
  RefreshCw,
  Sparkles,
  ExternalLink,
  Search,
  ClipboardPaste,
  Copy,
  Check,
  X,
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

const PortalAdminCenter = () => {
  const [subTab, setSubTab] = useState('students'); // 'students' | 'tests' | 'content' | 'support'
  const [loading, setLoading] = useState(true);

  const [students, setStudents] = useState([]);
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [contents, setContents] = useState([]);
  const [tickets, setTickets] = useState([]);

  // Student filters
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState('all');

  // Test Builder state
  const [testTitle, setTestTitle] = useState('');
  const [testDesc, setTestDesc] = useState('');
  const [testClassId, setTestClassId] = useState('class-10');
  const [testDuration, setTestDuration] = useState(20);
  const [testQuestions, setTestQuestions] = useState([]);
  const [autoPickTopicId, setAutoPickTopicId] = useState('all');
  const [autoPickCount, setAutoPickCount] = useState(15);

  // Bulk Paste (AI JSON) state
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
  const [selectedTestForResults, setSelectedTestForResults] = useState(null);

  // Content Publisher state
  const [contentForm, setContentForm] = useState({
    title: '',
    type: 'video',
    classId: 'class-10',
    topicTag: '',
    url: '',
    description: '',
  });
  const [savingContent, setSavingContent] = useState(false);

  // Support ticket reply drafts
  const [replyDrafts, setReplyDrafts] = useState({});
  const [ticketFilter, setTicketFilter] = useState('all');

  const loadAllAdminData = async () => {
    if (!db) return;
    setLoading(true);
    try {
      const [usersSnap, pubSnap, testsSnap, attSnap, contSnap, tickSnap] = await Promise.all([
        getDocs(collection(db, 'users')),
        getDocs(collection(db, 'public_profiles')),
        getDocs(collection(db, 'digital_tests')),
        getDocs(collection(db, 'test_attempts')),
        getDocs(collection(db, 'portal_content')),
        getDocs(collection(db, 'support_tickets')),
      ]);

      const pubMap = {};
      pubSnap.docs.forEach((d) => {
        pubMap[d.id] = d.data();
      });

      const mergedStudents = usersSnap.docs
        .map((d) => {
          const u = d.data();
          const p = pubMap[d.id] || {};
          return {
            id: d.id,
            ...u,
            xp: p.xp || 0,
            level: p.level || 1,
            totalSolved: p.totalSolved || 0,
            accuracy: p.accuracy || 0,
            firstTryAccuracy: p.firstTryAccuracy || 0,
          };
        })
        .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

      setStudents(mergedStudents);
      setTests(
        testsSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
      );
      setAttempts(
        attSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''))
      );
      setContents(
        contSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
      );
      setTickets(
        tickSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
      );
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const getClassLabel = (cid) =>
    cid === 'all'
      ? 'All Classes'
      : PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  const availableTopicsForTestClass = useMemo(
    () => getTopicsForClass(testClassId),
    [testClassId]
  );

  // Filtered students
  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      if (studentClassFilter !== 'all' && s.classId !== studentClassFilter) return false;
      if (
        q &&
        !(s.name || '').toLowerCase().includes(q) &&
        !(s.email || '').toLowerCase().includes(q) &&
        !(s.phone || '').includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [students, studentSearch, studentClassFilter]);

  const exportStudentsCsv = () => {
    const headers = ['Name', 'Phone', 'Email', 'Class', 'Board', 'Solved', 'Accuracy%', '1stTry%', 'Level', 'XP', 'Streak'];
    const rows = filteredStudents.map((s) => [
      `"${(s.name || '').replace(/"/g, '""')}"`,
      `"${s.phone || ''}"`,
      `"${s.email || ''}"`,
      getClassLabel(s.classId),
      s.board || '',
      s.totalSolved || 0,
      s.accuracy || 0,
      s.firstTryAccuracy || 0,
      s.level || 1,
      s.xp || 0,
      s.streak || 1,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pi-pixels-students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Auto-pick random questions from the class (or selected topic) MCQ bank with duplicate protection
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
      alert(`No remaining unique MCQs found for this selection.`);
      return;
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, Number(autoPickCount) || 10);
    setTestQuestions((prev) => [...prev, ...picked]);
  };

  // Bulk Paste / AI JSON Importer
  const handleImportBulkJson = (mode = 'replace') => {
    setBulkStatus({ type: '', text: '' });
    if (!bulkJson.trim()) {
      setBulkStatus({ type: 'error', text: 'Paste the JSON test block first.' });
      return;
    }

    try {
      // Automatically strip ```json ... ``` markdown fences if copied directly from chat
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

        if (!qText || opts.length < 2 || !Number.isInteger(cIdx) || cIdx < 0 || cIdx >= opts.length) {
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

      // If full test object provided, auto-fill metadata
      if (!Array.isArray(parsed)) {
        if (parsed.title) setTestTitle(String(parsed.title));
        if (parsed.description) setTestDesc(String(parsed.description));
        if (parsed.classId && (parsed.classId === 'all' || PORTAL_CLASSES.some((c) => c.id === parsed.classId))) {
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
      setTests((prev) => [{ id: ref.id, ...payload }, ...prev]);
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
    setTests((prev) => prev.map((item) => (item.id === t.id ? { ...item, published: next } : item)));
  };

  const handleDeleteTest = async (id) => {
    if (!window.confirm('Delete this digital test?')) return;
    await deleteDoc(doc(db, 'digital_tests', id));
    setTests((prev) => prev.filter((t) => t.id !== id));
  };

  const handlePublishContent = async (e) => {
    e.preventDefault();
    if (!contentForm.title.trim()) return;
    setSavingContent(true);
    const payload = {
      ...contentForm,
      title: contentForm.title.trim(),
      topicTag: contentForm.topicTag.trim(),
      url: contentForm.url.trim(),
      description: contentForm.description.trim(),
      createdAt: new Date().toISOString(),
    };
    try {
      const ref = await addDoc(collection(db, 'portal_content'), payload);
      setContents((prev) => [{ id: ref.id, ...payload }, ...prev]);
      setContentForm({ title: '', type: 'video', classId: 'class-10', topicTag: '', url: '', description: '' });
    } catch (err) {
      console.error('Content publish error:', err);
    } finally {
      setSavingContent(false);
    }
  };

  const handleDeleteContent = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    await deleteDoc(doc(db, 'portal_content', id));
    setContents((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateTicket = async (ticket, nextStatus) => {
    const replyText =
      replyDrafts[ticket.id] !== undefined ? replyDrafts[ticket.id] : ticket.adminReply || '';
    const updatedAt = new Date().toISOString();
    await updateDoc(doc(db, 'support_tickets', ticket.id), {
      status: nextStatus,
      adminReply: replyText,
      updatedAt,
    });
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticket.id ? { ...t, status: nextStatus, adminReply: replyText, updatedAt } : t
      )
    );
  };

  const openTicketCount = tickets.filter((t) => t.status !== 'resolved').length;

  return (
    <div className="space-y-6">
      {/* Top Admin Command Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
            Subhasis Sir • Admin Command Center
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
            Manage Students, Digital Tests, Videos &amp; Support
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#/admin"
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5"
          >
            Website Inquiries <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={loadAllAdminData}
            className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>
      </div>

      {/* 4 Sub-Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'students', label: `Students (${students.length})`, icon: Users },
          { id: 'tests', label: `Digital Tests (${tests.length})`, icon: FileSpreadsheet },
          { id: 'content', label: `Content & Videos (${contents.length})`, icon: Video },
          { id: 'support', label: `Support Inbox (${openTicketCount} Open)`, icon: MessageSquareWarning },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                active
                  ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: STUDENTS DIRECTORY & ANALYTICS                                 */}
      {/* ===================================================================== */}
      {subTab === 'students' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search name, phone, email..."
                  className="pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <select
                value={studentClassFilter}
                onChange={(e) => setStudentClassFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
              >
                <option value="all">All Classes</option>
                {PORTAL_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={exportStudentsCsv}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV ({filteredStudents.length})
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-sm">
              <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left">Student</th>
                  <th className="px-4 py-3 text-left">Contact (Private)</th>
                  <th className="px-4 py-3 text-left">Class / Board</th>
                  <th className="px-4 py-3 text-center">Solved</th>
                  <th className="px-4 py-3 text-center">1st-Try Acc</th>
                  <th className="px-4 py-3 text-center">Level / XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudents.map((s) => {
                  const av = getAvatarById(s.avatarId);
                  return (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className={`h-8 w-8 rounded-lg bg-gradient-to-br ${av.bg} flex items-center justify-center text-base`}>
                            {av.emoji}
                          </span>
                          <span className="font-bold text-gray-900">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <p className="font-bold text-gray-800">{s.phone}</p>
                        <p className="text-gray-500">{s.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-gray-700">
                        {getClassLabel(s.classId)} ({s.board})
                      </td>
                      <td className="px-4 py-3 text-center font-bold">{s.totalSolved}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs">
                          {s.firstTryAccuracy}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-xs font-bold text-blue-900">
                        Lv.{s.level} ({s.xp} XP)
                      </td>
                    </tr>
                  );
                })}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-sm text-gray-500">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: DIGITAL TESTS BUILDER & SCOREBOARDS                            */}
      {/* ===================================================================== */}
      {subTab === 'tests' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Create Test Form */}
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

            {/* Test Metadata Fields */}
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

            {/* METHOD 2: QUICK-FILL FROM EXISTING MCQ BANK */}
            <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-2.5">
              <div className="text-xs text-blue-900">
                <p className="font-extrabold flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" /> Quick-Fill From {getClassLabel(testClassId)} MCQ Bank
                </p>
                <p className="text-blue-700">Randomly pick unique questions from all topics or a specific chapter.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={autoPickTopicId}
                  onChange={(e) => setAutoPickTopicId(e.target.value)}
                  className="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-lg border border-blue-300 text-xs font-bold bg-white"
                >
                  <option value="all">All Topics ({availableTopicsForTestClass.reduce((sum, t) => sum + t.questions.length, 0)} Qs)</option>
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

            {/* METHOD 3: ADD SINGLE CUSTOM QUESTION */}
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

            {/* DRAFT QUESTION PREVIEW LIST (REMOVABLE) */}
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
                        onClick={() =>
                          setTestQuestions((prev) => prev.filter((_, i) => i !== idx))
                        }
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

          {/* Existing Tests & Scoreboards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
              <h3 className="text-base font-extrabold text-gray-900">
                Published Tests ({tests.length})
              </h3>
              {tests.length === 0 ? (
                <p className="text-xs text-gray-500">No digital tests created yet.</p>
              ) : (
                tests.map((t) => {
                  const testAtts = attempts.filter((a) => a.testId === t.id);
                  return (
                    <div
                      key={t.id}
                      className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-extrabold text-gray-900">{t.title}</p>
                          <p className="text-xs text-gray-500">
                            {getClassLabel(t.classId)} • {t.questions?.length || 0} Qs • {t.durationMinutes}m •{' '}
                            <span className="font-bold text-blue-700">{testAtts.length} attempt(s)</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleToggleTestPublish(t)}
                            className="p-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-blue-700"
                            title={t.published ? 'Hide test' : 'Publish test'}
                          >
                            {t.published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTest(t.id)}
                            className="p-1.5 rounded-lg bg-white border border-gray-200 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedTestForResults(t)}
                        className="text-xs font-bold text-blue-700 hover:underline"
                      >
                        View Student Scoreboard ({testAtts.length}) →
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Scoreboard Panel */}
            {selectedTestForResults && (
              <div className="bg-white rounded-2xl border border-blue-200 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-blue-900">
                    Results: {selectedTestForResults.title}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setSelectedTestForResults(null)}
                    className="text-xs text-gray-500 hover:text-gray-800"
                  >
                    Close
                  </button>
                </div>
                {attempts.filter((a) => a.testId === selectedTestForResults.id).length === 0 ? (
                  <p className="text-xs text-gray-500">No students have submitted this test yet.</p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {attempts
                      .filter((a) => a.testId === selectedTestForResults.id)
                      .sort((a, b) => b.percentage - a.percentage)
                      .map((att) => (
                        <div
                          key={att.id}
                          className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between text-xs"
                        >
                          <div>
                            <p className="font-bold text-gray-900">{att.studentName}</p>
                            <p className="text-[11px] text-gray-500">
                              {att.correct}/{att.totalQuestions} • Tab Switches: {att.tabSwitches || 0}
                            </p>
                          </div>
                          <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            {att.percentage}%
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: CONTENT & VIDEOS MANAGER                                       */}
      {/* ===================================================================== */}
      {subTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handlePublishContent}
            className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3.5"
          >
            <h3 className="text-base font-extrabold text-gray-900">
              Publish Video, PDF or Announcement
            </h3>

            <input
              type="text"
              required
              value={contentForm.title}
              onChange={(e) => setContentForm({ ...contentForm, title: e.target.value })}
              placeholder="Title (e.g. Lecture 1: Bubble Sort Dry Run)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium"
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={contentForm.type}
                onChange={(e) => setContentForm({ ...contentForm, type: e.target.value })}
                className="px-3 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
              >
                <option value="video">Video Lesson (YouTube / Drive)</option>
                <option value="pdf">PDF / Worksheet Link</option>
                <option value="announcement">Announcement / Notice</option>
              </select>

              <select
                value={contentForm.classId}
                onChange={(e) => setContentForm({ ...contentForm, classId: e.target.value })}
                className="px-3 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
              >
                {PORTAL_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
                <option value="all">All Classes</option>
              </select>
            </div>

            <input
              type="text"
              value={contentForm.topicTag}
              onChange={(e) => setContentForm({ ...contentForm, topicTag: e.target.value })}
              placeholder="Chapter / Topic Tag (e.g. Arrays, K-Maps)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />

            <input
              type="url"
              value={contentForm.url}
              onChange={(e) => setContentForm({ ...contentForm, url: e.target.value })}
              placeholder="Video URL (YouTube / Google Drive) or PDF link"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />

            <textarea
              rows="3"
              value={contentForm.description}
              onChange={(e) => setContentForm({ ...contentForm, description: e.target.value })}
              placeholder="Short description or notice details..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm resize-none"
            />

            <button
              type="submit"
              disabled={savingContent}
              className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-sm disabled:opacity-60"
            >
              {savingContent ? 'Publishing...' : 'Publish to Student Portal'}
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
            <h3 className="text-base font-extrabold text-gray-900">
              Published Resources ({contents.length})
            </h3>
            {contents.length === 0 ? (
              <p className="text-xs text-gray-500">No resources published yet.</p>
            ) : (
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {contents.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-extrabold uppercase text-blue-700">
                        {c.type} • {getClassLabel(c.classId)}
                      </span>
                      <p className="text-sm font-bold text-gray-900 truncate">{c.title}</p>
                      {c.url && (
                        <p className="text-[11px] text-gray-500 truncate">{c.url}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteContent(c.id)}
                      className="p-1.5 rounded-lg bg-white border border-gray-200 text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: SUPPORT & COMPLAINTS INBOX                                     */}
      {/* ===================================================================== */}
      {subTab === 'support' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-gray-900">
              Student Complaints, Flags &amp; Requests ({tickets.length})
            </h3>
            <select
              value={ticketFilter}
              onChange={(e) => setTicketFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-bold bg-white"
            >
              <option value="all">All Tickets</option>
              <option value="open">Open Only</option>
              <option value="in_review">In Review</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="space-y-3">
            {tickets
              .filter((t) => ticketFilter === 'all' || t.status === ticketFilter)
              .map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-2xl border border-gray-200 bg-gray-50 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase text-blue-700">
                        {t.category?.replace('_', ' ')} • {t.studentName} ({t.classLabel})
                      </span>
                      <p className="text-sm font-extrabold text-gray-900">{t.subject}</p>
                    </div>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                        t.status === 'resolved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {(t.status || 'open').replace('_', ' ')}
                    </span>
                  </div>

                  <p className="text-xs text-gray-700 whitespace-pre-wrap">{t.message}</p>

                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <input
                      type="text"
                      value={
                        replyDrafts[t.id] !== undefined ? replyDrafts[t.id] : t.adminReply || ''
                      }
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))
                      }
                      placeholder="Write a reply to the student..."
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => handleUpdateTicket(t, 'in_review')}
                      className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center justify-center gap-1"
                    >
                      <Send className="h-3.5 w-3.5" /> Reply / Review
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateTicket(t, 'resolved')}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Mark Resolved
                    </button>
                  </div>
                </div>
              ))}
            {tickets.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-8">No support tickets yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalAdminCenter;