import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { db } from '../firebase';
import { PRACTICE_TOPICS, TOTAL_PRACTICE_QUESTIONS } from '../data/class10PracticeMcqs';
import {
  Code,
  ArrowLeft,
  RefreshCw,
  Download,
  Search,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Users,
  Trophy,
  Target,
  ChevronDown,
  ChevronUp,
  LogOut,
  Lock,
  BarChart3,
  Clock,
  Filter,
} from 'lucide-react';

const ADMIN_EMAIL = 'piandpixels@gmail.com';

const formatDateTime = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
};

const getZoneBadgeStyle = (zone) => {
  if (zone === 'strong') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (zone === 'moderate') return 'bg-amber-50 text-amber-800 border-amber-200';
  if (zone === 'weak') return 'bg-rose-50 text-rose-700 border-rose-200';
  return 'bg-gray-100 text-gray-500 border-gray-200';
};

const isSessionCompleted = (session) =>
  !!session.completedAll && (session.totalAnswered || 0) >= TOTAL_PRACTICE_QUESTIONS;

const PracticeAnalyticsPage = ({ onBackHome }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [sessions, setSessions] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  // Filters & UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'completed' | 'in-progress' | 'has-weak'
  const [weakTopicFilter, setWeakTopicFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent'); // 'recent' | 'score-desc' | 'score-asc' | 'answered-desc' | 'name-asc'
  const [expandedIds, setExpandedIds] = useState({});
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'ICSE Java Practice Analytics — Pi & Pixels Admin';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Listen to Firebase Auth state (automatically detects if already signed in via AdminPage)
  useEffect(() => {
    if (!db) {
      setAuthLoading(false);
      return;
    }
    try {
      const auth = getAuth();
      const unsub = onAuthStateChanged(auth, (u) => {
        setUser(u);
        setAuthLoading(false);
      });
      return () => unsub();
    } catch (err) {
      console.error('Firebase Auth init error:', err);
      setAuthLoading(false);
    }
  }, []);

  const isAuthorizedAdmin =
    user && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const fetchSessions = useCallback(async () => {
    if (!db || !isAuthorizedAdmin) return;
    setLoadingData(true);
    setDataError('');
    try {
      let snap;
      try {
        const q = query(
          collection(db, 'icse_practice_sessions'),
          orderBy('lastUpdatedAt', 'desc')
        );
        snap = await getDocs(q);
      } catch {
        // Fallback if index or field is missing on older docs
        snap = await getDocs(collection(db, 'icse_practice_sessions'));
      }

      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setSessions(list);
    } catch (err) {
      console.error('Error loading practice sessions:', err);
      setDataError(
        'Could not fetch records. Ensure Firestore rules grant read access to piandpixels@gmail.com.'
      );
    } finally {
      setLoadingData(false);
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (isAuthorizedAdmin) {
      fetchSessions();
    }
  }, [isAuthorizedAdmin, fetchSessions]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      const auth = getAuth();
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (cred.user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        await signOut(auth);
        setAuthError(`Access restricted strictly to ${ADMIN_EMAIL}.`);
      }
    } catch (err) {
      setAuthError('Invalid email or password. Please try again.');
      console.error(err);
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(getAuth());
      setSessions([]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRecord = async (record) => {
    const ok = window.confirm(
      `Delete practice record for "${record.studentName || 'Unnamed'}"? This cannot be undone.`
    );
    if (!ok) return;
    setDeletingId(record.id);
    try {
      await deleteDoc(doc(db, 'icse_practice_sessions', record.id));
      setSessions((prev) => prev.filter((s) => s.id !== record.id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete record. Check console/permissions.');
    } finally {
      setDeletingId(null);
    }
  };

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Class-wide aggregate insights across all fetched student sessions
  const classInsights = useMemo(() => {
    const totalStudents = sessions.length;
    const completedCount = sessions.filter(isSessionCompleted).length;
    const activeStudents = sessions.filter((s) => (s.totalAnswered || 0) > 0);

    const avgOverall =
      activeStudents.length > 0
        ? Math.round(
            activeStudents.reduce((sum, s) => sum + (s.overallPercent || 0), 0) /
              activeStudents.length
          )
        : 0;

    const avgFirstTry =
      activeStudents.length > 0
        ? Math.round(
            activeStudents.reduce((sum, s) => sum + (s.firstTryPercent || 0), 0) /
              activeStudents.length
          )
        : 0;

    const topicAggregates = PRACTICE_TOPICS.map((topic) => {
      let attemptedBy = 0;
      let accSum = 0;
      let weakCount = 0;
      let strongCount = 0;

      sessions.forEach((s) => {
        const tb = s.topicBreakdown?.[topic.id];
        if (tb && (tb.answered || 0) > 0) {
          attemptedBy++;
          accSum += tb.accuracy || 0;
          if (tb.zone === 'weak') weakCount++;
          if (tb.zone === 'strong') strongCount++;
        }
      });

      const avgAccuracy = attemptedBy > 0 ? Math.round(accSum / attemptedBy) : null;
      return {
        id: topic.id,
        title: topic.title,
        attemptedBy,
        avgAccuracy,
        weakCount,
        strongCount,
      };
    });

    const attemptedTopics = topicAggregates.filter((t) => t.attemptedBy > 0);
    const toughestTopic =
      attemptedTopics.length > 0
        ? [...attemptedTopics].sort((a, b) => {
            if (b.weakCount !== a.weakCount) return b.weakCount - a.weakCount;
            return (a.avgAccuracy ?? 100) - (b.avgAccuracy ?? 100);
          })[0]
        : null;

    return {
      totalStudents,
      completedCount,
      avgOverall,
      avgFirstTry,
      topicAggregates,
      toughestTopic,
    };
  }, [sessions]);

  // Filtered & sorted student list
  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = sessions.filter((s) => {
      const nameMatch = !q || (s.studentName || '').toLowerCase().includes(q);
      if (!nameMatch) return false;

      const completed = isSessionCompleted(s);
      if (statusFilter === 'completed' && !completed) return false;
      if (statusFilter === 'in-progress' && completed) return false;
      if (statusFilter === 'has-weak' && !(s.weakZones && s.weakZones.length > 0)) {
        return false;
      }

      if (weakTopicFilter !== 'all') {
        const tb = s.topicBreakdown?.[weakTopicFilter];
        if (!tb || tb.zone !== 'weak') return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'score-desc') return (b.totalCorrect || 0) - (a.totalCorrect || 0);
      if (sortBy === 'score-asc') return (a.totalCorrect || 0) - (b.totalCorrect || 0);
      if (sortBy === 'answered-desc') return (b.totalAnswered || 0) - (a.totalAnswered || 0);
      if (sortBy === 'name-asc') {
        return (a.studentName || '').localeCompare(b.studentName || '');
      }
      // default 'recent'
      return (b.lastUpdatedAt || b.startedAt || '').localeCompare(
        a.lastUpdatedAt || a.startedAt || ''
      );
    });
  }, [sessions, searchQuery, statusFilter, weakTopicFilter, sortBy]);

  // Export filtered records to CSV
  const handleExportCsv = () => {
    const headers = [
      'Student Name',
      'Status',
      'Answered',
      'Total Questions',
      'Correct',
      'Wrong',
      'Accuracy %',
      'First-Try Accuracy %',
      'Strong Zones',
      'Moderate Zones',
      'Weak Zones',
      ...PRACTICE_TOPICS.map((t) => `${t.title} (Correct/Answered)`),
      'Started At',
      'Last Updated At',
    ];

    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredSessions.map((s) => [
      s.studentName || '',
      isSessionCompleted(s) ? 'Completed' : 'In Progress',
      s.totalAnswered ?? 0,
      TOTAL_PRACTICE_QUESTIONS,
      s.totalCorrect ?? 0,
      s.totalWrong ?? 0,
      s.overallPercent ?? 0,
      s.firstTryPercent ?? 0,
      (s.strongZones || []).join('; '),
      (s.moderateZones || []).join('; '),
      (s.weakZones || []).join('; '),
      ...PRACTICE_TOPICS.map((t) => {
        const tb = s.topicBreakdown?.[t.id];
        return tb ? `${tb.correct}/${tb.answered} (${tb.accuracy}%)` : '0/0';
      }),
      formatDateTime(s.startedAt),
      formatDateTime(s.lastUpdatedAt),
    ]);

    const csvContent = [
      headers.map(escapeCsv).join(','),
      ...rows.map((r) => r.map(escapeCsv).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `icse_java_practice_report_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="bg-blue-700 hover:bg-blue-800 p-1.5 sm:p-2 rounded-lg shrink-0 transition-colors"
              aria-label="Back to Home"
            >
              <Code className="text-white h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-extrabold text-blue-900 leading-tight truncate">
                ICSE Java Practice Analytics
              </h1>
              <p className="text-[10px] sm:text-xs font-semibold text-gray-500 truncate">
                Pi &amp; Pixels • Student Performance Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#/admin"
              className="hidden sm:inline-flex items-center px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Inquiries Admin
            </a>
            <a
              href="#/practice"
              className="hidden md:inline-flex items-center px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
            >
              Open Quiz Page
            </a>
            {isAuthorizedAdmin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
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

      {/* Loading Auth */}
      {authLoading ? (
        <main className="flex-1 flex items-center justify-center p-8">
          <p className="text-sm font-semibold text-gray-500">Checking admin session...</p>
        </main>
      ) : !isAuthorizedAdmin ? (
        /* Admin Login Gate */
        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
            <div className="bg-gradient-to-r from-gray-950 via-blue-950 to-blue-900 p-6 text-white">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-800/80 border border-blue-500/40 text-sky-200 text-[11px] font-bold uppercase tracking-wider mb-3">
                <Lock className="h-3.5 w-3.5" /> Protected Teacher Dashboard
              </div>
              <h2 className="text-2xl font-extrabold">Sign In to View Practice Data</h2>
              <p className="text-xs text-blue-200 mt-1">
                Restricted to authorized admin ({ADMIN_EMAIL})
              </p>
            </div>

            <form onSubmit={handleLogin} className="p-6 space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-3.5 py-2.5 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                />
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={signingIn}
                className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold text-sm shadow-md transition-colors disabled:opacity-70"
              >
                {signingIn ? 'Signing In...' : 'Open Practice Dashboard'}
              </button>
            </form>
          </div>
        </main>
      ) : (
        /* Main Organized Analytics Dashboard */
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Top Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Student Practice Records
              </h2>
              <p className="text-sm text-gray-600 mt-0.5">
                Live data from{' '}
                <span className="font-mono text-xs bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded border border-blue-200">
                  icse_practice_sessions
                </span>{' '}
                • {TOTAL_PRACTICE_QUESTIONS} MCQs across {PRACTICE_TOPICS.length} topics
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={fetchSessions}
                disabled={loadingData}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 text-xs sm:text-sm font-bold shadow-xs transition-colors disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 text-blue-700 ${loadingData ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredSessions.length === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                Export CSV ({filteredSessions.length})
              </button>
            </div>
          </div>

          {dataError && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
              {dataError}
            </div>
          )}

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Total Students
                </span>
                <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                  <Users className="h-4 w-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {classInsights.totalStudents}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {classInsights.completedCount} completed all {TOTAL_PRACTICE_QUESTIONS} Qs
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Avg Accuracy
                </span>
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                  <Trophy className="h-4 w-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">
                {classInsights.avgOverall}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Across all active attempts
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  1st-Try Accuracy
                </span>
                <div className="p-2 rounded-lg bg-sky-50 text-sky-700">
                  <Target className="h-4 w-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-900">
                {classInsights.avgFirstTry}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Before any retries
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Most Common Weak Topic
                </span>
                <div className="p-2 rounded-lg bg-rose-50 text-rose-700">
                  <AlertTriangle className="h-4 w-4" />
                </div>
              </div>
              <p className="text-lg sm:text-xl font-extrabold text-rose-700 truncate">
                {classInsights.toughestTopic ? classInsights.toughestTopic.title : '—'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {classInsights.toughestTopic
                  ? `${classInsights.toughestTopic.weakCount} student(s) in Weak Zone`
                  : 'Waiting for attempts'}
              </p>
            </div>
          </div>

          {/* Class-Wide Topic Mastery Overview */}
          <section className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-700" />
                <h3 className="text-base sm:text-lg font-extrabold text-blue-900">
                  Class-Wide Mastery by Topic (All {PRACTICE_TOPICS.length} Topics)
                </h3>
              </div>
              <span className="text-xs text-gray-500 font-medium">
                Click any weak topic below to filter struggling students
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {classInsights.topicAggregates.map((t) => {
                const isFiltered = weakTopicFilter === t.id;
                const barColor =
                  t.avgAccuracy === null
                    ? 'bg-gray-300'
                    : t.avgAccuracy >= 80
                    ? 'bg-emerald-500'
                    : t.avgAccuracy >= 60
                    ? 'bg-amber-500'
                    : 'bg-rose-500';

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setWeakTopicFilter(isFiltered ? 'all' : t.id)
                    }
                    className={`text-left rounded-xl p-3.5 border transition-all ${
                      isFiltered
                        ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500'
                        : 'bg-gray-50/70 border-gray-200 hover:border-blue-300 hover:bg-blue-50/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-sm font-bold text-gray-900 truncate">
                        {t.title}
                      </span>
                      <span className="font-mono text-xs font-extrabold text-blue-900">
                        {t.avgAccuracy !== null ? `${t.avgAccuracy}%` : '—'}
                      </span>
                    </div>

                    <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden mb-2">
                      <div
                        className={`h-full rounded-full transition-all ${barColor}`}
                        style={{ width: `${t.avgAccuracy ?? 0}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-semibold text-gray-600">
                      <span>{t.attemptedBy} attempted</span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-emerald-700">{t.strongCount} strong</span>
                        <span>•</span>
                        <span className="text-rose-600">{t.weakCount} weak</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Search, Filter & Sort Controls */}
          <section className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search by name */}
              <div className="relative">
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student name..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                />
              </div>

              {/* Status Filter */}
              <div className="relative flex items-center">
                <Filter className="h-4 w-4 text-gray-400 absolute left-3 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
                >
                  <option value="all">Status: All Students</option>
                  <option value="completed">Completed All {TOTAL_PRACTICE_QUESTIONS}</option>
                  <option value="in-progress">In Progress</option>
                  <option value="has-weak">Has Weak Zones</option>
                </select>
              </div>

              {/* Weak Topic Filter */}
              <select
                value={weakTopicFilter}
                onChange={(e) => setWeakTopicFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="all">Weak Topic: Any</option>
                {PRACTICE_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    Weak in {t.title}
                  </option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="recent">Sort: Most Recent</option>
                <option value="score-desc">Sort: Highest Score</option>
                <option value="score-asc">Sort: Lowest Score</option>
                <option value="answered-desc">Sort: Most Solved</option>
                <option value="name-asc">Sort: Name (A → Z)</option>
              </select>
            </div>
          </section>

          {/* Student Records List (Expandable Cards) */}
          <section className="space-y-3.5">
            {loadingData ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500 text-sm font-semibold">
                Loading student practice records...
              </div>
            ) : filteredSessions.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <Users className="h-10 w-10 text-blue-300 mx-auto mb-3" />
                <p className="text-base font-bold text-gray-800">No matching practice records</p>
                <p className="text-sm text-gray-500 mt-1">
                  {sessions.length === 0
                    ? 'Records will appear here automatically as soon as students start practicing.'
                    : 'Try clearing your search or topic filter.'}
                </p>
              </div>
            ) : (
              filteredSessions.map((s) => {
                const isExpanded = !!expandedIds[s.id];
                const totalQ = TOTAL_PRACTICE_QUESTIONS;
                const answered = s.totalAnswered || 0;
                const progressPct = Math.min(100, Math.round((answered / totalQ) * 100));
                const completed = isSessionCompleted(s);

                return (
                  <div
                    key={s.id}
                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:border-blue-300"
                  >
                    {/* Card Summary Row */}
                    <div className="p-4 sm:p-5">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        {/* Student Identity & Progress */}
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base sm:text-lg font-extrabold text-gray-900">
                              {s.studentName || 'Unnamed Student'}
                            </h4>
                            {completed ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="h-3 w-3" /> Completed
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                                In Progress ({progressPct}%)
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="h-3.5 w-3.5" />
                              {formatDateTime(s.lastUpdatedAt || s.startedAt)}
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="max-w-md">
                            <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  completed ? 'bg-emerald-500' : 'bg-blue-600'
                                }`}
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                          </div>

                          {/* Strong & Weak Zone Chips */}
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {(s.strongZones || []).map((z) => (
                              <span
                                key={`s-${z}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200"
                              >
                                <TrendingUp className="h-3 w-3" /> {z}
                              </span>
                            ))}
                            {(s.weakZones || []).map((z) => (
                              <span
                                key={`w-${z}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200"
                              >
                                <AlertTriangle className="h-3 w-3" /> {z}
                              </span>
                            ))}
                            {!s.strongZones?.length && !s.weakZones?.length && (
                              <span className="text-xs text-gray-400 italic">
                                {answered === 0 ? 'No questions answered yet' : 'Moderate across attempted topics'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Right Numeric Metrics + Actions */}
                        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-5 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                          <div className="flex items-center gap-4 text-center">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                Solved
                              </p>
                              <p className="font-mono text-sm font-extrabold text-gray-900">
                                {answered}/{totalQ}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                Score
                              </p>
                              <p className="font-mono text-sm font-extrabold text-emerald-700">
                                {s.totalCorrect || 0}✓{' '}
                                <span className="text-rose-600">{s.totalWrong || 0}✗</span>
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                1st-Try
                              </p>
                              <p className="font-mono text-sm font-extrabold text-blue-800">
                                {s.firstTryPercent || 0}%
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleExpand(s.id)}
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-colors"
                            >
                              {isExpanded ? (
                                <>
                                  Hide Topics <ChevronUp className="h-4 w-4" />
                                </>
                              ) : (
                                <>
                                  Topic Details <ChevronDown className="h-4 w-4" />
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteRecord(s)}
                              disabled={deletingId === s.id}
                              className="p-2 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors disabled:opacity-50"
                              aria-label={`Delete ${s.studentName}`}
                              title="Delete record"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Per-Topic Detailed Breakdown */}
                    {isExpanded && (
                      <div className="bg-gray-50 border-t border-gray-200 p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-gray-500">
                          <span className="font-bold uppercase tracking-wider text-blue-900">
                            {PRACTICE_TOPICS.length}-Topic Detailed Breakdown — {s.studentName}
                          </span>
                          <span>Started: {formatDateTime(s.startedAt)}</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {PRACTICE_TOPICS.map((topic) => {
                            const tb = s.topicBreakdown?.[topic.id] || {
                              answered: 0,
                              correct: 0,
                              wrong: 0,
                              firstTryCorrect: 0,
                              accuracy: 0,
                              zone: 'unattempted',
                            };
                            return (
                              <div
                                key={topic.id}
                                className="bg-white rounded-xl border border-gray-200 p-3.5 space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-bold text-sm text-gray-900 truncate">
                                    {topic.title}
                                  </span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getZoneBadgeStyle(
                                      tb.zone
                                    )}`}
                                  >
                                    {tb.zone === 'unattempted' ? 'Left' : tb.zone}
                                  </span>
                                </div>

                                <div className="grid grid-cols-3 gap-1 text-center bg-gray-50 rounded-lg p-2 text-xs">
                                  <div>
                                    <p className="text-[10px] text-gray-500">Solved</p>
                                    <p className="font-mono font-bold text-gray-900">
                                      {tb.answered}/{topic.questions.length}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] text-gray-500">Right/Wrong</p>
                                    <p className="font-mono font-bold">
                                      <span className="text-emerald-700">{tb.correct}</span>/
                                      <span className="text-rose-600">{tb.wrong}</span>
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] text-gray-500">1st Try</p>
                                    <p className="font-mono font-bold text-blue-800">
                                      {tb.firstTryCorrect}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </section>
        </main>
      )}
    </div>
  );
};

export default PracticeAnalyticsPage;