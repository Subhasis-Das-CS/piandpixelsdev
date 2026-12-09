import React, { useState, useEffect, useMemo } from 'react';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { PRACTICE_TOPICS, TOTAL_PRACTICE_QUESTIONS } from '../data/class10PracticeMcqs';
import {
  Code,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Bookmark,
  Filter,
  Trophy,
  Target,
  AlertTriangle,
  TrendingUp,
  Grid,
  X,
  User,
  Sparkles,
  BarChart3,
  BookOpen,
  Check,
} from 'lucide-react';

const STORAGE_KEY = 'pi_pixels_icse10_practice_v1';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const PracticePage = ({ onBackHome }) => {
  // Set page title as requested
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Interactive Practice Questions JAVA ICSE - Subhasis Das';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Load saved session from localStorage if available
  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const saved = useMemo(() => loadSaved(), []);

  const [studentName, setStudentName] = useState(saved?.studentName || '');
  const [nameInput, setNameInput] = useState(saved?.studentName || '');
  const [sessionDocId, setSessionDocId] = useState(saved?.sessionDocId || null);
  const [view, setView] = useState(saved?.studentName ? 'topics' : 'start'); // 'start' | 'topics' | 'quiz' | 'report'

  const [activeTopicId, setActiveTopicId] = useState(PRACTICE_TOPICS[0].id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paletteFilter, setPaletteFilter] = useState('all'); // 'all' | 'unanswered' | 'correct' | 'wrong' | 'bookmarked'
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [startingSession, setStartingSession] = useState(false);

  /**
   * answers map keyed by questionId:
   * {
   *   selected: number | null,     // currently selected option (null when actively retrying)
   *   isCorrect: boolean | null,   // current attempt correctness
   *   firstCorrect: boolean,       // whether very first attempt was correct (for honest Strong/Weak diagnostics)
   *   attempts: number             // total attempts on this question
   * }
   */
  const [answers, setAnswers] = useState(saved?.answers || {});
  const [bookmarks, setBookmarks] = useState(saved?.bookmarks || {});
  const [autoReportShown, setAutoReportShown] = useState(saved?.autoReportShown || false);

  // Persist locally on every change
  useEffect(() => {
    if (!studentName) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          studentName,
          sessionDocId,
          answers,
          bookmarks,
          autoReportShown,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [studentName, sessionDocId, answers, bookmarks, autoReportShown]);

  // Compute per-topic and overall analytics
  const analytics = useMemo(() => {
    let totalAnswered = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalFirstTryCorrect = 0;

    const topicStats = PRACTICE_TOPICS.map((topic) => {
      let answered = 0;
      let correct = 0;
      let wrong = 0;
      let firstTryCorrect = 0;

      topic.questions.forEach((q) => {
        const rec = answers[q.id];
        if (rec && rec.selected !== null && rec.isCorrect !== null) {
          answered++;
          if (rec.isCorrect) correct++;
          else wrong++;
        }
        if (rec && rec.attempts > 0 && rec.firstCorrect) {
          firstTryCorrect++;
        }
      });

      totalAnswered += answered;
      totalCorrect += correct;
      totalWrong += wrong;
      totalFirstTryCorrect += firstTryCorrect;

      const total = topic.questions.length;
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      const firstTryAccuracy = answered > 0 ? Math.round((firstTryCorrect / answered) * 100) : 0;

      // Zone classification uses first-try accuracy when completed/attempted so retries don't mask weak spots,
      // blending with current mastery cleanly.
      const effectiveScore = Math.round(accuracy * 0.5 + firstTryAccuracy * 0.5);
      let zone = 'unattempted';
      if (answered > 0) {
        if (effectiveScore >= 80) zone = 'strong';
        else if (effectiveScore >= 60) zone = 'moderate';
        else zone = 'weak';
      }

      return {
        id: topic.id,
        title: topic.title,
        total,
        answered,
        correct,
        wrong,
        firstTryCorrect,
        accuracy,
        firstTryAccuracy,
        effectiveScore,
        zone,
      };
    });

    const allCompleted = totalAnswered === TOTAL_PRACTICE_QUESTIONS;
    const overallPercent =
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const firstTryPercent =
      totalAnswered > 0 ? Math.round((totalFirstTryCorrect / totalAnswered) * 100) : 0;

    return {
      totalQuestions: TOTAL_PRACTICE_QUESTIONS,
      totalAnswered,
      totalCorrect,
      totalWrong,
      totalFirstTryCorrect,
      overallPercent,
      firstTryPercent,
      allCompleted,
      topicStats,
      strongZones: topicStats.filter((t) => t.zone === 'strong'),
      moderateZones: topicStats.filter((t) => t.zone === 'moderate'),
      weakZones: topicStats.filter((t) => t.zone === 'weak'),
    };
  }, [answers]);

  // Sync summary record to Firebase Firestore collection: "icse_practice_sessions"
  const syncSessionToFirebase = async (docId, currentAnalytics, sName) => {
    if (!db || !docId) return;
    try {
      const topicBreakdown = {};
      currentAnalytics.topicStats.forEach((t) => {
        topicBreakdown[t.id] = {
          title: t.title,
          answered: t.answered,
          correct: t.correct,
          wrong: t.wrong,
          firstTryCorrect: t.firstTryCorrect,
          accuracy: t.accuracy,
          zone: t.zone,
        };
      });

      await updateDoc(doc(db, 'icse_practice_sessions', docId), {
        studentName: sName,
        totalQuestions: currentAnalytics.totalQuestions,
        totalAnswered: currentAnalytics.totalAnswered,
        totalCorrect: currentAnalytics.totalCorrect,
        totalWrong: currentAnalytics.totalWrong,
        totalFirstTryCorrect: currentAnalytics.totalFirstTryCorrect,
        overallPercent: currentAnalytics.overallPercent,
        firstTryPercent: currentAnalytics.firstTryPercent,
        completedAll: currentAnalytics.allCompleted,
        strongZones: currentAnalytics.strongZones.map((t) => t.title),
        moderateZones: currentAnalytics.moderateZones.map((t) => t.title),
        weakZones: currentAnalytics.weakZones.map((t) => t.title),
        topicBreakdown,
        lastUpdatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error syncing practice session to Firebase:', err);
    }
  };

  // Debounced sync to Firebase whenever answers change
  useEffect(() => {
    if (!sessionDocId || !studentName) return;
    const timer = setTimeout(() => {
      syncSessionToFirebase(sessionDocId, analytics, studentName);
    }, 1000);
    return () => clearTimeout(timer);
  }, [answers, sessionDocId, studentName, analytics]);

  // Auto-open Final Report once ALL questions across ALL topics are solved
  useEffect(() => {
    if (analytics.allCompleted && !autoReportShown && view === 'quiz') {
      setAutoReportShown(true);
      if (sessionDocId) {
        syncSessionToFirebase(sessionDocId, analytics, studentName);
      }
      setView('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [analytics, autoReportShown, view, sessionDocId, studentName]);

  // Handle Start Screen submit -> create record in Firebase collection "icse_practice_sessions"
  const handleStartPractice = async (e) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    setStartingSession(true);

    let newDocId = sessionDocId;
    if (db && (!newDocId || cleaned !== studentName)) {
      try {
        const ref = await addDoc(collection(db, 'icse_practice_sessions'), {
          studentName: cleaned,
          syllabus: 'ICSE Class 10 Java',
          totalQuestions: TOTAL_PRACTICE_QUESTIONS,
          totalAnswered: 0,
          totalCorrect: 0,
          totalWrong: 0,
          totalFirstTryCorrect: 0,
          overallPercent: 0,
          firstTryPercent: 0,
          completedAll: false,
          strongZones: [],
          moderateZones: [],
          weakZones: [],
          startedAt: new Date().toISOString(),
          lastUpdatedAt: new Date().toISOString(),
        });
        newDocId = ref.id;
      } catch (err) {
        console.error('Error creating Firebase practice session:', err);
      }
    }

    if (cleaned !== studentName && studentName) {
      setAnswers({});
      setBookmarks({});
      setAutoReportShown(false);
    }

    setStudentName(cleaned);
    setSessionDocId(newDocId);
    setStartingSession(false);
    setView('topics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    setStudentName('');
    setNameInput('');
    setSessionDocId(null);
    setAnswers({});
    setBookmarks({});
    setAutoReportShown(false);
    setView('start');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTopic =
    PRACTICE_TOPICS.find((t) => t.id === activeTopicId) || PRACTICE_TOPICS[0];
  const currentQuestion = activeTopic.questions[currentIndex] || activeTopic.questions[0];
  const currentAnswer = answers[currentQuestion?.id];
  const isAnswered = currentAnswer && currentAnswer.selected !== null;

  const openTopic = (topicId, filter = 'all') => {
    const topic = PRACTICE_TOPICS.find((t) => t.id === topicId);
    if (!topic) return;
    setActiveTopicId(topicId);
    setPaletteFilter(filter);

    // Jump to first unanswered (or first wrong if filtering wrong), else Q1
    let startIdx = 0;
    if (filter === 'wrong') {
      const wrongIdx = topic.questions.findIndex(
        (q) => answers[q.id]?.selected !== null && answers[q.id]?.isCorrect === false
      );
      startIdx = wrongIdx >= 0 ? wrongIdx : 0;
    } else {
      const unansIdx = topic.questions.findIndex(
        (q) => !answers[q.id] || answers[q.id].selected === null
      );
      startIdx = unansIdx >= 0 ? unansIdx : 0;
    }

    setCurrentIndex(startIdx);
    setMobilePaletteOpen(false);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionIdx) => {
    if (isAnswered) return; // Use Retry Question button to re-attempt
    const qId = currentQuestion.id;
    const isCorrect = optionIdx === currentQuestion.correctIndex;

    setAnswers((prev) => {
      const existing = prev[qId];
      const attempts = (existing?.attempts || 0) + 1;
      const firstCorrect = existing && existing.attempts > 0 ? existing.firstCorrect : isCorrect;
      return {
        ...prev,
        [qId]: {
          selected: optionIdx,
          isCorrect,
          firstCorrect,
          attempts,
        },
      };
    });
  };

  const handleRetryQuestion = () => {
    const qId = currentQuestion.id;
    setAnswers((prev) => {
      const existing = prev[qId];
      if (!existing) return prev;
      return {
        ...prev,
        [qId]: {
          ...existing,
          selected: null,
          isCorrect: null,
        },
      };
    });
  };

  const toggleBookmark = (qId) => {
    setBookmarks((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goNext = () => {
    if (currentIndex < activeTopic.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Filtered indices for the right-hand Question Palette
  const filteredQuestionIndices = useMemo(() => {
    return activeTopic.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        const rec = answers[q.id];
        if (paletteFilter === 'unanswered') return !rec || rec.selected === null;
        if (paletteFilter === 'correct') return rec?.selected !== null && rec?.isCorrect === true;
        if (paletteFilter === 'wrong') return rec?.selected !== null && rec?.isCorrect === false;
        if (paletteFilter === 'bookmarked') return !!bookmarks[q.id];
        return true;
      });
  }, [activeTopic, answers, bookmarks, paletteFilter]);

  const activeTopicStat = analytics.topicStats.find((t) => t.id === activeTopic.id);

  // Reusable Palette Content (Desktop Sidebar & Mobile Drawer)
  const renderPaletteContent = () => (
    <div className="flex flex-col h-full">
      {/* Filter Header */}
      <div className="pb-4 border-b border-gray-200">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600">
            <Filter className="h-3.5 w-3.5 text-blue-700" /> Filter Questions
          </span>
          <span className="font-mono text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
            {activeTopicStat?.answered || 0}/{activeTopic.questions.length}
          </span>
        </div>
        <select
          value={paletteFilter}
          onChange={(e) => setPaletteFilter(e.target.value)}
          className="w-full px-3 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
        >
          <option value="all">All questions ({activeTopic.questions.length})</option>
          <option value="unanswered">
            Unanswered ({activeTopic.questions.length - (activeTopicStat?.answered || 0)})
          </option>
          <option value="correct">Correct ({activeTopicStat?.correct || 0})</option>
          <option value="wrong">Wrong ({activeTopicStat?.wrong || 0})</option>
          <option value="bookmarked">
            Bookmarked ({activeTopic.questions.filter((q) => bookmarks[q.id]).length})
          </option>
        </select>
      </div>

      {/* Numbered Palette Grid */}
      <div className="py-4 flex-1 overflow-y-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Questions
        </p>

        {filteredQuestionIndices.length === 0 ? (
          <p className="text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
            No questions match this filter.
          </p>
        ) : (
          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
            {filteredQuestionIndices.map(({ q, idx }) => {
              const rec = answers[q.id];
              const isCurrent = idx === currentIndex;
              const isBookmarked = !!bookmarks[q.id];

              let boxStyle =
                'bg-gray-50 text-gray-700 border-gray-300 hover:bg-blue-50 hover:border-blue-400';
              if (rec && rec.selected !== null) {
                if (rec.isCorrect) {
                  boxStyle =
                    'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700 shadow-xs';
                } else {
                  boxStyle =
                    'bg-rose-600 text-white border-rose-700 hover:bg-rose-700 shadow-xs';
                }
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setMobilePaletteOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative h-10 rounded-lg border font-bold text-sm transition-all flex items-center justify-center ${boxStyle} ${
                    isCurrent ? 'ring-2 ring-offset-2 ring-blue-700 scale-105 z-10' : ''
                  }`}
                  aria-label={`Question ${q.number}`}
                >
                  {q.number}
                  {isBookmarked && (
                    <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 border border-white" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend & Quick Actions */}
      <div className="pt-3 border-t border-gray-200 space-y-3">
        <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold text-gray-600">
          <span className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-emerald-600 shrink-0" /> Right
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-rose-600 shrink-0" /> Wrong
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-gray-100 border border-gray-300 shrink-0" /> Left
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setMobilePaletteOpen(false);
            setView('topics');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full py-2.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-colors"
        >
          Switch Topic ({analytics.totalAnswered}/{analytics.totalQuestions} Total)
        </button>

        <button
          type="button"
          onClick={() => {
            setMobilePaletteOpen(false);
            setView('report');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full py-2.5 px-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
        >
          <BarChart3 className="h-4 w-4" />
          View Score &amp; Weak Zones
        </button>
      </div>
    </div>
  );

  // Split question text into prose and optional code snippet (if question contains newline)
  const renderQuestionPrompt = (text) => {
    const lines = text.split('\n');
    if (lines.length === 1) {
      return <p className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">{text}</p>;
    }
    const [lead, ...codeLines] = lines;
    return (
      <div className="space-y-3">
        <p className="text-base sm:text-xl font-bold text-gray-900 leading-snug">{lead}</p>
        <pre className="rounded-xl bg-gray-900 text-blue-100 p-3.5 sm:p-4 text-xs sm:text-sm font-mono overflow-x-auto border border-gray-800 leading-relaxed">
          <code>{codeLines.join('\n')}</code>
        </pre>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="bg-blue-700 hover:bg-blue-800 p-1.5 sm:p-2 rounded-lg shrink-0 transition-colors"
              aria-label="Pi and Pixels Home"
            >
              <Code className="text-white h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base lg:text-lg font-extrabold text-blue-900 leading-tight truncate">
                Interactive Practice Questions JAVA ICSE
              </h1>
              <p className="text-[10px] sm:text-xs font-semibold text-gray-500 truncate">
                Pi &amp; Pixels • By Subhasis Das
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {studentName && view !== 'start' && (
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold">
                <User className="h-3.5 w-3.5 text-blue-700" />
                <span className="max-w-[140px] truncate">{studentName}</span>
                <span className="text-blue-600 font-mono">
                  ({analytics.totalAnswered}/{analytics.totalQuestions})
                </span>
              </div>
            )}

            {view !== 'start' && view !== 'report' && (
              <button
                type="button"
                onClick={() => {
                  setView('report');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
              >
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Report</span>
              </button>
            )}

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          VIEW 1: START SCREEN (NAME ENTRY -> FIREBASE RECORD)
         ===================================================================== */}
      {view === 'start' && (
        <main className="flex-1 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
            <div className="bg-gradient-to-r from-gray-950 via-blue-950 to-blue-900 p-6 sm:p-8 text-white">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-800/80 border border-blue-500/40 text-sky-200 text-[11px] font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3.5 w-3.5" /> ICSE Class 10 Java • {TOTAL_PRACTICE_QUESTIONS} MCQs
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Interactive Practice Questions JAVA ICSE
              </h2>
              <p className="text-sm sm:text-base text-blue-200 mt-1.5">
                Curated by Subhasis Das • Untimed Mastery Practice with Instant Explanations &amp; Strong/Weak Zone Analytics
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                  <p className="text-lg sm:text-xl font-extrabold text-blue-900">
                    {PRACTICE_TOPICS.length}
                  </p>
                  <p className="text-[11px] font-semibold text-gray-600">Topics + PYQs</p>
                </div>
                <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                  <p className="text-lg sm:text-xl font-extrabold text-blue-900">
                    {TOTAL_PRACTICE_QUESTIONS}
                  </p>
                  <p className="text-[11px] font-semibold text-gray-600">Total MCQs</p>
                </div>
                <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                  <p className="text-lg sm:text-xl font-extrabold text-blue-900">No Timer</p>
                  <p className="text-[11px] font-semibold text-gray-600">Retries Allowed</p>
                </div>
              </div>

              <form onSubmit={handleStartPractice} className="space-y-4">
                <div>
                  <label
                    htmlFor="practice-student-name"
                    className="block text-sm font-bold text-gray-800 mb-1.5"
                  >
                    Enter Your Full Name to Begin *
                  </label>
                  <input
                    id="practice-student-name"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Aarav Chatterjee"
                    className="w-full px-4 py-3.5 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-1.5">
                    Your topic progress, score, and strong/weak zones will be saved automatically.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={startingSession}
                  className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white rounded-xl font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {startingSession ? 'Starting Session...' : 'Start Practicing'}
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </div>
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 2: TOPIC SELECTION DASHBOARD (ALL TOPICS & 10-YEAR BOARD PYQS)
         ===================================================================== */}
      {view === 'topics' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
          {/* Welcome & Overall Progress Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white p-5 sm:p-7 shadow-md">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-sky-300 font-bold">
                  Welcome, {studentName}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                  Choose a Topic to Practice
                </h2>
                <p className="text-sm text-blue-100 mt-1">
                  Complete all {PRACTICE_TOPICS.length} categories ({TOTAL_PRACTICE_QUESTIONS} MCQs) to unlock your full ICSE Class 10 Strong &amp; Weak Zones Report.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setView('report');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white text-blue-900 hover:bg-blue-50 font-bold text-sm shadow-sm inline-flex items-center gap-2 transition-colors"
                >
                  <Trophy className="h-4 w-4 text-blue-700" />
                  Performance Report
                </button>
                <button
                  type="button"
                  onClick={handleResetSession}
                  className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 border border-blue-400/30 font-semibold text-xs transition-colors"
                >
                  Switch Student
                </button>
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-semibold text-blue-100 mb-1.5">
                <span>
                  Overall Progress: {analytics.totalAnswered} / {analytics.totalQuestions} Solved
                </span>
                <span>
                  {analytics.totalCorrect} Correct • {analytics.totalWrong} Wrong
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-blue-950/80 overflow-hidden border border-blue-700/60">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (analytics.totalAnswered / analytics.totalQuestions) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Topic Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PRACTICE_TOPICS.map((topic, index) => {
              const stat = analytics.topicStats.find((s) => s.id === topic.id);
              const pct = Math.round(((stat?.answered || 0) / topic.questions.length) * 100);
              const isDone = stat?.answered === topic.questions.length;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic.id)}
                  className="text-left bg-white rounded-2xl p-5 border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-100">
                        Topic {index + 1}
                      </span>
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <Check className="h-3 w-3" /> Done
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-gray-500">
                          {topic.questions.length} MCQs
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-gray-100 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-gray-700">
                        {stat?.answered || 0}/{topic.questions.length} solved
                      </span>
                      {stat && stat.answered > 0 ? (
                        <span className="text-emerald-700 font-bold">
                          {stat.correct}✓ / {stat.wrong}✗
                        </span>
                      ) : (
                        <span className="text-blue-700 inline-flex items-center font-bold">
                          Start <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                        </span>
                      )}
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isDone ? 'bg-emerald-500' : 'bg-blue-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 3: QUESTION PRACTICE ARENA (REFERENCE LAYOUT + MOBILE OPTIMIZED)
         ===================================================================== */}
      {view === 'quiz' && currentQuestion && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 lg:pb-10">
          {/* Mobile Topic & Palette Trigger Strip */}
          <div className="lg:hidden flex items-center justify-between gap-2 mb-3.5">
            <button
              type="button"
              onClick={() => setView('topics')}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white border border-gray-200 text-xs font-bold text-gray-700 shadow-xs"
            >
              <ChevronLeft className="h-4 w-4 text-blue-700" /> Topics
            </button>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 text-white text-xs font-bold shadow-sm"
            >
              <Grid className="h-4 w-4" />
              <span>
                Palette ({activeTopicStat?.answered || 0}/{activeTopic.questions.length})
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT MAIN PRACTICE COLUMN (8 cols on desktop) */}
            <div className="lg:col-span-8 space-y-4">
              {/* Top Question Meta Strip (Matching reference image — NO TIMER) */}
              <div className="bg-white rounded-2xl border border-gray-200 px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base sm:text-lg font-extrabold text-blue-900">
                    Question {currentQuestion.number}
                  </span>
                  <span className="font-mono text-xs font-semibold text-gray-400">
                    {currentQuestion.id}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
                    {activeTopic.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[11px] font-bold">
                    MCQ
                  </span>

                  {/* Status badge */}
                  {isAnswered && (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        currentAnswer.isCorrect
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {currentAnswer.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" /> Wrong
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {isAnswered && (
                    <button
                      type="button"
                      onClick={handleRetryQuestion}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-colors"
                      title="Retry this question"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Retry</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleBookmark(currentQuestion.id)}
                    className={`p-2 rounded-lg border transition-colors ${
                      bookmarks[currentQuestion.id]
                        ? 'bg-amber-50 border-amber-300 text-amber-600'
                        : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                    aria-label="Bookmark question"
                    title="Bookmark question"
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={bookmarks[currentQuestion.id] ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
              </div>

              {/* Main Question & 2x2 Options Card */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-7 shadow-sm space-y-6">
                {renderQuestionPrompt(currentQuestion.question)}

                {/* 4 Options — 1 col on mobile, 2x2 grid on sm+ (matching reference) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {currentQuestion.options.map((opt, oIdx) => {
                    const isSelected = isAnswered && currentAnswer.selected === oIdx;
                    const isCorrectOpt = oIdx === currentQuestion.correctIndex;

                    let cardClasses =
                      'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/40 text-gray-800';
                    let badgeClasses =
                      'bg-gray-100 text-gray-700 border-gray-300 group-hover:bg-blue-100 group-hover:text-blue-800 group-hover:border-blue-300';

                    if (isAnswered) {
                      if (isCorrectOpt) {
                        cardClasses =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500';
                        badgeClasses = 'bg-emerald-600 text-white border-emerald-600';
                      } else if (isSelected && !isCorrectOpt) {
                        cardClasses =
                          'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-500';
                        badgeClasses = 'bg-rose-600 text-white border-rose-600';
                      } else {
                        cardClasses = 'bg-gray-50/70 border-gray-200 text-gray-500 opacity-80';
                        badgeClasses = 'bg-gray-100 text-gray-500 border-gray-200';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(oIdx)}
                        className={`group w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all flex items-center gap-3.5 ${cardClasses} ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                        }`}
                      >
                        <span
                          className={`shrink-0 h-8 w-8 rounded-full border font-bold text-sm flex items-center justify-center transition-colors ${badgeClasses}`}
                        >
                          {OPTION_LETTERS[oIdx]}
                        </span>
                        <span className="text-sm sm:text-base font-medium leading-snug flex-1 break-words">
                          {opt}
                        </span>
                        {isAnswered && isCorrectOpt && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrectOpt && (
                          <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback & Explanation Box */}
                {isAnswered && (
                  <div
                    className={`rounded-xl p-4 sm:p-5 border ${
                      currentAnswer.isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <p className="font-extrabold text-sm sm:text-base flex items-center gap-2">
                        {currentAnswer.isCorrect ? (
                          <>
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                            Correct Answer!
                          </>
                        ) : (
                          <>
                            <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                            Incorrect — Correct Option is ({OPTION_LETTERS[currentQuestion.correctIndex]}){' '}
                            {currentQuestion.options[currentQuestion.correctIndex]}
                          </>
                        )}
                      </p>

                      {!currentAnswer.isCorrect && (
                        <button
                          type="button"
                          onClick={handleRetryQuestion}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white text-rose-700 border border-rose-300 hover:bg-rose-100 text-xs font-bold transition-colors"
                        >
                          <RotateCcw className="h-3.5 w-3.5" /> Try Again
                        </button>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed opacity-95">
                      <span className="font-bold">Reason: </span>
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>

              {/* Desktop Bottom Controls Bar (matching reference image) */}
              <div className="hidden lg:flex items-center justify-between bg-white rounded-2xl border border-gray-200 px-5 py-3.5 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setView('topics')}
                    className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <BookOpen className="h-4 w-4 text-blue-700" /> All Topics
                  </button>
                  {isAnswered && (
                    <button
                      type="button"
                      onClick={handleRetryQuestion}
                      className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="h-4 w-4" /> Retry Question
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={currentIndex === 0}
                    className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-sm font-bold inline-flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" /> Previous
                  </button>

                  {currentIndex < activeTopic.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={goNext}
                      className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold inline-flex items-center gap-1 shadow-sm transition-colors"
                    >
                      Next <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setView(analytics.allCompleted ? 'report' : 'topics')}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      {analytics.allCompleted ? 'View Final Score' : 'Next Topic'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT QUESTION PALETTE SIDEBAR (Desktop 4 cols) */}
            <aside className="hidden lg:block lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm sticky top-20 max-h-[calc(100vh-6rem)] overflow-hidden">
              {renderPaletteContent()}
            </aside>
          </div>

          {/* Mobile Sticky Bottom Navigation Bar */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 px-3.5 py-2.5 shadow-[0_-4px_15px_rgba(0,0,0,0.06)] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="flex-1 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-800 text-xs font-bold inline-flex items-center justify-center gap-1 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="px-3.5 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold inline-flex items-center gap-1"
            >
              <Grid className="h-4 w-4" />
              {currentQuestion.number}/{activeTopic.questions.length}
            </button>

            {currentIndex < activeTopic.questions.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="flex-1 py-2.5 rounded-xl bg-blue-700 active:bg-blue-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1 shadow-sm"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setView(analytics.allCompleted ? 'report' : 'topics')}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1 shadow-sm"
              >
                {analytics.allCompleted ? 'Final Report' : 'Topics'}
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Mobile Slide-Over Question Palette Drawer */}
          {mobilePaletteOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
              <div
                onClick={() => setMobilePaletteOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
              />
              <div className="relative z-10 w-[86vw] max-w-sm bg-white h-full p-5 shadow-2xl flex flex-col">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Question Palette
                    </p>
                    <p className="text-sm font-extrabold text-gray-900">{activeTopic.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobilePaletteOpen(false)}
                    className="p-1.5 rounded-lg bg-gray-100 text-gray-700"
                    aria-label="Close palette"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">{renderPaletteContent()}</div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          VIEW 4: SCORE RESULT & STRONG / WEAK ZONES REPORT
         ===================================================================== */}
      {view === 'report' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
          {/* Summary Score Header */}
          <div className="rounded-2xl bg-gradient-to-r from-gray-950 via-blue-950 to-blue-900 text-white p-6 sm:p-8 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-800/80 border border-blue-500/40 text-sky-200 text-xs font-bold uppercase tracking-wider mb-2.5">
                  <Trophy className="h-3.5 w-3.5" />
                  {analytics.allCompleted
                    ? `All ${TOTAL_PRACTICE_QUESTIONS} Practice Questions Completed!`
                    : 'Live Performance Diagnostics'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  {studentName}&apos;s ICSE Java Practice Report
                </h2>
                <p className="text-sm text-blue-200 mt-1">
                  {analytics.allCompleted
                    ? 'Your complete score and topic diagnostics have been saved to Subhasis Sir’s dashboard.'
                    : `Solved ${analytics.totalAnswered} of ${analytics.totalQuestions} questions across ${PRACTICE_TOPICS.length} topics. Complete all topics for your full final report.`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setView('topics')}
                className="shrink-0 px-5 py-3 rounded-xl bg-white text-blue-900 hover:bg-blue-50 font-bold text-sm shadow-sm inline-flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Topics
              </button>
            </div>

            {/* 4 Key Score Cards */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-xl bg-white/10 border border-blue-400/25 p-4">
                <p className="text-xs font-semibold text-blue-200">Current Score</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {analytics.totalCorrect}
                  <span className="text-base font-semibold text-blue-300">
                    /{analytics.totalQuestions}
                  </span>
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-blue-400/25 p-4">
                <p className="text-xs font-semibold text-blue-200">Accuracy (Solved)</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-300 mt-1">
                  {analytics.overallPercent}%
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-blue-400/25 p-4">
                <p className="text-xs font-semibold text-blue-200">First-Try Accuracy</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-sky-300 mt-1">
                  {analytics.firstTryPercent}%
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-blue-400/25 p-4">
                <p className="text-xs font-semibold text-blue-200">Wrong Pending</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-rose-300 mt-1">
                  {analytics.totalWrong}
                </p>
              </div>
            </div>
          </div>

          {/* Strong / Moderate / Weak Zones Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Strong Zones */}
            <div className="bg-white rounded-2xl border-2 border-emerald-200 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-emerald-900">Strong Zones</h3>
                  <p className="text-xs text-emerald-700">Mastery ≥ 80%</p>
                </div>
              </div>
              {analytics.strongZones.length === 0 ? (
                <p className="text-xs text-gray-500 italic">
                  Score 80%+ in any topic to see it highlighted here.
                </p>
              ) : (
                <ul className="space-y-2">
                  {analytics.strongZones.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 text-emerald-900 text-sm font-semibold"
                    >
                      <span>{t.title}</span>
                      <span className="font-mono text-xs font-bold">{t.effectiveScore}%</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Moderate Zones */}
            <div className="bg-white rounded-2xl border-2 border-amber-200 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-lg bg-amber-100 text-amber-700">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-amber-900">Moderate Zones</h3>
                  <p className="text-xs text-amber-700">60% – 79% (Needs Polishing)</p>
                </div>
              </div>
              {analytics.moderateZones.length === 0 ? (
                <p className="text-xs text-gray-500 italic">
                  No topics currently in the moderate zone.
                </p>
              ) : (
                <ul className="space-y-2">
                  {analytics.moderateZones.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-amber-50 text-amber-900 text-sm font-semibold"
                    >
                      <span>{t.title}</span>
                      <button
                        type="button"
                        onClick={() => openTopic(t.id, t.wrong > 0 ? 'wrong' : 'all')}
                        className="text-xs font-bold underline text-amber-800"
                      >
                        Practice →
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Weak Zones */}
            <div className="bg-white rounded-2xl border-2 border-rose-200 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-lg bg-rose-100 text-rose-700">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-rose-900">Weak Zones</h3>
                  <p className="text-xs text-rose-700">Below 60% (Priority Revision)</p>
                </div>
              </div>
              {analytics.weakZones.length === 0 ? (
                <p className="text-xs text-gray-500 italic">
                  Great job — no weak zones flagged yet!
                </p>
              ) : (
                <ul className="space-y-2">
                  {analytics.weakZones.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-rose-50 text-rose-900 text-sm font-semibold"
                    >
                      <span>{t.title}</span>
                      <button
                        type="button"
                        onClick={() => openTopic(t.id, t.wrong > 0 ? 'wrong' : 'all')}
                        className="text-xs font-bold underline text-rose-700"
                      >
                        Fix Now →
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Topic-by-Topic Detailed Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
              <h3 className="font-extrabold text-blue-900 text-base sm:text-lg">
                Topic-Wise Breakdown (All {PRACTICE_TOPICS.length} Categories)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                  <tr>
                    <th className="px-4 py-3 text-left font-bold">Topic</th>
                    <th className="px-4 py-3 text-center font-bold">Solved</th>
                    <th className="px-4 py-3 text-center font-bold">Right</th>
                    <th className="px-4 py-3 text-center font-bold">Wrong</th>
                    <th className="px-4 py-3 text-center font-bold">1st-Try %</th>
                    <th className="px-4 py-3 text-right font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {analytics.topicStats.map((t) => (
                    <tr key={t.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-bold text-gray-900">{t.title}</td>
                      <td className="px-4 py-3 text-center font-mono">
                        {t.answered}/{t.total}
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-emerald-700">
                        {t.correct}
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-rose-600">
                        {t.wrong}
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-blue-800">
                        {t.answered > 0 ? `${t.firstTryAccuracy}%` : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openTopic(t.id, t.wrong > 0 ? 'wrong' : 'all')}
                          className="text-xs font-bold text-blue-700 hover:text-blue-900 underline"
                        >
                          {t.wrong > 0 ? 'Retry Wrong' : t.answered < t.total ? 'Continue' : 'Review'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};

export default PracticePage;