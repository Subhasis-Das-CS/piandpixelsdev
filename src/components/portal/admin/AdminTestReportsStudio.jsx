import React, { useState, useMemo, useEffect } from 'react';
import { collection, addDoc, deleteDoc, doc } from 'firebase/firestore';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { db } from '../../../firebase';
import {
  PORTAL_CLASSES,
  getTopicsForClass,
  computeStudentMetrics,
} from '../../../data/portalConfig';
import { mergeStaticAndCloudTopics } from '../../../utils/practiceMcqSync';
import AdminTestBuilder from './AdminTestBuilder';
import { openIndividualStudentPdf, openBatchAnalysisPdf } from './pdfReportGenerator';
import {
  Plus,
  BarChart3,
  FileText,
  Printer,
  Download,
  User,
  Users,
  AlertTriangle,
  Trash2,
  CheckSquare,
  Square,
  Save,
  History,
  Search,
} from 'lucide-react';

const BRACKET_META = [
  { key: '90+', label: '90–100%', min: 90, max: 100, color: '#059669' },
  { key: '75-89', label: '75–89%', min: 75, max: 89, color: '#2563eb' },
  { key: '60-74', label: '60–74%', min: 60, max: 74, color: '#d97706' },
  { key: '40-59', label: '40–59%', min: 40, max: 59, color: '#ea580c' },
  { key: '<40', label: '<40%', min: 0, max: 39, color: '#e11d48' },
];

const QUICK_INDIVIDUAL_NOTES = [
  'Strong conceptual clarity and disciplined exam accuracy. Keep up the momentum!',
  'Good progress overall. Focus on dry-running code snippets on paper to prevent small careless errors.',
  'Needs extra revision on Weak Zone chapters before the next unit test. Practice 15 MCQs daily.',
  'Noticeable improvement compared to earlier attempts — stay consistent with revision.',
];

const QUICK_BATCH_NOTES = [
  'Overall batch performance is strong. Focus next class on the top 3 missed questions listed above.',
  'Noticeable gap between top scorers and lower bracket — schedule a focused doubt-clearing session for <60% students.',
  'Students performed well on theory MCQs but lost marks on output dry-run questions. More live tracing needed.',
];

const computeMedian = (nums) => {
  if (!nums.length) return 0;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
};

const buildBrackets = (percents) =>
  BRACKET_META.map((b) => ({
    ...b,
    count: percents.filter((p) => p >= b.min && p <= b.max).length,
  }));

// Safely read a student's selected answer for question index `qIdx` from an attempt
const extractSelectedAnswer = (attempt, qIdx, questionObj) => {
  const ans = attempt?.answers;
  if (!ans) return null;
  if (Array.isArray(ans)) {
    const val = ans[qIdx];
    return typeof val === 'object' && val !== null ? val.selected : val;
  }
  if (typeof ans === 'object') {
    const byIdx = ans[qIdx] ?? ans[String(qIdx)];
    if (byIdx !== undefined) {
      return typeof byIdx === 'object' && byIdx !== null ? byIdx.selected : byIdx;
    }
    if (questionObj?.id && ans[questionObj.id] !== undefined) {
      const byId = ans[questionObj.id];
      return typeof byId === 'object' && byId !== null ? byId.selected : byId;
    }
  }
  return null;
};

const AdminTestReportsStudio = ({
  students,
  progressMap,
  cloudPracticeTopics = [],
  tests,
  attempts,
  savedReports = [],
  onTestsChange,
  onAttemptsChange,
  onSavedReportsChange,
}) => {
  const [innerTab, setInnerTab] = useState('builder'); // 'builder' | 'submissions' | 'pdf'

  // Live Submissions state
  const [inspectTestId, setInspectTestId] = useState(tests[0]?.id || '');
  const [subSearch, setSubSearch] = useState('');

  // PDF Studio state
  const [pdfMode, setPdfMode] = useState('individual'); // 'individual' | 'batch'
  const [pdfClassId, setPdfClassId] = useState('class-10');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedTestIds, setSelectedTestIds] = useState([]);
  const [reportTitle, setReportTitle] = useState('');
  const [includePractice, setIncludePractice] = useState(true);
  const [includeContact, setIncludeContact] = useState(false);
  const [teacherNotes, setTeacherNotes] = useState('');
  const [savingLog, setSavingLog] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (!inspectTestId && tests.length > 0) {
      setInspectTestId(tests[0].id);
    }
  }, [tests, inspectTestId]);

  const getClassLabel = (cid) =>
    cid === 'all'
      ? 'All Classes'
      : PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  // ===========================================================================
  // LIVE SUBMISSIONS & QUESTION DIFFICULTY COMPUTATION
  // ===========================================================================
  const inspectedTest = useMemo(
    () => tests.find((t) => t.id === inspectTestId) || null,
    [tests, inspectTestId]
  );

  const inspectedAttempts = useMemo(() => {
    if (!inspectedTest) return [];
    const q = subSearch.trim().toLowerCase();
    return attempts
      .filter((a) => a.testId === inspectedTest.id)
      .filter((a) => !q || (a.studentName || '').toLowerCase().includes(q))
      .sort((a, b) => (b.percentage || 0) - (a.percentage || 0));
  }, [attempts, inspectedTest, subSearch]);

  const inspectedStats = useMemo(() => {
    const allForTest = attempts.filter((a) => a.testId === inspectTestId);
    const pcts = allForTest.map((a) => Number(a.percentage) || 0);
    const avg = pcts.length ? Math.round(pcts.reduce((s, x) => s + x, 0) / pcts.length) : 0;
    const median = computeMedian(pcts);
    const highest = pcts.length ? Math.max(...pcts) : 0;
    const flaggedSwitches = allForTest.filter((a) => (a.tabSwitches || 0) > 0).length;
    return {
      count: allForTest.length,
      avg,
      median,
      highest,
      flaggedSwitches,
      brackets: buildBrackets(pcts),
    };
  }, [attempts, inspectTestId]);

  // Question-by-question miss-rate analysis for the inspected test
  const questionDifficulty = useMemo(() => {
    if (!inspectedTest || !Array.isArray(inspectedTest.questions)) return [];
    const allForTest = attempts.filter((a) => a.testId === inspectedTest.id);
    if (allForTest.length === 0) return [];

    let hasAnswerDetails = false;
    const rows = inspectedTest.questions.map((q, idx) => {
      let evaluated = 0;
      let missed = 0;
      allForTest.forEach((att) => {
        const picked = extractSelectedAnswer(att, idx, q);
        if (picked !== null && picked !== undefined) {
          hasAnswerDetails = true;
          evaluated++;
          if (Number(picked) !== Number(q.correctIndex)) missed++;
        }
      });
      const missRate = evaluated > 0 ? Math.round((missed / evaluated) * 100) : 0;
      return {
        qNum: idx + 1,
        question: q.question,
        correctOption: q.options?.[q.correctIndex] || `Option ${q.correctIndex + 1}`,
        evaluated,
        missed,
        missRate,
      };
    });

    return hasAnswerDetails ? rows.sort((a, b) => b.missRate - a.missRate) : [];
  }, [inspectedTest, attempts]);

  const handleDeleteAttempt = async (att) => {
    if (
      !window.confirm(
        `Delete test attempt by "${att.studentName}"? They will be able to retake the test.`
      )
    ) {
      return;
    }
    try {
      await deleteDoc(doc(db, 'test_attempts', att.id));
      onAttemptsChange((prev) => prev.filter((a) => a.id !== att.id));
    } catch (err) {
      console.error('Delete attempt error:', err);
      alert('Could not delete attempt.');
    }
  };

  // ===========================================================================
  // PDF STUDIO HELPERS & COMPUTATIONS
  // ===========================================================================
  const pdfClassStudents = useMemo(
    () =>
      students
        .filter((s) => pdfClassId === 'all' || s.classId === pdfClassId)
        .sort((a, b) => (a.name || '').localeCompare(b.name || '')),
    [students, pdfClassId]
  );

  const pdfClassTests = useMemo(
    () =>
      tests.filter(
        (t) => pdfClassId === 'all' || t.classId === pdfClassId || t.classId === 'all'
      ),
    [tests, pdfClassId]
  );

  // Keep selected student valid when switching class
  useEffect(() => {
    if (pdfMode === 'individual') {
      if (!pdfClassStudents.some((s) => s.id === selectedStudentId)) {
        setSelectedStudentId(pdfClassStudents[0]?.id || '');
      }
    }
  }, [pdfClassStudents, selectedStudentId, pdfMode]);

  const toggleTestSelection = (tid) => {
    setSelectedTestIds((prev) =>
      prev.includes(tid) ? prev.filter((id) => id !== tid) : [...prev, tid]
    );
  };

  const selectAllClassTests = () => {
    setSelectedTestIds(pdfClassTests.map((t) => t.id));
  };

  // Quick jump from Submissions table to Individual PDF
  const handleJumpToIndividualPdf = (att) => {
    const matchedStudent =
      students.find((s) => s.id === att.uid) ||
      students.find((s) => (s.name || '').toLowerCase() === (att.studentName || '').toLowerCase());
    if (matchedStudent) {
      setPdfClassId(matchedStudent.classId || 'all');
      setSelectedStudentId(matchedStudent.id);
    }
    setPdfMode('individual');
    setSelectedTestIds([att.testId]);
    const tObj = tests.find((t) => t.id === att.testId);
    setReportTitle(tObj ? `${tObj.title} — Evaluation` : 'Digital Test Evaluation');
    setInnerTab('pdf');
  };

  // Individual preview data (includes static + cloud-uploaded MCQ banks)
  const individualPreview = useMemo(() => {
    const student = students.find((s) => s.id === selectedStudentId);
    if (!student) return null;

    const chosenTests = tests.filter((t) => selectedTestIds.includes(t.id));
    const testRows = chosenTests
      .map((t) => {
        const studentAtts = attempts
          .filter((a) => a.testId === t.id && (a.uid === student.id || a.studentName === student.name))
          .sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));
        if (studentAtts.length === 0) return null;
        const att = studentAtts[0];
        const allForTest = attempts.filter((a) => a.testId === t.id);
        const batchAvg =
          allForTest.length > 0
            ? Math.round(
                allForTest.reduce((sum, x) => sum + (Number(x.percentage) || 0), 0) /
                  allForTest.length
              )
            : null;
        return {
          testId: t.id,
          title: t.title,
          date: att.submittedAt,
          correct: Number(att.correct) || 0,
          total: Number(att.totalQuestions) || t.questions?.length || 0,
          percentage: Number(att.percentage) || 0,
          batchAvg,
          tabSwitches: Number(att.tabSwitches) || 0,
        };
      })
      .filter(Boolean);

    const totalCorrect = testRows.reduce((s, r) => s + r.correct, 0);
    const totalQuestions = testRows.reduce((s, r) => s + r.total, 0);
    const avgPercent =
      testRows.length > 0
        ? Math.round(testRows.reduce((s, r) => s + r.percentage, 0) / testRows.length)
        : 0;
    const highestPercent =
      testRows.length > 0 ? Math.max(...testRows.map((r) => r.percentage)) : 0;
    const totalTabSwitches = testRows.reduce((s, r) => s + r.tabSwitches, 0);

    const prog = progressMap[student.id] || {};
    const answersMap = prog.answers || prog.answersMap || {};
    const staticTopics = getTopicsForClass(student.classId);
    const boardTopics = mergeStaticAndCloudTopics(
      staticTopics,
      cloudPracticeTopics,
      student.classId,
      student.board || '',
      { ignoreBoardFilter: !student.board }
    );
    const allClassTopics = mergeStaticAndCloudTopics(
      staticTopics,
      cloudPracticeTopics,
      student.classId,
      student.board || '',
      { ignoreBoardFilter: true }
    );
    const includedIds = new Set(boardTopics.map((t) => t.id));
    const extraAttemptedTopics = allClassTopics.filter(
      (t) =>
        !includedIds.has(t.id) &&
        (t.questions || []).some((q) => {
          const ans = answersMap[q.id];
          return ans && ans.selected !== null && ans.selected !== undefined;
        })
    );
    const topics = [...boardTopics, ...extraAttemptedTopics];
    const practiceMetrics = computeStudentMetrics(
      topics,
      answersMap,
      student.streak || 1
    );

    return {
      student,
      testRows,
      summary: {
        avgPercent,
        highestPercent,
        totalCorrect,
        totalQuestions,
        totalTabSwitches,
      },
      practiceMetrics,
    };
  }, [
    students,
    selectedStudentId,
    tests,
    selectedTestIds,
    attempts,
    progressMap,
    cloudPracticeTopics,
  ]);

  // Combined Batch preview data
  const batchPreview = useMemo(() => {
    const chosenTests = tests.filter((t) => selectedTestIds.includes(t.id));
    if (chosenTests.length === 0) return null;

    const testSummaries = chosenTests.map((t) => {
      const atts = attempts.filter((a) => a.testId === t.id);
      const avgPercent =
        atts.length > 0
          ? Math.round(atts.reduce((s, a) => s + (Number(a.percentage) || 0), 0) / atts.length)
          : 0;
      return {
        id: t.id,
        title: t.title,
        avgPercent,
        attemptCount: atts.length,
        questions: t.questions || [],
      };
    });

    // Collect every student who attempted at least 1 selected test (or belongs to the class and attempted)
    const studentBuckets = {};
    chosenTests.forEach((t) => {
      attempts
        .filter((a) => a.testId === t.id)
        .forEach((att) => {
          const key = att.uid || att.studentName;
          const matchedUser = students.find((s) => s.id === att.uid);
          if (pdfClassId !== 'all' && matchedUser && matchedUser.classId !== pdfClassId) return;

          if (!studentBuckets[key]) {
            studentBuckets[key] = {
              uid: att.uid || key,
              name: matchedUser?.name || att.studentName || 'Student',
              scoresByTest: {},
              tabSwitches: 0,
            };
          }
          // Keep latest attempt per test
          studentBuckets[key].scoresByTest[t.id] = {
            correct: Number(att.correct) || 0,
            total: Number(att.totalQuestions) || t.questions?.length || 0,
            percentage: Number(att.percentage) || 0,
          };
          studentBuckets[key].tabSwitches += Number(att.tabSwitches) || 0;
        });
    });

    const matrixRows = Object.values(studentBuckets)
      .map((entry) => {
        const taken = Object.values(entry.scoresByTest);
        const combinedAvg =
          taken.length > 0
            ? Math.round(taken.reduce((s, x) => s + x.percentage, 0) / taken.length)
            : 0;
        return {
          ...entry,
          testsTaken: taken.length,
          combinedAvg,
        };
      })
      .sort((a, b) => b.combinedAvg - a.combinedAvg)
      .map((r, idx) => ({ ...r, rank: idx + 1 }));

    const combinedPcts = matrixRows.map((r) => r.combinedAvg);
    const avgPercent = combinedPcts.length
      ? Math.round(combinedPcts.reduce((s, x) => s + x, 0) / combinedPcts.length)
      : 0;
    const medianPercent = computeMedian(combinedPcts);
    const highestPercent = combinedPcts.length ? Math.max(...combinedPcts) : 0;
    const lowestPercent = combinedPcts.length ? Math.min(...combinedPcts) : 0;
    const excellenceCount = combinedPcts.filter((p) => p >= 80).length;

    // Toughest questions across all selected tests
    const toughQuestions = [];
    chosenTests.forEach((t) => {
      const tAtts = attempts.filter((a) => a.testId === t.id);
      (t.questions || []).forEach((q, idx) => {
        let evalCount = 0;
        let missedBy = 0;
        tAtts.forEach((att) => {
          const picked = extractSelectedAnswer(att, idx, q);
          if (picked !== null && picked !== undefined) {
            evalCount++;
            if (Number(picked) !== Number(q.correctIndex)) missedBy++;
          }
        });
        if (evalCount > 0 && missedBy > 0) {
          toughQuestions.push({
            testTitle: t.title,
            qNum: idx + 1,
            question: q.question,
            missedBy,
            total: evalCount,
            missRate: Math.round((missedBy / evalCount) * 100),
          });
        }
      });
    });
    toughQuestions.sort((a, b) => b.missRate - a.missRate);

    // Optional weak Practice MCQ chapters for the class (static + cloud MCQ banks)
    const weakPracticeTopics = [];
    if (includePractice && pdfClassId !== 'all') {
      const classTopics = mergeStaticAndCloudTopics(
        getTopicsForClass(pdfClassId),
        cloudPracticeTopics,
        pdfClassId,
        '',
        { ignoreBoardFilter: true }
      );
      const classStu = students.filter((s) => s.classId === pdfClassId);
      classTopics.forEach((topic) => {
        let attemptedBy = 0;
        let firstSum = 0;
        let weakCount = 0;
        classStu.forEach((s) => {
          const prog = progressMap[s.id] || {};
          const m = computeStudentMetrics(
            [topic],
            prog.answers || prog.answersMap || {},
            s.streak || 1
          );
          const ts = m.topicStats[0];
          if (ts && ts.answered > 0) {
            attemptedBy++;
            firstSum += ts.firstTryAccuracy;
            if (ts.zone === 'weak') weakCount++;
          }
        });
        if (attemptedBy > 0 && (weakCount > 0 || Math.round(firstSum / attemptedBy) < 70)) {
          weakPracticeTopics.push({
            title: topic.shortTitle || topic.title,
            avgFirstTry: Math.round(firstSum / attemptedBy),
            weakCount,
          });
        }
      });
      weakPracticeTopics.sort((a, b) => a.avgFirstTry - b.avgFirstTry);
    }

    return {
      selectedTests: testSummaries,
      matrixRows,
      stats: {
        studentCount: matrixRows.length,
        avgPercent,
        medianPercent,
        highestPercent,
        lowestPercent,
        excellenceCount,
      },
      buckets: buildBrackets(combinedPcts),
      toughQuestions,
      weakPracticeTopics,
    };
  }, [
    tests,
    selectedTestIds,
    attempts,
    students,
    pdfClassId,
    includePractice,
    progressMap,
    cloudPracticeTopics,
  ]);

  const handleGeneratePdf = () => {
    if (pdfMode === 'individual') {
      if (!individualPreview) {
        alert('Select a student first.');
        return;
      }
      if (individualPreview.testRows.length === 0 && !includePractice) {
        alert(
          'This student has no attempts in the selected test(s). Pick test(s) they attempted or enable "Include Practice MCQ Summary".'
        );
        return;
      }
      openIndividualStudentPdf({
        student: individualPreview.student,
        classLabel: getClassLabel(individualPreview.student.classId),
        reportTitle:
          reportTitle.trim() ||
          (individualPreview.testRows.length === 1
            ? `${individualPreview.testRows[0].title} — Performance Report`
            : 'Combined Performance Evaluation'),
        testRows: individualPreview.testRows,
        summary: individualPreview.summary,
        practiceMetrics: individualPreview.practiceMetrics,
        includePractice,
        includeContact,
        teacherNotes,
      });
    } else {
      if (!batchPreview || batchPreview.matrixRows.length === 0) {
        alert('Select at least one test that has student submissions.');
        return;
      }
      openBatchAnalysisPdf({
        classLabel: getClassLabel(pdfClassId),
        reportTitle:
          reportTitle.trim() ||
          (batchPreview.selectedTests.length === 1
            ? `${batchPreview.selectedTests[0].title} — Batch Analysis`
            : `${getClassLabel(pdfClassId)} Combined Batch Evaluation`),
        selectedTests: batchPreview.selectedTests,
        stats: batchPreview.stats,
        buckets: batchPreview.buckets,
        matrixRows: batchPreview.matrixRows,
        toughQuestions: batchPreview.toughQuestions,
        weakPracticeTopics: batchPreview.weakPracticeTopics,
        batchNotes: teacherNotes,
      });
    }
  };

  const handleExportBatchCsv = () => {
    if (!batchPreview || batchPreview.matrixRows.length === 0) return;
    const headers = [
      'Rank',
      'Student Name',
      ...batchPreview.selectedTests.map((t) => `"${t.title.replace(/"/g, '""')} (%)"`),
      'Combined Avg %',
      'Tests Taken',
      'Tab Switches',
    ];
    const rows = batchPreview.matrixRows.map((r) => [
      r.rank,
      `"${r.name.replace(/"/g, '""')}"`,
      ...batchPreview.selectedTests.map((t) =>
        r.scoresByTest[t.id] ? r.scoresByTest[t.id].percentage : 'Absent'
      ),
      r.combinedAvg,
      r.testsTaken,
      r.tabSwitches,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pi-pixels-batch-report-${pdfClassId}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveEvaluationLog = async () => {
    if (!db) return;
    setSavingLog(true);
    try {
      const payload =
        pdfMode === 'individual' && individualPreview
          ? {
              type: 'individual',
              classId: individualPreview.student.classId,
              studentUid: individualPreview.student.id,
              studentName: individualPreview.student.name,
              reportTitle: reportTitle.trim() || 'Individual Evaluation Report',
              testIds: selectedTestIds,
              avgPercent: individualPreview.summary.avgPercent,
              teacherNotes: teacherNotes.trim(),
              createdAt: new Date().toISOString(),
            }
          : {
              type: 'batch',
              classId: pdfClassId,
              studentUid: null,
              studentName: `${getClassLabel(pdfClassId)} Batch (${
                batchPreview?.stats.studentCount || 0
              } students)`,
              reportTitle: reportTitle.trim() || 'Combined Batch Evaluation',
              testIds: selectedTestIds,
              avgPercent: batchPreview?.stats.avgPercent || 0,
              teacherNotes: teacherNotes.trim(),
              createdAt: new Date().toISOString(),
            };

      const ref = await addDoc(collection(db, 'evaluation_reports'), payload);
      if (onSavedReportsChange) {
        onSavedReportsChange((prev) => [{ id: ref.id, ...payload }, ...prev]);
      }
      alert('Evaluation summary & remarks saved to history!');
    } catch (err) {
      console.error('Save evaluation log error:', err);
      alert(
        'Could not save to evaluation_reports. Add the evaluation_reports Firestore rule from our blueprint to enable archiving.'
      );
    } finally {
      setSavingLog(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* 3-Mode Top Switcher */}
      <div className="bg-white rounded-2xl border border-gray-200 p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-xl bg-gray-100 p-1 border border-gray-200">
          {[
            { id: 'builder', label: `Create & Manage Tests (${tests.length})`, icon: Plus },
            {
              id: 'submissions',
              label: `Live Submissions & Difficulty (${attempts.length})`,
              icon: BarChart3,
            },
            { id: 'pdf', label: 'PDF Evaluation Studio (Individual & Batch)', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setInnerTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
                  innerTab === tab.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SUB-VIEW A: CREATE & MANAGE TESTS (AI JSON + QUICK-FILL + CUSTOM)     */}
      {/* ===================================================================== */}
      {innerTab === 'builder' && (
        <AdminTestBuilder
          tests={tests}
          attempts={attempts}
          cloudPracticeTopics={cloudPracticeTopics}
          onTestsChange={onTestsChange}
          onInspectTestResults={(tid) => {
            setInspectTestId(tid);
            setInnerTab('submissions');
          }}
        />
      )}

      {/* ===================================================================== */}
      {/* SUB-VIEW B: LIVE SUBMISSIONS & QUESTION DIFFICULTY                    */}
      {/* ===================================================================== */}
      {innerTab === 'submissions' && (
        <div className="space-y-5">
          {/* Test Selector */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-gray-600">Select Digital Test:</span>
              <select
                value={inspectTestId}
                onChange={(e) => setInspectTestId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-blue-200 bg-blue-50/50 text-xs sm:text-sm font-extrabold text-blue-950"
              >
                {tests.length === 0 && <option value="">No tests created</option>}
                {tests.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({getClassLabel(t.classId)})
                  </option>
                ))}
              </select>
            </div>

            {inspectedTest && (
              <button
                type="button"
                onClick={() => {
                  setPdfMode('batch');
                  setPdfClassId(inspectedTest.classId || 'all');
                  setSelectedTestIds([inspectedTest.id]);
                  setReportTitle(`${inspectedTest.title} — Batch Analysis`);
                  setInnerTab('pdf');
                }}
                className="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Printer className="h-3.5 w-3.5" /> Generate Batch PDF for This Test
              </button>
            )}
          </div>

          {inspectedTest && (
            <>
              {/* KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-gray-500">Submissions</p>
                  <p className="text-2xl font-extrabold text-gray-900 mt-1">
                    {inspectedStats.count}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-gray-500">Average Score</p>
                  <p className="text-2xl font-extrabold text-blue-700 mt-1">
                    {inspectedStats.avg}%
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-gray-500">Median Score</p>
                  <p className="text-2xl font-extrabold text-indigo-700 mt-1">
                    {inspectedStats.median}%
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-gray-500">Highest Score</p>
                  <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                    {inspectedStats.highest}%
                  </p>
                </div>
                <div className="bg-amber-50/70 rounded-2xl border border-amber-200 p-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-amber-800 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" /> Tab Switches
                  </p>
                  <p className="text-2xl font-extrabold text-amber-900 mt-1">
                    {inspectedStats.flaggedSwitches}
                  </p>
                  <p className="text-[10px] text-amber-700">student(s) switched tabs</p>
                </div>
              </div>

              {/* Score Distribution + Submissions Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-sm font-extrabold text-gray-900 mb-3">
                    Score Bracket Distribution
                  </h3>
                  {inspectedStats.count === 0 ? (
                    <div className="h-56 flex items-center justify-center text-xs text-gray-400">
                      No submissions yet.
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height={230}>
                      <BarChart
                        data={inspectedStats.brackets}
                        margin={{ top: 10, right: 8, left: -20, bottom: 4 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="count" name="Students" radius={[6, 6, 0, 0]}>
                          {inspectedStats.brackets.map((b) => (
                            <Cell key={b.key} fill={b.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-gray-900">
                      Student Submissions ({inspectedAttempts.length})
                    </h3>
                    <div className="relative">
                      <Search className="h-3.5 w-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                      <input
                        type="text"
                        value={subSearch}
                        onChange={(e) => setSubSearch(e.target.value)}
                        placeholder="Filter student..."
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-gray-300 text-xs"
                      />
                    </div>
                  </div>

                  {inspectedAttempts.length === 0 ? (
                    <p className="text-xs text-gray-500 py-8 text-center">
                      No submissions found for this test.
                    </p>
                  ) : (
                    <div className="max-h-72 overflow-y-auto divide-y divide-gray-100 border border-gray-200 rounded-xl">
                      {inspectedAttempts.map((att, idx) => (
                        <div
                          key={att.id}
                          className="p-3 bg-white hover:bg-gray-50 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <p className="font-extrabold text-gray-900">
                              #{idx + 1} {att.studentName}
                            </p>
                            <p className="text-[11px] text-gray-500">
                              Score: {att.correct}/{att.totalQuestions} • Tab Switches:{' '}
                              <span
                                className={
                                  (att.tabSwitches || 0) > 0
                                    ? 'font-bold text-amber-700'
                                    : ''
                                }
                              >
                                {att.tabSwitches || 0}
                              </span>
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full font-extrabold border ${
                                att.percentage >= 80
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : att.percentage >= 60
                                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                                  : 'bg-rose-50 text-rose-700 border-rose-200'
                              }`}
                            >
                              {att.percentage}%
                            </span>
                            <button
                              type="button"
                              onClick={() => handleJumpToIndividualPdf(att)}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold inline-flex items-center gap-1"
                              title="Open Individual PDF Evaluation"
                            >
                              <Printer className="h-3 w-3" /> PDF
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAttempt(att)}
                              className="p-1.5 rounded-lg bg-white border border-gray-200 text-rose-600 hover:bg-rose-50"
                              title="Reset / Delete Attempt"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Question-by-Question Difficulty Analyzer */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
                <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                  Question-by-Question Difficulty (Sorted by Highest Miss Rate)
                </h3>
                {questionDifficulty.length === 0 ? (
                  <p className="text-xs text-gray-500">
                    Per-question difficulty appears automatically when test submissions include individual answer records.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {questionDifficulty.map((q) => (
                      <div
                        key={q.qNum}
                        className="p-3 rounded-xl border border-gray-200 bg-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900">
                            Q{q.qNum}. {q.question.split('\n')[0]}
                          </p>
                          <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                            Correct: {q.correctOption}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`px-2.5 py-1 rounded-full font-extrabold border ${
                              q.missRate >= 50
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : q.missRate >= 25
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            Missed: {q.missRate}% ({q.missed}/{q.evaluated})
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-VIEW C: PDF EVALUATION STUDIO (INDIVIDUAL & COMBINED BATCH)       */}
      {/* ===================================================================== */}
      {innerTab === 'pdf' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-gray-900">
                Pi &amp; Pixels PDF Report Builder
              </h3>

              <div className="inline-flex rounded-xl bg-gray-100 p-1 border border-gray-200">
                <button
                  type="button"
                  onClick={() => setPdfMode('individual')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold ${
                    pdfMode === 'individual'
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-gray-600'
                  }`}
                >
                  <User className="h-3.5 w-3.5" /> Individual Student
                </button>
                <button
                  type="button"
                  onClick={() => setPdfMode('batch')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold ${
                    pdfMode === 'batch' ? 'bg-blue-700 text-white shadow-xs' : 'text-gray-600'
                  }`}
                >
                  <Users className="h-3.5 w-3.5" /> Combined Batch
                </button>
              </div>
            </div>

            {/* Class & Student Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                  Class / Batch
                </label>
                <select
                  value={pdfClassId}
                  onChange={(e) => {
                    setPdfClassId(e.target.value);
                    setSelectedTestIds([]);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm font-bold bg-white"
                >
                  {PORTAL_CLASSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                  <option value="all">All Classes</option>
                </select>
              </div>

              {pdfMode === 'individual' ? (
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                    Select Student ({pdfClassStudents.length})
                  </label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm font-bold bg-white"
                  >
                    {pdfClassStudents.length === 0 && <option value="">No students in class</option>}
                    {pdfClassStudents.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.board || 'ICSE'})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                    Report Heading
                  </label>
                  <input
                    type="text"
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    placeholder="e.g. Monthly Unit Test Batch Analysis"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm"
                  />
                </div>
              )}

              {pdfMode === 'individual' && (
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                    Custom Report Title (Optional)
                  </label>
                  <input
                    type="text"
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    placeholder="e.g. Term 1 Evaluation — Java & Digital Tests"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm"
                  />
                </div>
              )}
            </div>

            {/* Multi-Test Selector (Single or Combined!) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-gray-800">
                  Select 1 or More Digital Tests to Evaluate ({selectedTestIds.length} selected)
                </p>
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={selectAllClassTests}
                    className="text-blue-700 hover:underline"
                  >
                    Select All
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTestIds([])}
                    className="text-gray-500 hover:underline"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {pdfClassTests.length === 0 ? (
                <p className="text-xs text-gray-500">
                  No digital tests published for {getClassLabel(pdfClassId)} yet.
                </p>
              ) : (
                <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                  {pdfClassTests.map((t) => {
                    const checked = selectedTestIds.includes(t.id);
                    const totalAtt = attempts.filter((a) => a.testId === t.id).length;
                    const stuAttempted =
                      pdfMode === 'individual' && selectedStudentId
                        ? attempts.some(
                            (a) => a.testId === t.id && a.uid === selectedStudentId
                          )
                        : null;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => toggleTestSelection(t.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 transition-colors ${
                          checked
                            ? 'bg-blue-50 border-blue-400 text-blue-950 font-bold'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-blue-200'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-blue-700 shrink-0" />
                          ) : (
                            <Square className="h-4 w-4 text-gray-400 shrink-0" />
                          )}
                          <span className="truncate">{t.title}</span>
                        </span>
                        <span className="text-[10px] font-bold shrink-0">
                          {pdfMode === 'individual' ? (
                            stuAttempted ? (
                              <span className="text-emerald-700">Attempted ✓</span>
                            ) : (
                              <span className="text-gray-400">Not taken</span>
                            )
                          ) : (
                            <span className="text-blue-700">{totalAtt} sub.</span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Extra Toggles */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePractice}
                  onChange={(e) => setIncludePractice(e.target.checked)}
                  className="rounded border-gray-300 text-blue-700"
                />
                Include Practice MCQ Diagnostics (Strong/Weak Zones &amp; 1st-Try %)
              </label>

              {pdfMode === 'individual' && (
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeContact}
                    onChange={(e) => setIncludeContact(e.target.checked)}
                    className="rounded border-gray-300 text-blue-700"
                  />
                  Show Student Phone on PDF
                </label>
              )}
            </div>

            {/* Extra Notes / Teacher Remarks */}
            <div className="space-y-2">
              <label className="block text-xs font-extrabold text-gray-800">
                {pdfMode === 'individual'
                  ? "Extra Personal Notes / Teacher's Remarks (Printed on Student's PDF)"
                  : 'Batch Observations & Teaching Plan (Printed on Batch Analysis PDF)'}
              </label>
              <textarea
                rows="4"
                value={teacherNotes}
                onChange={(e) => setTeacherNotes(e.target.value)}
                placeholder={
                  pdfMode === 'individual'
                    ? 'Write specific feedback, revision targets, or appreciation for the student & parents...'
                    : 'Summarize batch trends, weak chapters to reteach, and upcoming test targets...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="flex flex-wrap gap-1.5">
                {(pdfMode === 'individual' ? QUICK_INDIVIDUAL_NOTES : QUICK_BATCH_NOTES).map(
                  (preset, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() =>
                        setTeacherNotes((prev) => (prev.trim() ? `${prev.trim()}\n${preset}` : preset))
                      }
                      className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-bold"
                    >
                      + {preset.slice(0, 42)}…
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleGeneratePdf}
                className="flex-1 min-w-[200px] py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <Printer className="h-4 w-4" />
                {pdfMode === 'individual'
                  ? 'Generate Individual Student PDF'
                  : 'Generate Batch Analysis PDF'}
              </button>

              {pdfMode === 'batch' && batchPreview && batchPreview.matrixRows.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportBatchCsv}
                  className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Download className="h-4 w-4" /> CSV Matrix
                </button>
              )}

              <button
                type="button"
                disabled={savingLog}
                onClick={handleSaveEvaluationLog}
                className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-60"
                title="Save teacher remarks & summary snapshot to Firestore"
              >
                <Save className="h-4 w-4" /> {savingLog ? 'Saving...' : 'Save Remarks Log'}
              </button>
            </div>
          </div>

          {/* Right Live Preview Card + Saved Evaluation History */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-blue-200 p-5 shadow-sm space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
                Live Report Snapshot
              </p>

              {pdfMode === 'individual' ? (
                individualPreview ? (
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-extrabold text-gray-900">
                        {individualPreview.student.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {getClassLabel(individualPreview.student.classId)} ({individualPreview.student.board || 'ICSE'})
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100">
                        <p className="text-[10px] font-bold text-gray-500">TESTS</p>
                        <p className="text-base font-extrabold text-blue-900">
                          {individualPreview.testRows.length}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                        <p className="text-[10px] font-bold text-gray-500">AVG SCORE</p>
                        <p className="text-base font-extrabold text-emerald-700">
                          {individualPreview.summary.avgPercent}%
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100">
                        <p className="text-[10px] font-bold text-gray-500">1ST-TRY</p>
                        <p className="text-base font-extrabold text-indigo-700">
                          {individualPreview.practiceMetrics.firstTryPercent}%
                        </p>
                      </div>
                    </div>

                    {individualPreview.testRows.length > 0 ? (
                      <div className="space-y-1.5">
                        {individualPreview.testRows.map((r) => (
                          <div
                            key={r.testId}
                            className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between text-xs"
                          >
                            <span className="font-bold text-gray-800 truncate">{r.title}</span>
                            <span className="font-extrabold text-blue-700 shrink-0">
                              {r.percentage}% ({r.correct}/{r.total})
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-xl border border-amber-200">
                        Select at least one test attempted by {individualPreview.student.name} (or print Practice-only diagnostics).
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">Pick a student to preview their evaluation.</p>
                )
              ) : batchPreview && batchPreview.matrixRows.length > 0 ? (
                <div className="space-y-3">
                  <div>
                    <h4 className="text-lg font-extrabold text-gray-900">
                      {getClassLabel(pdfClassId)} Batch Summary
                    </h4>
                    <p className="text-xs text-gray-500">
                      {batchPreview.selectedTests.length} test(s) combined •{' '}
                      {batchPreview.stats.studentCount} student(s) evaluated
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100">
                      <p className="text-[10px] font-bold text-gray-500">BATCH AVG</p>
                      <p className="text-base font-extrabold text-blue-900">
                        {batchPreview.stats.avgPercent}%
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100">
                      <p className="text-[10px] font-bold text-gray-500">MEDIAN</p>
                      <p className="text-base font-extrabold text-indigo-700">
                        {batchPreview.stats.medianPercent}%
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                      <p className="text-[10px] font-bold text-gray-500">80%+ CLUB</p>
                      <p className="text-base font-extrabold text-emerald-700">
                        {batchPreview.stats.excellenceCount}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {batchPreview.matrixRows.slice(0, 8).map((r) => (
                      <div
                        key={r.uid}
                        className="px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-gray-800 truncate">
                          #{r.rank} {r.name}
                        </span>
                        <span className="font-extrabold text-blue-700">{r.combinedAvg}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500">
                  Check one or more digital tests on the left to preview the combined batch scorecard.
                </p>
              )}
            </div>

            {/* Saved Evaluation Remarks History */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-2.5">
              <button
                type="button"
                onClick={() => setShowHistory((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-extrabold text-gray-800"
              >
                <span className="inline-flex items-center gap-1.5">
                  <History className="h-4 w-4 text-blue-700" /> Saved Remarks &amp; Report Log (
                  {savedReports.length})
                </span>
                <span className="text-blue-700">{showHistory ? 'Hide' : 'Show'}</span>
              </button>

              {showHistory && (
                <div className="space-y-2 max-h-56 overflow-y-auto pt-1">
                  {savedReports.length === 0 ? (
                    <p className="text-xs text-gray-400">No archived evaluations yet.</p>
                  ) : (
                    savedReports.map((rep) => (
                      <div
                        key={rep.id}
                        className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-gray-900 truncate">
                            {rep.studentName}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold text-[10px]">
                            {rep.avgPercent}%
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500">{rep.reportTitle}</p>
                        {rep.teacherNotes && (
                          <p className="text-[11px] text-gray-700 italic line-clamp-2">
                            “{rep.teacherNotes}”
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTestReportsStudio;