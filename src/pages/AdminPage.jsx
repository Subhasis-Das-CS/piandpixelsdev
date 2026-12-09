import React, { useState, useEffect, useMemo } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import {
  Code,
  ArrowLeft,
  LogOut,
  Lock,
  Mail,
  Phone,
  MessageCircle,
  Search,
  Trash2,
  Download,
  Clock,
  Users,
  UserCheck,
  Inbox,
  Save,
  Calendar,
  GraduationCap,
  AlertCircle,
  Check,
  Trophy,
  Target,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Megaphone,
  ExternalLink,
} from 'lucide-react';
import { db, auth } from '../firebase';
import { PRACTICE_TOPICS } from '../data/class10PracticeMcqs';

const STATUS_OPTIONS = [
  { value: 'new', label: 'New', badge: 'bg-blue-100 text-blue-800 border-blue-200' },
  { value: 'contacted', label: 'Contacted', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
  { value: 'enrolled', label: 'Enrolled', badge: 'bg-green-100 text-green-800 border-green-200' },
  { value: 'archived', label: 'Archived', badge: 'bg-gray-100 text-gray-600 border-gray-200' },
];

const SOURCE_META = {
  'school-ad-modal': {
    label: 'School Ad Modal',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  'school-page-form': {
    label: 'School Page Form',
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  'website-form': {
    label: 'Main Website',
    badge: 'bg-gray-100 text-gray-700 border-gray-200',
  },
};

const getStatusStyle = (status) => {
  const found = STATUS_OPTIONS.find((s) => s.value === (status || 'new'));
  return found || STATUS_OPTIONS[0];
};

const getSourceMeta = (source) => {
  return SOURCE_META[source] || SOURCE_META['website-form'];
};

const getZoneBadgeStyle = (zone) => {
  if (zone === 'strong') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (zone === 'moderate') return 'bg-amber-50 text-amber-800 border-amber-200';
  if (zone === 'weak') return 'bg-rose-50 text-rose-700 border-rose-200';
  return 'bg-gray-100 text-gray-500 border-gray-200';
};

const formatDateTime = (isoString) => {
  if (!isoString) return 'Date unavailable';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return isoString;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const buildWhatsAppLink = (phone, name, grade) => {
  const digits = String(phone || '').replace(/\D/g, '');
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const text = `Hello ${name || ''}, thank you for your inquiry at Pi & Pixels (Academy of Computer Science) regarding ${grade || 'our courses'}. Let's connect to discuss batch timings and enrollment details. - Subhasis Sir`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
};

const AdminPage = ({ onBackHome }) => {
  // Active Dashboard Tab: 'inquiries' | 'practice'
  const [activeTab, setActiveTab] = useState('inquiries');

  // Auth state
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  // Inquiry Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [boardFilter, setBoardFilter] = useState('all');
  const [sessionFilter, setSessionFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');

  // Inline note editing & delete confirmation (Inquiries)
  const [noteDrafts, setNoteDrafts] = useState({});
  const [savedNoteId, setSavedNoteId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Practice Sessions state (icse_practice_sessions)
  const [practiceSessions, setPracticeSessions] = useState([]);
  const [practiceLoading, setPracticeLoading] = useState(false);
  const [practiceError, setPracticeError] = useState('');
  const [practiceSearch, setPracticeSearch] = useState('');
  const [practiceStatusFilter, setPracticeStatusFilter] = useState('all'); // 'all' | 'completed' | 'in-progress' | 'has-weak'
  const [weakTopicFilter, setWeakTopicFilter] = useState('all');
  const [practiceSortBy, setPracticeSortBy] = useState('recent');
  const [expandedStudentIds, setExpandedStudentIds] = useState({});
  const [confirmDeletePracticeId, setConfirmDeletePracticeId] = useState(null);

  // Listen to Firebase Auth state
  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // Subscribe to Firestore inquiries in real time once authenticated
  useEffect(() => {
    if (!user || !db) {
      setInquiries([]);
      return;
    }

    setDataLoading(true);
    setDataError('');

    const unsub = onSnapshot(
      collection(db, 'inquiries'),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          status: 'new',
          adminNote: '',
          source: 'website-form',
          ...d.data(),
        }));

        list.sort((a, b) => {
          const tA = a.submittedAt ? new Date(a.submittedAt).getTime() : 0;
          const tB = b.submittedAt ? new Date(b.submittedAt).getTime() : 0;
          return tB - tA;
        });

        setInquiries(list);
        setDataLoading(false);
      },
      (err) => {
        console.error('Firestore read error (inquiries):', err);
        setDataError(
          'Permission denied or unable to load inquiries. Make sure Firestore Security Rules allow signed-in admin reads.'
        );
        setDataLoading(false);
      }
    );

    return () => unsub();
  }, [user]);

  // Subscribe to Firestore icse_practice_sessions in real time once authenticated
  useEffect(() => {
    if (!user || !db) {
      setPracticeSessions([]);
      return;
    }

    setPracticeLoading(true);
    setPracticeError('');

    const unsub = onSnapshot(
      collection(db, 'icse_practice_sessions'),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        list.sort((a, b) => {
          const tA = new Date(a.lastUpdatedAt || a.startedAt || 0).getTime();
          const tB = new Date(b.lastUpdatedAt || b.startedAt || 0).getTime();
          return tB - tA;
        });

        setPracticeSessions(list);
        setPracticeLoading(false);
      },
      (err) => {
        console.error('Firestore read error (icse_practice_sessions):', err);
        setPracticeError(
          'Unable to load practice sessions. Ensure Firestore Security Rules allow admin read access on icse_practice_sessions.'
        );
        setPracticeLoading(false);
      }
    );

    return () => unsub();
  }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
    } catch (err) {
      console.error('Login error:', err);
      setLoginError('Invalid email or password. Check your Firebase Auth admin credentials.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (auth) await signOut(auth);
  };

  // Inquiry handlers
  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), { status: newStatus });
    } catch (err) {
      console.error('Failed to update status:', err);
      setDataError('Could not update status. Check Firestore write permissions.');
    }
  };

  const handleSaveNote = async (id, currentSavedNote) => {
    const text = noteDrafts[id] !== undefined ? noteDrafts[id] : currentSavedNote || '';
    try {
      await updateDoc(doc(db, 'inquiries', id), { adminNote: text.trim() });
      setSavedNoteId(id);
      setTimeout(() => setSavedNoteId(null), 1800);
    } catch (err) {
      console.error('Failed to save note:', err);
      setDataError('Could not save note. Check Firestore write permissions.');
    }
  };

  const handleDeleteInquiry = async (id) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setConfirmDeleteId(null);
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
      setDataError('Could not delete inquiry. Check Firestore delete permissions.');
    }
  };

  // Practice session delete handler
  const handleDeletePracticeSession = async (id) => {
    try {
      await deleteDoc(doc(db, 'icse_practice_sessions', id));
      setConfirmDeletePracticeId(null);
    } catch (err) {
      console.error('Failed to delete practice session:', err);
      setPracticeError('Could not delete practice record. Check Firestore delete permissions.');
    }
  };

  const toggleExpandStudent = (id) => {
    setExpandedStudentIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Inquiry Summary counts
  const stats = useMemo(() => {
    return {
      total: inquiries.length,
      newCount: inquiries.filter((i) => (i.status || 'new') === 'new').length,
      contacted: inquiries.filter((i) => i.status === 'contacted').length,
      enrolled: inquiries.filter((i) => i.status === 'enrolled').length,
      adLeads: inquiries.filter(
        (i) => i.source === 'school-ad-modal' || i.source === 'school-page-form'
      ).length,
    };
  }, [inquiries]);

  const boards = useMemo(() => {
    const set = new Set(inquiries.map((i) => i.board).filter(Boolean));
    return Array.from(set).sort();
  }, [inquiries]);

  const sessions = useMemo(() => {
    const set = new Set(inquiries.map((i) => i.session).filter(Boolean));
    return Array.from(set).sort();
  }, [inquiries]);

  // Filtered inquiries
  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const itemStatus = item.status || 'new';
      const itemSource = item.source || 'website-form';
      if (statusFilter !== 'all' && itemStatus !== statusFilter) return false;
      if (boardFilter !== 'all' && item.board !== boardFilter) return false;
      if (sessionFilter !== 'all' && item.session !== sessionFilter) return false;
      if (sourceFilter !== 'all' && itemSource !== sourceFilter) return false;

      if (!q) return true;
      const haystack = [
        item.name,
        item.phone,
        item.grade,
        item.board,
        item.session,
        item.message,
        item.adminNote,
        itemSource,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [inquiries, searchQuery, statusFilter, boardFilter, sessionFilter, sourceFilter]);

  // Class-wide Practice Insights
  const practiceInsights = useMemo(() => {
    const totalStudents = practiceSessions.length;
    const completedCount = practiceSessions.filter((s) => s.completedAll).length;
    const activeStudents = practiceSessions.filter((s) => (s.totalAnswered || 0) > 0);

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

      practiceSessions.forEach((s) => {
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
  }, [practiceSessions]);

  // Filtered & sorted practice records
  const filteredPracticeSessions = useMemo(() => {
    const q = practiceSearch.trim().toLowerCase();

    const filtered = practiceSessions.filter((s) => {
      if (q && !(s.studentName || '').toLowerCase().includes(q)) return false;

      if (practiceStatusFilter === 'completed' && !s.completedAll) return false;
      if (practiceStatusFilter === 'in-progress' && s.completedAll) return false;
      if (
        practiceStatusFilter === 'has-weak' &&
        !(s.weakZones && s.weakZones.length > 0)
      ) {
        return false;
      }

      if (weakTopicFilter !== 'all') {
        const tb = s.topicBreakdown?.[weakTopicFilter];
        if (!tb || tb.zone !== 'weak') return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (practiceSortBy === 'score-desc') return (b.totalCorrect || 0) - (a.totalCorrect || 0);
      if (practiceSortBy === 'score-asc') return (a.totalCorrect || 0) - (b.totalCorrect || 0);
      if (practiceSortBy === 'answered-desc') return (b.totalAnswered || 0) - (a.totalAnswered || 0);
      if (practiceSortBy === 'name-asc') {
        return (a.studentName || '').localeCompare(b.studentName || '');
      }
      return (b.lastUpdatedAt || b.startedAt || '').localeCompare(
        a.lastUpdatedAt || a.startedAt || ''
      );
    });
  }, [
    practiceSessions,
    practiceSearch,
    practiceStatusFilter,
    weakTopicFilter,
    practiceSortBy,
  ]);

  // Export Inquiries CSV
  const handleExportInquiriesCSV = () => {
    const headers = [
      'Submitted At',
      'Status',
      'Source',
      'Student Name',
      'Phone',
      'Board',
      'Class / Program',
      'Session',
      'Message',
      'Admin Note',
    ];

    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredInquiries.map((i) =>
      [
        formatDateTime(i.submittedAt),
        i.status || 'new',
        getSourceMeta(i.source).label,
        i.name,
        i.phone,
        i.board,
        i.grade,
        i.session,
        i.message,
        i.adminNote,
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pi-and-pixels-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Export Practice Results CSV
  const handleExportPracticeCSV = () => {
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
      ...PRACTICE_TOPICS.map((t) => `${t.title} (Right/Solved)`),
      'Started At',
      'Last Updated At',
    ];

    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredPracticeSessions.map((s) =>
      [
        s.studentName || '',
        s.completedAll ? 'Completed' : 'In Progress',
        s.totalAnswered ?? 0,
        s.totalQuestions ?? 240,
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
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pi-and-pixels-icse-practice-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Loading auth state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600 font-medium">Checking admin session...</p>
      </div>
    );
  }

  // Login Gate
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-700 p-3 rounded-xl shadow-md">
              <Lock className="h-7 w-7 text-white" />
            </div>
          </div>
          <h1 className="text-center text-3xl font-extrabold text-blue-900">
            Pi <span className="text-black">&</span> Pixels Admin
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in with your administrator account to manage inquiries and ICSE Java practice records.
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-gray-200 sm:px-10">
            {!auth ? (
              <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                Firebase Auth is not initialized. Check <code>src/firebase.js</code>.
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label htmlFor="admin-email" className="block text-sm font-semibold text-gray-700 mb-1">
                    Admin Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="piandpixels@gmail.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-password" className="block text-sm font-semibold text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                  />
                </div>

                {loginError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-bold transition-colors shadow-md disabled:opacity-60"
                >
                  {loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
                </button>
              </form>
            )}

            <div className="mt-6 pt-5 border-t border-gray-100 text-center">
              <button
                onClick={onBackHome}
                className="inline-flex items-center text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Main Website
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="bg-blue-700 p-1.5 rounded-lg shrink-0">
              <Code className="text-white h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="text-lg font-bold text-blue-900 leading-none block truncate">
                Pi <span className="text-black">&</span> Pixels
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 block truncate">
                Admin Dashboard
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden lg:inline-flex items-center text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
              <Mail className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
              {user.email}
            </span>
            <a
              href="#/practice"
              className="hidden sm:inline-flex items-center px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
            >
              Open Quiz <ExternalLink className="h-3.5 w-3.5 ml-1" />
            </a>
            <button
              onClick={onBackHome}
              className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <LogOut className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Workspace Section Switcher Tabs */}
        <div className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 py-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('inquiries')}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'inquiries'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-blue-50'
              }`}
            >
              <Inbox className="h-4 w-4" />
              <span>Enrollment Inquiries</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                  activeTab === 'inquiries'
                    ? 'bg-blue-900 text-blue-100'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {stats.total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'practice'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-blue-50'
              }`}
            >
              <Target className="h-4 w-4" />
              <span>ICSE Java Practice Results</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                  activeTab === 'practice'
                    ? 'bg-blue-900 text-blue-100'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {practiceInsights.totalStudents}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          TAB 1: ENROLLMENT INQUIRIES
         ===================================================================== */}
      {activeTab === 'inquiries' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Page Heading & Export */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Enrollment Inquiries
              </h1>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Live synced with Firestore • {stats.adLeads} from School Ad / Landing Page
              </p>
            </div>

            <button
              onClick={handleExportInquiriesCSV}
              disabled={filteredInquiries.length === 0}
              className="inline-flex items-center justify-center px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors disabled:opacity-50"
            >
              <Download className="h-4 w-4 mr-2" /> Export CSV ({filteredInquiries.length})
            </button>
          </div>

          {/* Summary Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Total Inquiries</p>
                <Users className="h-5 w-5 text-gray-400" />
              </div>
              <p className="text-3xl font-extrabold text-gray-900 mt-2">{stats.total}</p>
            </div>

            <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">New / Pending</p>
                <Inbox className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-3xl font-extrabold text-blue-900 mt-2">{stats.newCount}</p>
            </div>

            <div className="bg-white rounded-xl border border-amber-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Contacted</p>
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <p className="text-3xl font-extrabold text-amber-900 mt-2">{stats.contacted}</p>
            </div>

            <div className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">Enrolled</p>
                <UserCheck className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-3xl font-extrabold text-green-900 mt-2">{stats.enrolled}</p>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="relative lg:col-span-2">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, class, message..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="all">All Statuses</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>

            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="all">All Sources</option>
              <option value="school-ad-modal">School Ad Modal</option>
              <option value="school-page-form">School Page Form</option>
              <option value="website-form">Main Website</option>
            </select>

            <select
              value={boardFilter}
              onChange={(e) => setBoardFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="all">All Boards</option>
              {boards.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>

            <select
              value={sessionFilter}
              onChange={(e) => setSessionFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="all">All Sessions</option>
              {sessions.map((s) => (
                <option key={s} value={s}>Session {s}</option>
              ))}
            </select>
          </div>

          {/* Error Banner */}
          {dataError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 flex items-start gap-2.5">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{dataError}</span>
            </div>
          )}

          {/* Inquiries List */}
          {dataLoading ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
              Loading inquiries...
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Inbox className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-700 font-semibold">No matching inquiries found.</p>
              <p className="text-xs text-gray-500 mt-1">
                Try clearing your filters or wait for new student submissions.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInquiries.map((item) => {
                const statusMeta = getStatusStyle(item.status);
                const sourceMeta = getSourceMeta(item.source);
                const draftNote =
                  noteDrafts[item.id] !== undefined ? noteDrafts[item.id] : item.adminNote || '';

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      {/* Left: Student Info & Message */}
                      <div className="space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-gray-900">
                            {item.name || 'Unnamed Student'}
                          </h3>
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusMeta.badge}`}
                          >
                            {statusMeta.label}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${sourceMeta.badge}`}
                          >
                            <Megaphone className="h-3 w-3" />
                            {sourceMeta.label}
                          </span>
                          {item.board && (
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                              {item.board}
                            </span>
                          )}
                          {item.session && (
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                              Session {item.session}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-gray-600">
                          <span className="inline-flex items-center font-medium text-gray-800">
                            <Phone className="h-4 w-4 mr-1.5 text-blue-600" />
                            {item.phone || 'No phone'}
                          </span>
                          <span className="inline-flex items-center">
                            <GraduationCap className="h-4 w-4 mr-1.5 text-blue-600" />
                            {item.grade || 'Not specified'}
                          </span>
                          <span className="inline-flex items-center text-xs text-gray-500">
                            <Calendar className="h-3.5 w-3.5 mr-1 text-gray-400" />
                            {formatDateTime(item.submittedAt)}
                          </span>
                        </div>

                        {item.message && (
                          <p className="text-sm text-gray-700 bg-gray-50 border border-gray-100 rounded-lg p-3 leading-relaxed">
                            &quot;{item.message}&quot;
                          </p>
                        )}
                      </div>

                      {/* Right: Quick Actions & Status Selector */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {item.phone && (
                          <>
                            <a
                              href={`tel:${item.phone}`}
                              className="inline-flex items-center px-3 py-2 text-xs font-semibold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                            >
                              <Phone className="h-3.5 w-3.5 mr-1.5" /> Call
                            </a>
                            <a
                              href={buildWhatsAppLink(item.phone, item.name, item.grade)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center px-3 py-2 text-xs font-semibold rounded-lg bg-green-50 text-green-700 hover:bg-green-100 transition-colors"
                            >
                              <MessageCircle className="h-3.5 w-3.5 mr-1.5" /> WhatsApp
                            </a>
                          </>
                        )}

                        <select
                          value={item.status || 'new'}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className="px-2.5 py-2 text-xs font-semibold rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
                          aria-label="Update inquiry status"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </select>

                        {confirmDeleteId === item.id ? (
                          <div className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-lg px-2 py-1">
                            <button
                              onClick={() => handleDeleteInquiry(item.id)}
                              className="text-xs font-bold text-red-700 hover:underline px-1"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-xs font-medium text-gray-600 hover:underline px-1"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete inquiry"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Private Admin Follow-Up Note */}
                    <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={draftNote}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        placeholder="Add private follow-up note (e.g., Called parent, demo class Saturday 5 PM)..."
                        className="flex-1 px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                      />
                      <button
                        onClick={() => handleSaveNote(item.id, item.adminNote)}
                        className="inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-gray-900 hover:bg-gray-800 text-white transition-colors shrink-0"
                      >
                        {savedNoteId === item.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 mr-1 text-green-400" /> Saved
                          </>
                        ) : (
                          <>
                            <Save className="h-3.5 w-3.5 mr-1" /> Save Note
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          TAB 2: ICSE JAVA PRACTICE RESULTS (icse_practice_sessions)
         ===================================================================== */}
      {activeTab === 'practice' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Heading & CSV Export */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                ICSE Java MCQ Practice Analytics
              </h1>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Live synced with Firestore (240 MCQs across 8 Java topics)
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportPracticeCSV}
              disabled={filteredPracticeSessions.length === 0}
              className="inline-flex items-center justify-center px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors disabled:opacity-50"
            >
              <Download className="h-4 w-4 mr-2" /> Export CSV ({filteredPracticeSessions.length})
            </button>
          </div>

          {practiceError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 flex items-start gap-2.5">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{practiceError}</span>
            </div>
          )}

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Total Students
                </p>
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-3xl font-extrabold text-gray-900 mt-2">
                {practiceInsights.totalStudents}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {practiceInsights.completedCount} completed all 240
              </p>
            </div>

            <div className="bg-white rounded-xl border border-emerald-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Avg Accuracy
                </p>
                <Trophy className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="text-3xl font-extrabold text-emerald-800 mt-2">
                {practiceInsights.avgOverall}%
              </p>
              <p className="text-xs text-gray-500 mt-1">Across active students</p>
            </div>

            <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  1st-Try Accuracy
                </p>
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-3xl font-extrabold text-blue-900 mt-2">
                {practiceInsights.avgFirstTry}%
              </p>
              <p className="text-xs text-gray-500 mt-1">Before any retries</p>
            </div>

            <div className="bg-white rounded-xl border border-rose-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  Top Weak Topic
                </p>
                <AlertTriangle className="h-5 w-5 text-rose-600" />
              </div>
              <p className="text-xl font-extrabold text-rose-800 mt-2 truncate">
                {practiceInsights.toughestTopic ? practiceInsights.toughestTopic.title : '—'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {practiceInsights.toughestTopic
                  ? `${practiceInsights.toughestTopic.weakCount} student(s) in weak zone`
                  : 'No attempts yet'}
              </p>
            </div>
          </div>

          {/* Class-Wide Topic Mastery Overview */}
          <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-700" />
                <h2 className="text-base sm:text-lg font-extrabold text-blue-900">
                  Class-Wide Mastery by Topic (Click a Topic to Filter Struggling Students)
                </h2>
              </div>
              {weakTopicFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setWeakTopicFilter('all')}
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  Clear Topic Filter
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {practiceInsights.topicAggregates.map((t) => {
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
                    onClick={() => setWeakTopicFilter(isFiltered ? 'all' : t.id)}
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
                      <span>
                        <span className="text-emerald-700">{t.strongCount} strong</span> •{' '}
                        <span className="text-rose-600">{t.weakCount} weak</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Search, Filter & Sort Controls */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={practiceSearch}
                onChange={(e) => setPracticeSearch(e.target.value)}
                placeholder="Search student name..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
              />
            </div>

            <select
              value={practiceStatusFilter}
              onChange={(e) => setPracticeStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="all">Status: All Students</option>
              <option value="completed">Completed All 240</option>
              <option value="in-progress">In Progress</option>
              <option value="has-weak">Has Weak Zones</option>
            </select>

            <select
              value={weakTopicFilter}
              onChange={(e) => setWeakTopicFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="all">Weak Topic: Any</option>
              {PRACTICE_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  Weak in {t.title}
                </option>
              ))}
            </select>

            <select
              value={practiceSortBy}
              onChange={(e) => setPracticeSortBy(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              <option value="recent">Sort: Most Recent</option>
              <option value="score-desc">Sort: Highest Score</option>
              <option value="score-asc">Sort: Lowest Score</option>
              <option value="answered-desc">Sort: Most Solved</option>
              <option value="name-asc">Sort: Name (A → Z)</option>
            </select>
          </div>

          {/* Student Practice Records List */}
          {practiceLoading ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
              Loading practice records...
            </div>
          ) : filteredPracticeSessions.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Users className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-700 font-semibold">No matching student practice records.</p>
              <p className="text-xs text-gray-500 mt-1">
                Records appear automatically as students enter their name and solve questions on the ICSE MCQs page.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPracticeSessions.map((s) => {
                const isExpanded = !!expandedStudentIds[s.id];
                const totalQ = s.totalQuestions || 240;
                const answered = s.totalAnswered || 0;
                const pct = Math.round((answered / totalQ) * 100);

                return (
                  <div
                    key={s.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        {/* Left: Student Identity, Progress & Strong/Weak Chips */}
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-bold text-gray-900">
                              {s.studentName || 'Unnamed Student'}
                            </h3>
                            {s.completedAll ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                                In Progress ({pct}%)
                              </span>
                            )}
                            <span className="inline-flex items-center text-xs text-gray-500">
                              <Calendar className="h-3.5 w-3.5 mr-1 text-gray-400" />
                              {formatDateTime(s.lastUpdatedAt || s.startedAt)}
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="max-w-md">
                            <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  s.completedAll ? 'bg-emerald-500' : 'bg-blue-600'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          {/* Strong & Weak Zone Badges */}
                          <div className="flex flex-wrap gap-1.5">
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
                                {answered === 0
                                  ? 'No questions answered yet'
                                  : 'Moderate across attempted topics'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Right: Score Metrics & Expand/Delete Actions */}
                        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100 shrink-0">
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
                              onClick={() => toggleExpandStudent(s.id)}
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

                            {confirmDeletePracticeId === s.id ? (
                              <div className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-lg px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeletePracticeSession(s.id)}
                                  className="text-xs font-bold text-red-700 hover:underline px-1"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeletePracticeId(null)}
                                  className="text-xs font-medium text-gray-600 hover:underline px-1"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePracticeId(s.id)}
                                className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                title="Delete practice record"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded 8-Topic Detailed Breakdown */}
                    {isExpanded && (
                      <div className="bg-gray-50 border-t border-gray-200 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-gray-500">
                          <span className="font-bold uppercase tracking-wider text-blue-900">
                            8-Topic Detailed Breakdown — {s.studentName}
                          </span>
                          <span>Started: {formatDateTime(s.startedAt)}</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
              })}
            </div>
          )}
        </main>
      )}
    </div>
  );
};

export default AdminPage;