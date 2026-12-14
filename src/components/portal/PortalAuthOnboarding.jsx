import React, { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup, signInWithRedirect } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import {
  PORTAL_CLASSES,
  PORTAL_BOARDS,
  PRESET_AVATARS,
  getAvatarById,
} from '../../data/portalConfig';
import MathMotionBackdrop from './MathMotionBackdrop';
import { ShieldCheck, ArrowRight, Sparkles, ArrowLeft, Check } from 'lucide-react';

export const PiLogoMark = ({ className = 'h-9 w-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="pi-mark-grad" x1="10" y1="10" x2="38" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#bae6fd" />
      </linearGradient>
    </defs>

    {/* Graceful Mathematical Pi Top Bar */}
    <path
      d="M10 17C11.8 13.8 14.8 13.2 19 13.5H36.5C38.2 13.5 39.2 12.8 39.8 11.5"
      stroke="url(#pi-mark-grad)"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Left Leg (Classic Subtle Sweep) */}
    <path
      d="M18.5 14L16.8 30.5C16.3 34.2 14.8 36.2 12.8 37"
      stroke="url(#pi-mark-grad)"
      strokeWidth="3.6"
      strokeLinecap="round"
    />

    {/* Right Leg (Classic Mathematical Foot Hook) */}
    <path
      d="M30 14V32.2C30 35.4 31.8 37 34.4 37C36.4 37 37.8 35.9 38.6 34.2"
      stroke="url(#pi-mark-grad)"
      strokeWidth="3.6"
      strokeLinecap="round"
    />

    {/* Subtle "Pixels" Spark Accents */}
    <rect x="37.5" y="6.5" width="3.8" height="3.8" rx="1" fill="#38bdf8" />
    <rect x="42" y="11" width="2.6" height="2.6" rx="0.7" fill="#7dd3fc" opacity="0.85" />
  </svg>
);

export const PortalLoginGate = ({ onBackHome }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error('Google Sign-In error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        // User intentionally closed the popup
      } else if (
        err.code === 'auth/popup-blocked' ||
        err.code === 'auth/operation-not-supported-in-this-environment'
      ) {
        try {
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirErr) {
          setError(`Sign-in failed (${redirErr.code}). Please open in Chrome or Safari.`);
        }
      } else if (err.code === 'auth/unauthorized-domain') {
        setError(
          `Domain "${window.location.hostname}" is not authorized in Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else {
        setError(`Could not sign in with Google (${err.code || 'unknown error'}).`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex flex-col justify-between p-4 sm:p-8 text-white overflow-hidden">
      {/* Dynamic 60fps Mathematical & Pixel Motion Backdrop */}
      <MathMotionBackdrop />

      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(56,189,248,0.14),transparent_70%)] z-0" />

      <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Pi &amp; Pixels Home
        </button>
      </div>

      <div className="relative z-10 max-w-md w-full mx-auto my-8 bg-white/95 backdrop-blur-md text-gray-900 rounded-3xl shadow-[0_20px_60px_rgba(2,6,23,0.65)] overflow-hidden border border-sky-300/30">
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-7 text-white text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 via-sky-300/15 to-blue-950/30 border border-sky-200/40 flex items-center justify-center mb-4 shadow-[0_0_28px_rgba(56,189,248,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] backdrop-blur-sm">
            <PiLogoMark className="h-10 w-10 drop-shadow-[0_2px_8px_rgba(56,189,248,0.5)]" />
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider text-sky-200 mb-2">
            <Sparkles className="h-3.5 w-3.5" /> Free Student Access
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight">Pi &amp; Pixels Student Portal</h1>
          <p className="text-xs sm:text-sm text-blue-100 mt-1.5">
            Practice MCQs, Timed Digital Tests, Analytics, Leaderboards &amp; Study Hub
          </p>
        </div>

        <div className="p-7 space-y-5">
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-3.5 text-xs text-blue-900 space-y-1.5">
            <p className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-blue-700 shrink-0" />
              One-Click Google Sign-In
            </p>
            <p className="text-gray-600 leading-relaxed">
              Your class syllabus, accuracy graphs, achievements, and mistake bank sync automatically across all your devices.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-gray-50 border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-bold text-sm sm:text-base shadow-sm transition-all flex items-center justify-center gap-3 disabled:opacity-60"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
              <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z" />
              <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            {loading ? 'Connecting to Google...' : 'Continue with Google'}
          </button>
        </div>
      </div>

      <p className="relative z-10 text-center text-xs text-blue-300/80">
        Pi &amp; Pixels — Academy of Computer Science • Guided by Subhasis Das
      </p>
    </div>
  );
};

export const PortalOnboardingForm = ({ user, onComplete, onSignOut }) => {
  const [name, setName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState('');
  const [classId, setClassId] = useState('class-10');
  const [board, setBoard] = useState('ICSE');
  const [avatarId, setAvatarId] = useState(PRESET_AVATARS[0].id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setSaving(true);
    const nowIso = new Date().toISOString();
    const todayDate = nowIso.slice(0, 10);

    const privateUserDoc = {
      uid: user.uid,
      email: user.email || '',
      name: cleanName,
      phone: cleanPhone,
      classId,
      board,
      avatarId,
      // Subscription-ready fields (free access for everyone right now)
      subscriptionPlan: 'free',
      subscriptionStatus: 'active',
      planExpiresAt: null,
      streak: 1,
      lastActiveDate: todayDate,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    // Safe public card for Community & Leaderboard (NO phone or email!)
    const publicProfileDoc = {
      uid: user.uid,
      displayName: cleanName,
      classId,
      board,
      avatarId,
      xp: 0,
      level: 1,
      levelTitle: 'Syntax Rookie',
      totalSolved: 0,
      accuracy: 0,
      firstTryAccuracy: 0,
      streak: 1,
      badges: [],
      strongTopics: [],
      updatedAt: nowIso,
    };

    try {
      await Promise.all([
        setDoc(doc(db, 'users', user.uid), privateUserDoc),
        setDoc(doc(db, 'public_profiles', user.uid), publicProfileDoc),
      ]);
      onComplete(privateUserDoc);
    } catch (err) {
      console.error('Onboarding save error:', err);
      setError('Could not save your profile. Please check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  const activeAvatar = getAvatarById(avatarId);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
        <div className="bg-gradient-to-r from-gray-950 via-blue-950 to-blue-900 p-6 sm:p-8 text-white flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              One-Time Setup
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Complete Your Student Profile
            </h1>
            <p className="text-xs sm:text-sm text-blue-200 mt-1">
              Signed in as {user?.email}
            </p>
          </div>
          <div
            className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${activeAvatar.bg} flex items-center justify-center text-3xl shadow-lg shrink-0`}
          >
            {activeAvatar.emoji}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Chatterjee"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Phone / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Class *
              </label>
              <select
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium"
              >
                {PORTAL_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Board *
              </label>
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium"
              >
                {PORTAL_BOARDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preset Avatar Picker */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
              Choose Your Profile Avatar
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
              {PRESET_AVATARS.map((av) => {
                const selected = av.id === avatarId;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setAvatarId(av.id)}
                    className={`relative rounded-xl p-2 border-2 flex flex-col items-center gap-1 transition-all ${
                      selected
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                        : 'border-gray-200 hover:border-blue-300 bg-white'
                    }`}
                  >
                    <span
                      className={`h-10 w-10 rounded-full bg-gradient-to-br ${av.bg} flex items-center justify-center text-xl`}
                    >
                      {av.emoji}
                    </span>
                    <span className="text-[10px] font-bold text-gray-700 truncate w-full text-center">
                      {av.label}
                    </span>
                    {selected && (
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onSignOut}
              className="text-xs font-semibold text-gray-500 hover:text-rose-600"
            >
              Use a different Google account
            </button>
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {saving ? 'Creating Profile...' : 'Enter Student Portal'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};