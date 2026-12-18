import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import AdminPracticeAnalytics from './admin/AdminPracticeAnalytics';
import AdminTestReportsStudio from './admin/AdminTestReportsStudio';
import AdminContentStudio from './admin/AdminContentStudio';
import AdminNotificationsHub from './admin/AdminNotificationsHub';
import AdminStudentsDirectory from './admin/AdminStudentsDirectory';
import AdminSupportInbox from './admin/AdminSupportInbox';
import {
  BarChart3,
  Users,
  FileSpreadsheet,
  Video,
  Bell,
  MessageSquareWarning,
  RefreshCw,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react';

const PortalAdminCenter = () => {
  const [subTab, setSubTab] = useState('analytics'); // 'analytics' | 'tests' | 'content' | 'notifications' | 'students' | 'support'
  const [loading, setLoading] = useState(true);
  const [focusedStudentId, setFocusedStudentId] = useState(null);

  const [students, setStudents] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [cloudPracticeTopics, setCloudPracticeTopics] = useState([]);
  const [mcqLoadError, setMcqLoadError] = useState('');
  const [videoViews, setVideoViews] = useState([]);
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [savedReports, setSavedReports] = useState([]);
  const [contents, setContents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [pushTokens, setPushTokens] = useState([]);
  const [notifLoadError, setNotifLoadError] = useState('');
  const [tickets, setTickets] = useState([]);

  const loadAllAdminData = async () => {
    if (!db) return;
    setLoading(true);
    setNotifLoadError('');
    setMcqLoadError('');

    try {
      const [usersSnap, pubSnap, progSnap, testsSnap, attSnap, contSnap, tickSnap] =
        await Promise.all([
          getDocs(collection(db, 'users')),
          getDocs(collection(db, 'public_profiles')),
          getDocs(collection(db, 'practice_progress')),
          getDocs(collection(db, 'digital_tests')),
          getDocs(collection(db, 'test_attempts')),
          getDocs(collection(db, 'portal_content')),
          getDocs(collection(db, 'support_tickets')),
        ]);

      // Cloud-uploaded Practice MCQ Banks (required for accurate Class 8–12 chapter breakdowns)
      try {
        const mcqSnap = await getDocs(collection(db, 'practice_mcq_banks'));
        setCloudPracticeTopics(
          mcqSnap.docs.map((d) => ({
            _docId: d.id,
            ...d.data(),
          }))
        );
      } catch (err) {
        console.error('Could not read practice_mcq_banks:', err);
        setCloudPracticeTopics([]);
        setMcqLoadError(
          'Could not read practice_mcq_banks. Check Firestore rules and your admin session so cloud-uploaded chapters appear in analytics and reports.'
        );
      }

      // Optional / isolated collections so one rule issue won't block core admin tabs
      try {
        const vwSnap = await getDocs(collection(db, 'video_views'));
        setVideoViews(vwSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.warn('Could not read video_views:', err?.message);
        setVideoViews([]);
      }

      try {
        const repSnap = await getDocs(collection(db, 'evaluation_reports'));
        setSavedReports(
          repSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
        );
      } catch (err) {
        console.warn('Could not read evaluation_reports:', err?.message);
        setSavedReports([]);
      }

      try {
        const notifSnap = await getDocs(collection(db, 'portal_notifications'));
        setNotifications(
          notifSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
        );
      } catch (err) {
        console.warn('Could not read portal_notifications:', err?.message);
        setNotifications([]);
        setNotifLoadError(
          'Could not read portal_notifications. Publish the portal_notifications Firestore rule in Firebase Console to enable saving & loading notifications.'
        );
      }

      try {
        const tokenSnap = await getDocs(collection(db, 'fcm_tokens'));
        setPushTokens(tokenSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.warn('Could not read fcm_tokens:', err?.message);
        setPushTokens([]);
      }

      const pubMap = {};
      pubSnap.docs.forEach((d) => {
        pubMap[d.id] = d.data();
      });

      const nextProgMap = {};
      progSnap.docs.forEach((d) => {
        nextProgMap[d.id] = d.data();
      });
      setProgressMap(nextProgMap);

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

  const openTicketCount = tickets.filter((t) => t.status !== 'resolved').length;
  const activeNotifCount = notifications.filter((n) => {
    if (n.active === false) return false;
    if (n.expiresAt && String(n.expiresAt).slice(0, 10) < new Date().toISOString().slice(0, 10)) {
      return false;
    }
    return true;
  }).length;

  return (
    <div className="space-y-6">
      {/* Top Admin Command Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
            Subhasis Sir • Admin Command Center
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
            Analytics, Digital Tests &amp; PDF Reports, Content Studio &amp; Notifications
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

      {/* 6-Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'analytics', label: 'Practice & Video Analytics', icon: BarChart3 },
          { id: 'tests', label: `Digital Tests & PDFs (${tests.length})`, icon: FileSpreadsheet },
          { id: 'content', label: `Content & Videos (${contents.length})`, icon: Video },
          { id: 'notifications', label: `Notifications (${activeNotifCount})`, icon: Bell },
          { id: 'students', label: `Students (${students.length})`, icon: Users },
          { id: 'support', label: `Support (${openTicketCount} Open)`, icon: MessageSquareWarning },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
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

      {mcqLoadError && (subTab === 'analytics' || subTab === 'tests') && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>{mcqLoadError}</span>
        </div>
      )}

      {/* TAB 1: PRACTICE & VIDEO ANALYTICS */}
      {subTab === 'analytics' && (
        <AdminPracticeAnalytics
          students={students}
          progressMap={progressMap}
          cloudPracticeTopics={cloudPracticeTopics}
          videoViews={videoViews}
          contents={contents}
          focusedStudentId={focusedStudentId}
          onClearFocus={() => setFocusedStudentId(null)}
        />
      )}

      {/* TAB 2: DIGITAL TESTS & PDF EVALUATION STUDIO */}
      {subTab === 'tests' && (
        <AdminTestReportsStudio
          students={students}
          progressMap={progressMap}
          cloudPracticeTopics={cloudPracticeTopics}
          tests={tests}
          attempts={attempts}
          savedReports={savedReports}
          onTestsChange={setTests}
          onAttemptsChange={setAttempts}
          onSavedReportsChange={setSavedReports}
        />
      )}

      {/* TAB 3: ORGANIZED CONTENT & VIDEO STUDIO + COMMENTS */}
      {subTab === 'content' && (
        <AdminContentStudio
          contents={contents}
          onContentsChange={setContents}
          adminUser={auth?.currentUser || null}
        />
      )}

      {/* TAB 4: NOTIFICATIONS PUBLISHER */}
      {subTab === 'notifications' && (
        <AdminNotificationsHub
          notifications={notifications}
          students={students}
          pushTokens={pushTokens}
          adminUser={auth?.currentUser || null}
          onNotificationsChange={setNotifications}
          loadError={notifLoadError}
        />
      )}

      {/* TAB 5: STUDENTS DIRECTORY */}
      {subTab === 'students' && (
        <AdminStudentsDirectory
          students={students}
          onStudentsChange={setStudents}
          onInspectStudent={(uid) => {
            setFocusedStudentId(uid);
            setSubTab('analytics');
          }}
        />
      )}

      {/* TAB 6: SUPPORT INBOX */}
      {subTab === 'support' && (
        <AdminSupportInbox tickets={tickets} onTicketsChange={setTickets} />
      )}
    </div>
  );
};

export default PortalAdminCenter;