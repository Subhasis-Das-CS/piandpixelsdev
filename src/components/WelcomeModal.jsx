import React, { useEffect, useState } from 'react';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import PiLogoMark from './PiLogoMark';
import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  X,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

const WelcomeModal = ({
  isOpen,
  onClose,
  onGoToPortal,
  onGoToNotes,
  onGoToEnroll,
}) => {
  const [currentUser, setCurrentUser] = useState(() => auth?.currentUser || null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  // Track if student is already signed in
  useEffect(() => {
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (u) => setCurrentUser(u));
    return () => unsub();
  }, []);

  // Close on Escape key & prevent background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const openPortal = () => {
    if (onGoToPortal) {
      onGoToPortal();
    } else {
      onClose();
      window.location.hash = '#/portal';
    }
  };

  const handleStudentLogin = async () => {
    if (currentUser || !auth) {
      openPortal();
      return;
    }

    setAuthError('');
    setSigningIn(true);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    try {
      await signInWithPopup(auth, provider);
      openPortal();
    } catch (err) {
      if (err.code === 'auth/popup-closed-by-user') {
        // User dismissed Google popup
      } else if (
        err.code === 'auth/popup-blocked' ||
        err.code === 'auth/operation-not-supported-in-this-environment'
      ) {
        // Fall back cleanly to the dedicated Portal login screen
        openPortal();
      } else {
        setAuthError('Google sign-in failed. Opening the Student Portal login page may help.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-gray-200"
      >
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 px-6 py-6 text-white relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/15 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center space-x-2.5 mb-3">
            <div className="bg-white/15 border border-white/20 p-1.5 rounded-xl">
              <PiLogoMark className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-sky-300">
              Pi &amp; Pixels • Academy of CS
            </span>
          </div>

          <h2 id="welcome-modal-title" className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Welcome! Where would you like to go?
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 mt-1">
            Sign in to the Student Portal, browse free notes, or submit an admission inquiry.
          </p>
        </div>

        {/* Action Cards */}
        <div className="p-5 sm:p-6 space-y-3">
          {/* Option 1: Student Portal Direct Login */}
          <div className="rounded-2xl border-2 border-slate-900/15 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-4 text-white shadow-md">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="bg-sky-400/15 border border-sky-300/30 text-sky-300 p-2.5 rounded-xl shrink-0">
                  <LayoutDashboard className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-base font-extrabold text-white">Student Portal</p>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-400/20 text-sky-200 text-[10px] font-bold uppercase tracking-wider">
                      <Sparkles className="h-2.5 w-2.5" /> Free Access
                    </span>
                  </div>
                  <p className="text-xs text-blue-200 mt-0.5">
                    MCQs, Timed Digital Tests, Videos &amp; Leaderboards
                  </p>
                </div>
              </div>
            </div>

            {authError && (
              <p className="mb-2.5 text-xs text-rose-300 font-medium">{authError}</p>
            )}

            {currentUser ? (
              <button
                type="button"
                onClick={openPortal}
                className="w-full py-2.5 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Open Dashboard ({currentUser.displayName?.split(' ')[0] || 'Student'})</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={handleStudentLogin}
                  disabled={signingIn}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-white hover:bg-gray-50 text-gray-900 font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2.5 disabled:opacity-60"
                >
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
                    <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z" />
                    <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
                  </svg>
                  <span>{signingIn ? 'Signing in...' : 'Student Login with Google'}</span>
                </button>
                <button
                  type="button"
                  onClick={openPortal}
                  className="py-2.5 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-blue-100 transition-colors"
                >
                  Portal Page
                </button>
              </div>
            )}
          </div>

          {/* Option 2: Study Materials */}
          <button
            type="button"
            onClick={onGoToNotes}
            className="w-full flex items-center justify-between p-4 rounded-2xl border-2 border-blue-100 bg-blue-50/60 hover:bg-blue-50 hover:border-blue-500 text-left transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="bg-blue-700 text-white p-2.5 rounded-xl shrink-0 shadow-sm">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-blue-950 group-hover:text-blue-700 transition-colors">
                  Visit Study Materials
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Free ICSE &amp; ISC chapter-wise notes, Java code &amp; mock papers
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Option 3: Enrollment Form */}
          <button
            type="button"
            onClick={onGoToEnroll}
            className="w-full flex items-center justify-between p-4 rounded-2xl border-2 border-gray-200 bg-white hover:bg-gray-50 hover:border-blue-500 text-left transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="bg-gray-900 text-white p-2.5 rounded-xl shrink-0 shadow-sm">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                  Open Enrollment Form
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Admissions open for ICSE, ISC, CBSE &amp; Degree batches
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Subtle Skip / Close Link */}
          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors"
            >
              Continue to Main Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;