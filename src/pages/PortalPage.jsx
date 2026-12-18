import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  onAuthStateChanged,
  signOut,
  deleteUser,
  GoogleAuthProvider,
  reauthenticateWithPopup,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { auth, db } from '../firebase';
import PiLoader from '../components/portal/PiLoader';
import PiLogoMark from '../components/PiLogoMark';
import {
  ADMIN_EMAIL,
  PORTAL_CLASSES,
  getAvatarById,
  getTopicsForClass,
  computeStudentMetrics,
} from '../data/portalConfig';
import { mergeStaticAndCloudTopics } from '../utils/practiceMcqSync';
import {
  PYQ_SUPPORTED_CLASSES,
  isBoardPyqClass,
  isSamplePaperClass,
  mergeStaticAndCloudPyqPapers,
} from '../utils/pyqPaperSync';
import { STATIC_PYQ_PAPERS } from '../data/pyqPapersData';
import { PortalLoginGate, PortalOnboardingForm } from '../components/portal/PortalAuthOnboarding';
import { isInstalledPortalApp } from '../utils/appMode';
import { listenForegroundMessages } from '../utils/pushNotifications';
import PortalPracticeArena from '../components/portal/PortalPracticeArena';
import PortalDashboard from '../components/portal/PortalDashboard';
import PortalProfileBadges from '../components/portal/PortalProfileBadges';
import PortalCommunity from '../components/portal/PortalCommunity';
import PortalSupportDesk from '../components/portal/PortalSupportDesk';
import PortalDigitalTests from '../components/portal/PortalDigitalTests';
import PortalContentHub from '../components/portal/PortalContentHub';
import PortalAdminCenter from '../components/portal/PortalAdminCenter';
import PortalPracticeMcqManager from '../components/portal/PortalPracticeMcqManager';
import PortalPyqPapers from '../components/portal/PortalPyqPapers';
import PortalPyqPaperManager from '../components/portal/PortalPyqPaperManager';
import PortalNotificationsBell from '../components/portal/PortalNotificationsBell';
import PortalNotificationBanner from '../components/portal/PortalNotificationBanner';
import { usePortalNotifications } from '../components/portal/usePortalNotifications';
import NotesPage from './NotesPage';
import LogicLabPage from './LogicLabPage';
import {
  Eye,
  LayoutDashboard,
  CheckSquare,
  FileSpreadsheet,
  FileText,
  FileCheck2,
  Video,
  BookOpen,
  Cpu,
  Users,
  UserCircle,
  MessageSquareWarning,
  Shield,
  FileJson,
  FileUp,
  LogOut,
  Menu,
  X,
  Flame,
  Trophy,
  ArrowLeft,
  BellRing,
} from 'lucide-react';

const PortalPage = ({ onBackHome, initialTab = 'dashboard' }) => {
  const isAppMode = isInstalledPortalApp();
  const [authUser, setAuthUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [adminPreviewClassId, setAdminPreviewClassId] = useState(null);

  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const [answers, setAnswers] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [activityLog, setActivityLog] = useState([]);
  const [cloudPracticeTopics, setCloudPracticeTopics] = useState([]);
  const [cloudPyqPapers, setCloudPyqPapers] = useState([]);

  const [activeTab, setActiveTab] = useState(initialTab);
  const [practiceStartMode, setPracticeStartMode] = useState('topics');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [reportedQuestion, setReportedQuestion] = useState(null);
  const [logicLabDirty, setLogicLabDirty] = useState(false);
  const [foregroundPush, setForegroundPush] = useState(null);

  const syncTimerRef = useRef(null);
  const cloudTopicsRef = useRef([]);
  const pushToastTimerRef = useRef(null);

  useEffect(() => {
    cloudTopicsRef.current = cloudPracticeTopics;
  }, [cloudPracticeTopics]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setAuthUser(u);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Listen for FCM push notifications while the portal is open in the foreground
  useEffect(() => {
    if (!authUser || !profile) return undefined;

    let active = true;
    let unsub = () => {};

    listenForegroundMessages((payload) => {
      if (!active) return;
      const title = payload?.data?.title || payload?.notification?.title || 'Pi & Pixels Notice';
      const body = payload?.data?.body || payload?.notification?.body || '';
      const targetTab = payload?.data?.targetTab || '';

      setForegroundPush({ title, body, targetTab });
      if (pushToastTimerRef.current) clearTimeout(pushToastTimerRef.current);
      pushToastTimerRef.current = setTimeout(() => {
        setForegroundPush(null);
      }, 7000);
    })
      .then((fn) => {
        if (active && typeof fn === 'function') {
          unsub = fn;
        } else if (typeof fn === 'function') {
          fn();
        }
      })
      .catch(() => {});

    return () => {
      active = false;
      unsub();
      if (pushToastTimerRef.current) clearTimeout(pushToastTimerRef.current);
    };
  }, [authUser, profile]);

  // Real-time sync of Admin-uploaded Cloud Practice MCQs
  useEffect(() => {
    if (!authUser || !db) {
      setCloudPracticeTopics([]);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'practice_mcq_banks'),
      (snap) => {
        setCloudPracticeTopics(
          snap.docs.map((d) => ({
            _docId: d.id,
            ...d.data(),
          }))
        );
      },
      (err) => {
        console.error('Cloud practice MCQ sync error:', err);
      }
    );

    return () => unsub();
  }, [authUser]);

  // Real-time sync of Admin-uploaded Board PYQ Papers & Sample Papers
  useEffect(() => {
    if (!authUser || !db) {
      setCloudPyqPapers([]);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'pyq_papers'),
      (snap) => {
        setCloudPyqPapers(
          snap.docs.map((d) => ({
            _docId: d.id,
            ...d.data(),
          }))
        );
      },
      (err) => {
        console.error('Cloud PYQ papers sync error:', err);
      }
    );

    return () => unsub();
  }, [authUser]);

  // Sync active tab when navigated from an external route (e.g., #/portal/logic-lab -> #/portal)
  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  // Load private profile + cloud progress on sign-in
  useEffect(() => {
    if (!authUser || !db) {
      setProfile(null);
      return;
    }

    let cancelled = false;
    const loadUserData = async () => {
      setProfileLoading(true);
      try {
        const userSnap = await getDoc(doc(db, 'users', authUser.uid));
        if (cancelled) return;

        if (userSnap.exists()) {
          const data = userSnap.data();

          // Update daily streak if new day
          const today = new Date().toISOString().slice(0, 10);
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          let nextStreak = data.streak || 1;
          if (data.lastActiveDate !== today) {
            nextStreak = data.lastActiveDate === yesterday ? nextStreak + 1 : 1;
            await setDoc(
              doc(db, 'users', authUser.uid),
              { streak: nextStreak, lastActiveDate: today, updatedAt: new Date().toISOString() },
              { merge: true }
            );
          }

          setProfile({ ...data, streak: nextStreak, lastActiveDate: today });

          // Load saved practice progress
          const progSnap = await getDoc(doc(db, 'practice_progress', authUser.uid));
          if (!cancelled && progSnap.exists()) {
            const p = progSnap.data();
            setAnswers(p.answers || {});
            setBookmarks(p.bookmarks || {});
            setActivityLog(p.activityLog || []);
          }
        } else {
          setProfile(null); // triggers first-time onboarding
        }
      } catch (err) {
        console.error('Error loading portal user:', err);
      } finally {
        if (!cancelled) setProfileLoading(false);
      }
    };

    loadUserData();
    return () => {
      cancelled = true;
    };
  }, [authUser]);

  const isAdmin = authUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const effectiveClassId =
    isAdmin && adminPreviewClassId ? adminPreviewClassId : profile?.classId;

  const showBoardPyqTab = isBoardPyqClass(effectiveClassId);
  const showSamplePapersTab =
    PYQ_SUPPORTED_CLASSES.includes(effectiveClassId) && isSamplePaperClass(effectiveClassId);

  // Keep browser tab title synced with the active portal workspace
  useEffect(() => {
    if (activeTab === 'logic-lab') {
      document.title = 'Logic Gate Lab — Pi & Pixels Student Portal';
    } else if (activeTab === 'notes') {
      document.title = 'Study Hub (Notes) — Pi & Pixels Student Portal';
    } else if (activeTab === 'pyq-papers') {
      document.title = 'Board PYQ Papers (2023–2026) — Pi & Pixels Student Portal';
    } else if (activeTab === 'sample-papers') {
      document.title = 'Sample Papers — Pi & Pixels Student Portal';
    } else if (activeTab === 'admin-mcqs') {
      document.title = 'Upload Practice MCQs — Pi & Pixels Admin';
    } else if (activeTab === 'admin-pyqs') {
      document.title = 'Upload PYQ & Sample Papers — Pi & Pixels Admin';
    } else {
      document.title = 'Student Portal — Pi & Pixels';
    }
  }, [activeTab]);

  // Redirect cleanly when switching classes in Admin Preview
  useEffect(() => {
    if (activeTab === 'pyq-papers' && effectiveClassId && !showBoardPyqTab) {
      setActiveTab(showSamplePapersTab ? 'sample-papers' : 'dashboard');
    } else if (activeTab === 'sample-papers' && effectiveClassId && !showSamplePapersTab) {
      setActiveTab('dashboard');
    }
  }, [activeTab, effectiveClassId, showBoardPyqTab, showSamplePapersTab]);

  const isPreviewingOtherClass = Boolean(
    isAdmin && adminPreviewClassId && profile && adminPreviewClassId !== profile.classId
  );

  const effectiveProfile = useMemo(
    () => (profile ? { ...profile, classId: effectiveClassId } : null),
    [profile, effectiveClassId]
  );

  // Merge built-in code MCQs with live Firestore cloud MCQs for the active class
  const classTopics = useMemo(() => {
    if (!effectiveClassId) return [];
    return mergeStaticAndCloudTopics(
      getTopicsForClass(effectiveClassId),
      cloudPracticeTopics,
      effectiveClassId,
      effectiveProfile?.board || '',
      { ignoreBoardFilter: isAdmin }
    );
  }, [effectiveClassId, cloudPracticeTopics, effectiveProfile?.board, isAdmin]);

  // Merge verified Board PYQ Papers (Class 10 & Class 12)
  const classBoardPyqPapers = useMemo(() => {
    if (!showBoardPyqTab) return [];
    return mergeStaticAndCloudPyqPapers(
      STATIC_PYQ_PAPERS,
      cloudPyqPapers,
      effectiveClassId,
      { paperKind: 'pyq' }
    );
  }, [showBoardPyqTab, cloudPyqPapers, effectiveClassId]);

  // Merge Sample Papers (Classes 8, 9, 10, 11 & 12)
  const classSamplePapers = useMemo(() => {
    if (!showSamplePapersTab) return [];
    return mergeStaticAndCloudPyqPapers(
      STATIC_PYQ_PAPERS,
      cloudPyqPapers,
      effectiveClassId,
      { paperKind: 'sample' }
    );
  }, [showSamplePapersTab, cloudPyqPapers, effectiveClassId]);

  const metrics = useMemo(
    () => computeStudentMetrics(classTopics, answers, profile?.streak || 1),
    [classTopics, answers, profile?.streak]
  );

  // Real-time Student Notifications (syncs with Admin Preview Class & respects read state)
  const {
    notifications,
    unreadCount,
    isRead: isNotifRead,
    markAsRead: markNotifRead,
    markAllAsRead: markAllNotifsRead,
    topBannerNotice,
    dismissBanner,
  } = usePortalNotifications({
    userId: authUser?.uid || null,
    classId: effectiveClassId || null,
    enabled: Boolean(authUser && profile),
    isPreviewMode: isPreviewingOtherClass,
  });

  // Centralized tab switcher that protects unsaved Logic Gate Lab circuits
  const handleTabChange = (nextTab) => {
    if (!nextTab) return;
    if (
      activeTab === 'logic-lab' &&
      nextTab !== 'logic-lab' &&
      logicLabDirty &&
      !window.confirm('You have unsaved changes in Logic Gate Lab. Leave without saving?')
    ) {
      return;
    }
    if (nextTab !== 'logic-lab') setLogicLabDirty(false);
    if (nextTab === 'practice') setPracticeStartMode('topics');
    setActiveTab(nextTab);
    setSidebarOpen(false);
  };

  const handleNotificationNavigate = (targetTab) => {
    handleTabChange(targetTab);
  };

  const handleBackHomeSafe = () => {
    if (
      activeTab === 'logic-lab' &&
      logicLabDirty &&
      !window.confirm('You have unsaved changes in Logic Gate Lab. Leave without saving?')
    ) {
      return;
    }
    setLogicLabDirty(false);
    onBackHome?.();
  };

  // Debounced cloud sync to practice_progress/{uid} & public_profiles/{uid}
  const scheduleCloudSync = (nextAnswers, nextBookmarks, nextLogs, overrideProfile = null) => {
    const prof = overrideProfile || profile;
    if (!authUser || !prof || !db || isPreviewingOtherClass) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);

    syncTimerRef.current = setTimeout(async () => {
      const topicsForSync = mergeStaticAndCloudTopics(
        getTopicsForClass(prof.classId),
        cloudTopicsRef.current,
        prof.classId,
        prof.board || '',
        { ignoreBoardFilter: isAdmin }
      );
      const m = computeStudentMetrics(topicsForSync, nextAnswers, prof.streak || 1);
      const nowIso = new Date().toISOString();
      try {
        await Promise.all([
          setDoc(
            doc(db, 'practice_progress', authUser.uid),
            {
              uid: authUser.uid,
              classId: prof.classId,
              answers: nextAnswers,
              bookmarks: nextBookmarks,
              activityLog: nextLogs.slice(0, 50),
              totalAnswered: m.totalAnswered,
              totalCorrect: m.totalCorrect,
              totalWrong: m.totalWrong,
              overallPercent: m.overallPercent,
              firstTryPercent: m.firstTryPercent,
              xp: m.xp,
              level: m.levelInfo.level,
              updatedAt: nowIso,
            },
            { merge: true }
          ),
          setDoc(
            doc(db, 'public_profiles', authUser.uid),
            {
              uid: authUser.uid,
              displayName: prof.name,
              classId: prof.classId,
              board: prof.board,
              avatarId: prof.avatarId,
              xp: m.xp,
              level: m.levelInfo.level,
              levelTitle: m.levelInfo.title,
              totalSolved: m.totalAnswered,
              accuracy: m.overallPercent,
              firstTryAccuracy: m.firstTryPercent,
              streak: prof.streak || 1,
              badges: m.unlockedBadges,
              strongTopics: m.strongZones.map((z) => z.title),
              updatedAt: nowIso,
            },
            { merge: true }
          ),
        ]);
      } catch (err) {
        console.error('Portal cloud sync error:', err);
      }
    }, 900);
  };

  const handleUpdateProfile = async (updates) => {
    if (!authUser || !profile || !db) return;
    const nowIso = new Date().toISOString();
    const updatedProfile = { ...profile, ...updates, updatedAt: nowIso };
    const updatedTopics = mergeStaticAndCloudTopics(
      getTopicsForClass(updatedProfile.classId),
      cloudPracticeTopics,
      updatedProfile.classId,
      updatedProfile.board || '',
      { ignoreBoardFilter: isAdmin }
    );
    const updatedMetrics = computeStudentMetrics(
      updatedTopics,
      answers,
      updatedProfile.streak || 1
    );

    await Promise.all([
      setDoc(
        doc(db, 'users', authUser.uid),
        {
          name: updatedProfile.name,
          phone: updatedProfile.phone,
          classId: updatedProfile.classId,
          board: updatedProfile.board,
          avatarId: updatedProfile.avatarId,
          updatedAt: nowIso,
        },
        { merge: true }
      ),
      setDoc(
        doc(db, 'public_profiles', authUser.uid),
        {
          uid: authUser.uid,
          displayName: updatedProfile.name,
          classId: updatedProfile.classId,
          board: updatedProfile.board,
          avatarId: updatedProfile.avatarId,
          xp: updatedMetrics.xp,
          level: updatedMetrics.levelInfo.level,
          levelTitle: updatedMetrics.levelInfo.title,
          totalSolved: updatedMetrics.totalAnswered,
          accuracy: updatedMetrics.overallPercent,
          firstTryAccuracy: updatedMetrics.firstTryPercent,
          streak: updatedProfile.streak || 1,
          badges: updatedMetrics.unlockedBadges,
          strongTopics: updatedMetrics.strongZones.map((z) => z.title),
          updatedAt: nowIso,
        },
        { merge: true }
      ),
    ]);

    setProfile(updatedProfile);
    if (updates.classId) {
      setAdminPreviewClassId(null);
    }
  };

  const handleSelectAnswer = (question, optionIdx, topicTitle) => {
    const qId = question.id;
    const isCorrect = optionIdx === question.correctIndex;
    const existing = answers[qId];
    const attempts = (existing?.attempts || 0) + 1;
    const firstCorrect = existing && existing.attempts > 0 ? existing.firstCorrect : isCorrect;

    const nextAnswers = {
      ...answers,
      [qId]: { selected: optionIdx, isCorrect, firstCorrect, attempts },
    };

    const newLog = {
      type: isCorrect ? 'correct' : 'wrong',
      text: `${isCorrect ? 'Solved' : 'Attempted'} ${qId} in ${topicTitle}`,
      at: new Date().toISOString(),
    };
    const nextLogs = [newLog, ...activityLog].slice(0, 50);

    setAnswers(nextAnswers);
    setActivityLog(nextLogs);
    scheduleCloudSync(nextAnswers, bookmarks, nextLogs);
  };

  const handleRetryQuestion = (qId) => {
    const existing = answers[qId];
    if (!existing) return;
    const nextAnswers = {
      ...answers,
      [qId]: { ...existing, selected: null, isCorrect: null },
    };
    setAnswers(nextAnswers);
    scheduleCloudSync(nextAnswers, bookmarks, activityLog);
  };

  const handleToggleBookmark = (qId) => {
    const nextBookmarks = { ...bookmarks, [qId]: !bookmarks[qId] };
    setBookmarks(nextBookmarks);
    scheduleCloudSync(answers, nextBookmarks, activityLog);
  };

  const handleSignOut = async () => {
    if (
      activeTab === 'logic-lab' &&
      logicLabDirty &&
      !window.confirm('You have unsaved changes in Logic Gate Lab. Sign out without saving?')
    ) {
      return;
    }
    await signOut(auth);
    setAdminPreviewClassId(null);
    setLogicLabDirty(false);
    setForegroundPush(null);
    setProfile(null);
    setAnswers({});
    setBookmarks({});
    setActivityLog([]);
    setCloudPracticeTopics([]);
    setCloudPyqPapers([]);
  };

  const handleDeleteAccount = async () => {
    if (!authUser || !db) return;
    if (authUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      throw new Error('The Admin account cannot be deleted from inside the Student Portal.');
    }

    const uid = authUser.uid;

    // Cancel any pending debounced progress sync so deleted documents are never recreated
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }

    // Reauthenticate with Google first if the session is older than 4 minutes
    const lastSignInMs = authUser.metadata?.lastSignInTime
      ? new Date(authUser.metadata.lastSignInTime).getTime()
      : 0;
    if (!lastSignInMs || Date.now() - lastSignInMs > 4 * 60 * 1000) {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await reauthenticateWithPopup(authUser, provider);
    }

    // Remove all saved Logic Gate Lab circuits inside users/{uid}/logic_circuits
    try {
      const circuitsSnap = await getDocs(collection(db, 'users', uid, 'logic_circuits'));
      if (!circuitsSnap.empty) {
        await Promise.all(circuitsSnap.docs.map((d) => deleteDoc(d.ref)));
      }
    } catch (err) {
      console.warn('Could not clean up logic_circuits subcollection:', err);
    }

    // Remove registered mobile push tokens for this account
    try {
      const tokenSnap = await getDocs(
        query(collection(db, 'fcm_tokens'), where('uid', '==', uid))
      );
      if (!tokenSnap.empty) {
        await Promise.all(tokenSnap.docs.map((d) => deleteDoc(d.ref)));
      }
    } catch (err) {
      console.warn('Could not clean up fcm_tokens:', err);
    }

    try {
      localStorage.removeItem(`pi_pixels_logic_draft_${uid}`);
      localStorage.removeItem(`pp_push_class_${uid}`);
    } catch {
      // Ignore storage access errors
    }

    // Remove student's private profile, public leaderboard card, and practice progress
    await Promise.all([
      deleteDoc(doc(db, 'users', uid)),
      deleteDoc(doc(db, 'public_profiles', uid)),
      deleteDoc(doc(db, 'practice_progress', uid)),
    ]);

    // Permanently remove Firebase Auth account
    try {
      await deleteUser(authUser);
    } catch (err) {
      if (err?.code === 'auth/requires-recent-login') {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await reauthenticateWithPopup(authUser, provider);
        await deleteUser(authUser);
      } else {
        throw err;
      }
    }

    setAdminPreviewClassId(null);
    setLogicLabDirty(false);
    setForegroundPush(null);
    setProfile(null);
    setAnswers({});
    setBookmarks({});
    setActivityLog([]);
    setCloudPracticeTopics([]);
    setCloudPyqPapers([]);
  };

  if (!authReady || profileLoading) {
    return (
      <PiLoader
        message={
          !authReady
            ? 'Verifying Google Session...'
            : 'Loading Your Dashboard & Syllabus...'
        }
      />
    );
  }

  if (!authUser) {
    return <PortalLoginGate onBackHome={onBackHome} isAppMode={isAppMode} />;
  }

  if (!profile) {
    return (
      <PortalOnboardingForm
        user={authUser}
        onComplete={(newProf) => setProfile(newProf)}
        onSignOut={handleSignOut}
      />
    );
  }

  const avatar = getAvatarById(profile.avatarId);
  const classLabel =
    PORTAL_CLASSES.find((c) => c.id === effectiveClassId)?.label || effectiveClassId;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'practice', label: 'Practice MCQs', icon: CheckSquare },
    ...(showBoardPyqTab
      ? [{ id: 'pyq-papers', label: 'Board PYQ Papers', icon: FileText, pill: '23–26' }]
      : []),
    ...(showSamplePapersTab
      ? [{ id: 'sample-papers', label: 'Sample Papers', icon: FileCheck2, pill: 'Mock' }]
      : []),
    { id: 'tests', label: 'Digital Tests', icon: FileSpreadsheet },
    { id: 'content', label: 'Content & Videos', icon: Video },
    { id: 'notes', label: 'Study Hub (Notes)', icon: BookOpen },
    { id: 'logic-lab', label: 'Logic Gate Lab', icon: Cpu },
    { id: 'community', label: 'Community & Ranks', icon: Users },
    { id: 'profile', label: 'Profile & Badges', icon: UserCircle },
    { id: 'support', label: 'Help & Requests', icon: MessageSquareWarning },
    ...(isAdmin
      ? [
          { id: 'admin', label: 'Admin Center', icon: Shield },
          { id: 'admin-mcqs', label: 'Upload Practice MCQs', icon: FileJson },
          { id: 'admin-pyqs', label: 'Upload PYQ / Sample', icon: FileUp },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Left Portal Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-white flex flex-col transform transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen print:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
              <PiLogoMark className="h-6 w-6" />
            </div>
            <div>
              <p className="font-extrabold text-sm leading-none">Pi &amp; Pixels</p>
              <p className="text-[10px] text-sky-300 font-semibold uppercase tracking-wider mt-0.5">
                Student Portal
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mini Student Card */}
        <button
          type="button"
          onClick={() => handleTabChange('profile')}
          className="p-4 border-b border-slate-800 flex items-center gap-3 text-left hover:bg-slate-900 transition-colors"
        >
          <div
            className={`h-10 w-10 rounded-xl bg-gradient-to-br ${avatar.bg} flex items-center justify-center text-xl shrink-0`}
          >
            {avatar.emoji}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">{profile.name}</p>
            <p className="text-[11px] text-slate-400 truncate">
              {classLabel} • {profile.board}
            </p>
          </div>
        </button>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.pill && (
                  <span
                    className={`text-[9.5px] font-black px-1.5 py-0.5 rounded uppercase shrink-0 ${
                      active ? 'bg-white/20 text-white' : 'bg-sky-500/20 text-sky-300'
                    }`}
                  >
                    {item.pill}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-1.5">
          {!isAppMode && (
            <button
              type="button"
              onClick={handleBackHomeSafe}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Main Website
            </button>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:bg-rose-950/60"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Right Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-gray-100 text-gray-700 shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-blue-900 leading-tight truncate">
                {navItems.find((n) => n.id === activeTab)?.label || 'Student Portal'}
              </h1>
              <p className="text-[11px] text-gray-500 font-medium truncate">
                {classLabel} ({profile.board}) • {isPreviewingOtherClass ? 'Admin Preview' : 'Free Access'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {isAdmin && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-200">
                <Eye className="h-3.5 w-3.5 text-indigo-700 shrink-0" />
                <select
                  value={effectiveClassId || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAdminPreviewClassId(val === profile.classId ? null : val);
                    setPracticeStartMode('topics');
                  }}
                  aria-label="Preview portal as class"
                  className="bg-transparent text-xs font-extrabold text-indigo-900 outline-none cursor-pointer pr-1"
                >
                  {PORTAL_CLASSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      View: {c.label}
                      {c.id === profile.classId ? ' (Mine)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Live Student Notification Bell */}
            <PortalNotificationsBell
              notifications={notifications}
              unreadCount={unreadCount}
              isRead={isNotifRead}
              onMarkRead={markNotifRead}
              onMarkAllRead={markAllNotifsRead}
              onActionNavigate={handleNotificationNavigate}
              isPreviewMode={isPreviewingOtherClass}
              authUser={authUser}
              studentClassId={profile?.classId}
            />

            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold">
              <Flame className="h-3.5 w-3.5 text-amber-500" /> {profile.streak || 1}d
            </span>
            <button
              type="button"
              onClick={() => handleTabChange('profile')}
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-xs font-extrabold transition-colors"
            >
              <Trophy className="h-3.5 w-3.5 text-blue-600" /> Lv.{metrics.levelInfo.level} ({metrics.xp} XP)
            </button>
          </div>
        </header>

        {/* Admin Preview Mode Banner */}
        {isPreviewingOtherClass && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 font-semibold print:hidden">
            <span>
              Admin Preview Mode: Viewing portal as <strong>{classLabel}</strong> (test clicks will not overwrite your cloud profile).
            </span>
            <button
              type="button"
              onClick={() => setAdminPreviewClassId(null)}
              className="px-2.5 py-1 rounded-lg bg-amber-200/80 hover:bg-amber-300 text-amber-950 font-bold transition-colors"
            >
              Exit Preview
            </button>
          </div>
        )}

        {/* Unread Urgent / Pinned Notice Spotlight Banner */}
        {activeTab !== 'admin' && activeTab !== 'admin-mcqs' && activeTab !== 'admin-pyqs' && (
          <PortalNotificationBanner
            notice={topBannerNotice}
            onActionNavigate={handleNotificationNavigate}
            onMarkRead={markNotifRead}
            onDismiss={dismissBanner}
          />
        )}

        {/* Active View Body */}
        <main className="flex-1 p-4 sm:p-6 lg:px-8 xl:px-10 2xl:px-12 max-w-[1720px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <PortalDashboard
              profile={effectiveProfile}
              classLabel={classLabel}
              metrics={metrics}
              activityLog={activityLog}
              onOpenPractice={() => {
                setPracticeStartMode('topics');
                handleTabChange('practice');
              }}
              onOpenMistakes={() => {
                setPracticeStartMode('mistakes');
                setActiveTab('practice');
              }}
              onOpenNotes={() => handleTabChange('notes')}
              onOpenProfile={() => handleTabChange('profile')}
            />
          )}

          {activeTab === 'practice' && (
            <PortalPracticeArena
              key={`${effectiveClassId}-${practiceStartMode}`}
              classLabel={classLabel}
              topics={classTopics}
              answers={answers}
              bookmarks={bookmarks}
              metrics={metrics}
              initialMode={practiceStartMode}
              onSelectAnswer={handleSelectAnswer}
              onRetryQuestion={handleRetryQuestion}
              onToggleBookmark={handleToggleBookmark}
              onOpenNotes={() => handleTabChange('notes')}
              onReportQuestion={(qMeta) => {
                setReportedQuestion(qMeta);
                handleTabChange('support');
              }}
            />
          )}

          {activeTab === 'pyq-papers' && showBoardPyqTab && (
            <PortalPyqPapers
              classId={effectiveClassId}
              mode="pyq"
              papers={classBoardPyqPapers}
              isAdmin={isAdmin}
              onOpenAdminUpload={() => handleTabChange('admin-pyqs')}
            />
          )}

          {activeTab === 'sample-papers' && showSamplePapersTab && (
            <PortalPyqPapers
              classId={effectiveClassId}
              mode="sample"
              papers={classSamplePapers}
              isAdmin={isAdmin}
              onOpenAdminUpload={() => handleTabChange('admin-pyqs')}
            />
          )}

          {activeTab === 'tests' && (
            <PortalDigitalTests
              user={authUser}
              profile={effectiveProfile}
              classLabel={classLabel}
            />
          )}

          {activeTab === 'content' && (
            <PortalContentHub
              key={effectiveClassId}
              classId={effectiveClassId}
              classLabel={classLabel}
              user={authUser}
              profile={effectiveProfile}
              isAdmin={isAdmin}
              isPreviewMode={isPreviewingOtherClass}
            />
          )}

          {activeTab === 'notes' && (
            <NotesPage
              embeddedInPortal
              initialClassId={effectiveClassId}
              onNavigatePortalTab={(tab) => handleTabChange(tab)}
              onBackHome={() => handleTabChange('dashboard')}
            />
          )}

          {activeTab === 'logic-lab' && (
            <LogicLabPage
              embeddedInPortal
              uid={authUser.uid}
              studentName={profile?.name || ''}
              classId={effectiveClassId}
              classLabel={classLabel}
              onDirtyChange={setLogicLabDirty}
            />
          )}

          {activeTab === 'community' && (
            <PortalCommunity
              currentUid={authUser.uid}
              currentClassId={effectiveClassId}
            />
          )}

          {activeTab === 'profile' && (
            <PortalProfileBadges
              profile={profile}
              metrics={metrics}
              isAdmin={isAdmin}
              onUpdateProfile={handleUpdateProfile}
              onDeleteAccount={handleDeleteAccount}
            />
          )}

          {activeTab === 'support' && (
            <PortalSupportDesk
              user={authUser}
              profile={effectiveProfile}
              classLabel={classLabel}
              prefillQuestion={reportedQuestion}
              onClearPrefill={() => setReportedQuestion(null)}
            />
          )}

          {activeTab === 'admin' && isAdmin && <PortalAdminCenter />}

          {activeTab === 'admin-mcqs' && isAdmin && (
            <PortalPracticeMcqManager adminEmail={authUser.email} />
          )}

          {activeTab === 'admin-pyqs' && isAdmin && (
            <PortalPyqPaperManager adminEmail={authUser.email} />
          )}
        </main>
      </div>

      {/* Foreground Mobile Push Toast */}
      {foregroundPush && (
        <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-50 bg-slate-950 text-white rounded-2xl border border-slate-700 shadow-2xl p-4 flex items-start gap-3 print:hidden">
          <div className="p-2 rounded-xl bg-blue-600/20 text-sky-300 shrink-0">
            <BellRing className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-white leading-snug">
              {foregroundPush.title}
            </p>
            {foregroundPush.body && (
              <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">
                {foregroundPush.body}
              </p>
            )}
            {foregroundPush.targetTab && (
              <button
                type="button"
                onClick={() => {
                  handleNotificationNavigate(foregroundPush.targetTab);
                  setForegroundPush(null);
                }}
                className="mt-2 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-[11px] font-extrabold text-white"
              >
                Open Now
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setForegroundPush(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default PortalPage;