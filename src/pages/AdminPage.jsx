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
  CheckCircle,
  Clock,
  Users,
  UserCheck,
  Inbox,
  Save,
  Calendar,
  GraduationCap,
  AlertCircle,
  Check,
} from 'lucide-react';
import { db, auth } from '../firebase';

const STATUS_OPTIONS = [
  { value: 'new', label: 'New', badge: 'bg-blue-100 text-blue-800 border-blue-200' },
  { value: 'contacted', label: 'Contacted', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
  { value: 'enrolled', label: 'Enrolled', badge: 'bg-green-100 text-green-800 border-green-200' },
  { value: 'archived', label: 'Archived', badge: 'bg-gray-100 text-gray-600 border-gray-200' },
];

const getStatusStyle = (status) => {
  const found = STATUS_OPTIONS.find((s) => s.value === (status || 'new'));
  return found || STATUS_OPTIONS[0];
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

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [boardFilter, setBoardFilter] = useState('all');
  const [sessionFilter, setSessionFilter] = useState('all');

  // Inline note editing & delete confirmation
  const [noteDrafts, setNoteDrafts] = useState({});
  const [savedNoteId, setSavedNoteId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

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
          ...d.data(),
        }));

        // Sort newest first safely even if older docs lack submittedAt
        list.sort((a, b) => {
          const tA = a.submittedAt ? new Date(a.submittedAt).getTime() : 0;
          const tB = b.submittedAt ? new Date(b.submittedAt).getTime() : 0;
          return tB - tA;
        });

        setInquiries(list);
        setDataLoading(false);
      },
      (err) => {
        console.error('Firestore read error:', err);
        setDataError(
          'Permission denied or unable to load inquiries. Make sure Firestore Security Rules allow signed-in admin reads.'
        );
        setDataLoading(false);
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

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setConfirmDeleteId(null);
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
      setDataError('Could not delete inquiry. Check Firestore delete permissions.');
    }
  };

  // Summary counts
  const stats = useMemo(() => {
    return {
      total: inquiries.length,
      newCount: inquiries.filter((i) => (i.status || 'new') === 'new').length,
      contacted: inquiries.filter((i) => i.status === 'contacted').length,
      enrolled: inquiries.filter((i) => i.status === 'enrolled').length,
    };
  }, [inquiries]);

  // Unique dynamic board & session filter values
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
      if (statusFilter !== 'all' && itemStatus !== statusFilter) return false;
      if (boardFilter !== 'all' && item.board !== boardFilter) return false;
      if (sessionFilter !== 'all' && item.session !== sessionFilter) return false;

      if (!q) return true;
      const haystack = [
        item.name,
        item.phone,
        item.grade,
        item.board,
        item.session,
        item.message,
        item.adminNote,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [inquiries, searchQuery, statusFilter, boardFilter, sessionFilter]);

  const handleExportCSV = () => {
    const headers = [
      'Submitted At',
      'Status',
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
            Sign in with your administrator account to manage enrollment inquiries.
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <div className="bg-blue-700 p-1.5 rounded-lg">
              <Code className="text-white h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-blue-900 leading-none block">
                Pi <span className="text-black">&</span> Pixels
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                Admin Dashboard
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline-flex items-center text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
              <Mail className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
              {user.email}
            </span>
            <button
              onClick={onBackHome}
              className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" /> Home
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <LogOut className="h-4 w-4 mr-1" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Page Heading & Export */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Enrollment Inquiries
            </h1>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Live synced with Firestore
            </p>
          </div>

          <button
            onClick={handleExportCSV}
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
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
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
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-gray-900">{item.name || 'Unnamed Student'}</h3>
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusMeta.badge}`}
                        >
                          {statusMeta.label}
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
                          "{item.message}"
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
                            onClick={() => handleDelete(item.id)}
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
    </div>
  );
};

export default AdminPage;