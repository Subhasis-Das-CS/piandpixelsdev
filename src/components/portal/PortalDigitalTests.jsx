import React, { useState, useEffect, useRef } from 'react';
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
import {
  Clock,
  FileSpreadsheet,
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Flag,
  Send,
  Eye,
  Award,
  ShieldAlert,
} from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const formatTimer = (sec) => {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
};

const PortalDigitalTests = ({ user, profile, classLabel }) => {
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Active exam state
  const [activeTest, setActiveTest] = useState(null);
  const [responses, setResponses] = useState({});
  const [flagged, setFlagged] = useState({});
  const [qIndex, setQIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [showTabWarning, setShowTabWarning] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Review state
  const [reviewBundle, setReviewBundle] = useState(null); // { test, attempt }

  const startTimeRef = useRef(null);
  const submittedRef = useRef(false);

  const loadTestsAndAttempts = async () => {
    if (!db || !user?.uid) return;
    setLoading(true);
    try {
      const [testsSnap, attemptsSnap] = await Promise.all([
        getDocs(collection(db, 'digital_tests')),
        getDocs(query(collection(db, 'test_attempts'), where('uid', '==', user.uid))),
      ]);

      const allTests = testsSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter(
          (t) =>
            t.published &&
            (t.classId === profile.classId || t.classId === 'all')
        )
        .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

      const myAttempts = attemptsSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));

      setTests(allTests);
      setAttempts(myAttempts);
    } catch (err) {
      console.error('Error loading digital tests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestsAndAttempts();
  }, [user?.uid, profile.classId]);

  // Countdown timer during active test
  useEffect(() => {
    if (!activeTest) return;
    if (secondsLeft <= 0) {
      if (!submittedRef.current) {
        handleSubmitTest(true);
      }
      return;
    }
    const id = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [activeTest, secondsLeft]);

  // Tab-switch detection during active test
  useEffect(() => {
    if (!activeTest) return;
    const onVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches((prev) => prev + 1);
        setShowTabWarning(true);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [activeTest]);

  const startExam = (test) => {
    submittedRef.current = false;
    startTimeRef.current = Date.now();
    setResponses({});
    setFlagged({});
    setQIndex(0);
    setTabSwitches(0);
    setShowTabWarning(false);
    setSecondsLeft((Number(test.durationMinutes) || 20) * 60);
    setActiveTest(test);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitTest = async (autoSubmitted = false) => {
    if (!activeTest || submittedRef.current) return;
    if (!autoSubmitted) {
      const answeredCount = Object.keys(responses).length;
      const total = activeTest.questions.length;
      const ok = window.confirm(
        `Submit "${activeTest.title}" now?\nYou have answered ${answeredCount} of ${total} questions.`
      );
      if (!ok) return;
    }

    submittedRef.current = true;
    setSubmitting(true);

    const questions = activeTest.questions || [];
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    questions.forEach((q, idx) => {
      const sel = responses[idx];
      if (sel === undefined || sel === null) {
        unanswered++;
      } else if (sel === q.correctIndex) {
        correct++;
      } else {
        wrong++;
      }
    });

    const total = questions.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const timeTakenSeconds = Math.max(
      1,
      Math.round((Date.now() - (startTimeRef.current || Date.now())) / 1000)
    );

    const attemptPayload = {
      uid: user.uid,
      studentName: profile.name,
      studentEmail: user.email || '',
      classId: profile.classId,
      board: profile.board,
      testId: activeTest.id,
      testTitle: activeTest.title,
      responses,
      correct,
      wrong,
      unanswered,
      totalQuestions: total,
      percentage,
      timeTakenSeconds,
      tabSwitches,
      autoSubmitted,
      submittedAt: new Date().toISOString(),
    };

    try {
      const ref = await addDoc(collection(db, 'test_attempts'), attemptPayload);
      const savedAttempt = { id: ref.id, ...attemptPayload };
      setAttempts((prev) => [savedAttempt, ...prev]);
      const finishedTest = activeTest;
      setActiveTest(null);
      setReviewBundle({ test: finishedTest, attempt: savedAttempt });
    } catch (err) {
      console.error('Error submitting digital test:', err);
      submittedRef.current = false;
      alert('Failed to submit test. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // =========================================================================
  // VIEW 1: ACTIVE TIMED EXAM INTERFACE
  // =========================================================================
  if (activeTest) {
    const questions = activeTest.questions || [];
    const currentQ = questions[qIndex];
    const isLowTime = secondsLeft <= 120;

    return (
      <div className="space-y-4">
        {/* Sticky Exam Header */}
        <div className="bg-slate-950 text-white rounded-2xl p-4 sm:px-6 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
              Live Digital Exam • Strict Mode
            </p>
            <h2 className="text-base sm:text-lg font-extrabold">{activeTest.title}</h2>
          </div>

          <div className="flex items-center gap-3">
            {tabSwitches > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-bold">
                <ShieldAlert className="h-3.5 w-3.5" /> Tab Switches: {tabSwitches}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-mono text-sm sm:text-base font-extrabold border ${
                isLowTime
                  ? 'bg-rose-600 border-rose-400 text-white animate-pulse'
                  : 'bg-blue-900 border-blue-600 text-sky-200'
              }`}
            >
              <Clock className="h-4 w-4" /> {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSubmitTest(false)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" /> {submitting ? 'Submitting...' : 'Submit Test'}
            </button>
          </div>
        </div>

        {showTabWarning && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
              Tab switch detected ({tabSwitches}x). Please stay on the exam window—tab switches are recorded on your submission report.
            </span>
            <button
              type="button"
              onClick={() => setShowTabWarning(false)}
              className="text-amber-700 underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Question Area */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-7 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-sm font-extrabold text-blue-900">
                  Question {qIndex + 1} of {questions.length}
                </span>
                <button
                  type="button"
                  onClick={() => setFlagged((prev) => ({ ...prev, [qIndex]: !prev[qIndex] }))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border ${
                    flagged[qIndex]
                      ? 'bg-amber-50 border-amber-300 text-amber-700'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {flagged[qIndex] ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              {currentQ && (
                <>
                  <div className="space-y-2">
                    {currentQ.question.split('\n').length === 1 ? (
                      <p className="text-lg font-bold text-gray-900 leading-snug">
                        {currentQ.question}
                      </p>
                    ) : (
                      <>
                        <p className="text-base sm:text-lg font-bold text-gray-900">
                          {currentQ.question.split('\n')[0]}
                        </p>
                        <pre className="rounded-xl bg-gray-900 text-blue-100 p-3.5 text-xs sm:text-sm font-mono overflow-x-auto">
                          <code>{currentQ.question.split('\n').slice(1).join('\n')}</code>
                        </pre>
                      </>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentQ.options.map((opt, oIdx) => {
                      const selected = responses[qIndex] === oIdx;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => setResponses((prev) => ({ ...prev, [qIndex]: oIdx }))}
                          className={`text-left p-3.5 rounded-xl border-2 transition-all flex items-center gap-3 ${
                            selected
                              ? 'border-blue-600 bg-blue-50 text-blue-950 shadow-sm'
                              : 'border-gray-200 hover:border-blue-300 bg-white text-gray-800'
                          }`}
                        >
                          <span
                            className={`h-8 w-8 rounded-full border font-bold text-sm flex items-center justify-center shrink-0 ${
                              selected
                                ? 'bg-blue-700 text-white border-blue-700'
                                : 'bg-gray-100 text-gray-700 border-gray-300'
                            }`}
                          >
                            {OPTION_LETTERS[oIdx]}
                          </span>
                          <span className="text-sm sm:text-base font-medium break-words">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-200 px-4 py-3 shadow-sm">
              <button
                type="button"
                disabled={qIndex === 0}
                onClick={() => setQIndex(qIndex - 1)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold text-gray-800 disabled:opacity-40 inline-flex items-center gap-1"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = { ...responses };
                  delete next[qIndex];
                  setResponses(next);
                }}
                className="text-xs font-bold text-gray-500 hover:text-rose-600"
              >
                Clear Choice
              </button>
              <button
                type="button"
                disabled={qIndex >= questions.length - 1}
                onClick={() => setQIndex(qIndex + 1)}
                className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold disabled:opacity-40 inline-flex items-center gap-1"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Exam Palette */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col max-h-[calc(100vh-8rem)] sticky top-20">
            <div className="pb-3 border-b border-gray-200 shrink-0 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Exam Palette
              </span>
              <span className="text-xs font-bold text-blue-800">
                {Object.keys(responses).length}/{questions.length} Answered
              </span>
            </div>

            <div className="py-3 flex-1 min-h-0 overflow-y-auto pr-1">
              <div className="grid grid-cols-5 gap-2">
                {questions.map((_, idx) => {
                  const isAns = responses[idx] !== undefined;
                  const isFlag = !!flagged[idx];
                  const isCurr = idx === qIndex;
                  let cls = 'bg-gray-50 text-gray-700 border-gray-300';
                  if (isAns) cls = 'bg-blue-600 text-white border-blue-700';
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setQIndex(idx)}
                      className={`relative h-9 rounded-lg border font-bold text-xs flex items-center justify-center ${cls} ${
                        isCurr ? 'ring-2 ring-offset-1 ring-slate-900' : ''
                      }`}
                    >
                      {idx + 1}
                      {isFlag && (
                        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 border border-white" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-500 flex items-center justify-between shrink-0">
              <span>Blue = Answered</span>
              <span>Yellow Dot = Review</span>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: POST-TEST SOLUTION REVIEW
  // =========================================================================
  if (reviewBundle) {
    const { test, attempt } = reviewBundle;
    const questions = test?.questions || [];
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div>
            <button
              type="button"
              onClick={() => setReviewBundle(null)}
              className="text-xs font-bold text-sky-300 hover:text-white inline-flex items-center gap-1 mb-2"
            >
              <ChevronLeft className="h-4 w-4" /> Back to Digital Tests
            </button>
            <h2 className="text-2xl font-extrabold">{attempt.testTitle} — Result</h2>
            <p className="text-xs text-blue-200 mt-1">
              Submitted {new Date(attempt.submittedAt).toLocaleString('en-IN')} • Time:{' '}
              {formatTimer(attempt.timeTakenSeconds)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 border border-white/20 px-5 py-3 text-center">
              <p className="text-2xl font-extrabold">{attempt.percentage}%</p>
              <p className="text-[11px] text-sky-200 font-bold">
                {attempt.correct} / {attempt.totalQuestions} Correct
              </p>
            </div>
          </div>
        </div>

        {questions.length > 0 && (
          <div className="space-y-3">
            {questions.map((q, idx) => {
              const sel = attempt.responses?.[idx];
              const isCorrect = sel === q.correctIndex;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-bold text-gray-900 text-sm sm:text-base whitespace-pre-wrap">
                      Q{idx + 1}. {q.question}
                    </p>
                    {isCorrect ? (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                      </span>
                    ) : (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
                        <XCircle className="h-3.5 w-3.5" /> {sel === undefined ? 'Skipped' : 'Wrong'}
                      </span>
                    )}
                  </div>
                  <div className="text-xs sm:text-sm space-y-1">
                    <p className="text-gray-700">
                      <span className="font-bold">Your Answer:</span>{' '}
                      {sel !== undefined ? `(${OPTION_LETTERS[sel]}) ${q.options[sel]}` : 'Not Attempted'}
                    </p>
                    <p className="text-emerald-800">
                      <span className="font-bold">Correct Answer:</span> ({OPTION_LETTERS[q.correctIndex]}){' '}
                      {q.options[q.correctIndex]}
                    </p>
                    {q.explanation && (
                      <p className="text-gray-600 pt-1">
                        <span className="font-bold">Explanation:</span> {q.explanation}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: DIGITAL TESTS HUB (AVAILABLE + COMPLETED)
  // =========================================================================
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 flex items-center gap-2">
            <FileSpreadsheet className="h-6 w-6 text-blue-700" /> {classLabel} Digital Tests
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Timed, single-attempt exam simulations with auto-submit and full answer key review after completion.
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 shrink-0">
          {attempts.length} Test(s) Completed
        </span>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm font-bold text-blue-900">
          Loading digital tests...
        </div>
      ) : tests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2 shadow-sm">
          <Award className="h-12 w-12 text-blue-500 mx-auto" />
          <h3 className="text-lg font-extrabold text-gray-900">No Active Digital Tests Yet</h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            When Subhasis Sir publishes a Unit Test or Mock Exam for {classLabel}, it will appear right here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tests.map((test) => {
            const pastAttempt = attempts.find((a) => a.testId === test.id);
            return (
              <div
                key={test.id}
                className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-100">
                      {test.questions?.length || 0} Questions • {test.durationMinutes} Mins
                    </span>
                    {pastAttempt ? (
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Score: {pastAttempt.percentage}%
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        Available
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900">{test.title}</h3>
                  {test.description && (
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">{test.description}</p>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {pastAttempt
                      ? `Completed ${new Date(pastAttempt.submittedAt).toLocaleDateString('en-IN')}`
                      : 'Single Attempt • Timed'}
                  </span>
                  {pastAttempt ? (
                    <button
                      type="button"
                      onClick={() => setReviewBundle({ test, attempt: pastAttempt })}
                      className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" /> View Solutions
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startExam(test)}
                      className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                    >
                      <Play className="h-3.5 w-3.5" /> Start Exam
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PortalDigitalTests;