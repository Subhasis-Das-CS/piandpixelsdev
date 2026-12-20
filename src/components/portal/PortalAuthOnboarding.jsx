import React, { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import {
  PORTAL_CLASSES,
  PORTAL_BOARDS,
  PRESET_AVATARS,
  getAvatarById,
} from '../../data/portalConfig';
import { AndroidAppInlineStrip } from '../PlayStoreBadge';
import { Code, ShieldCheck, ArrowRight, Sparkles, ArrowLeft } from 'lucide-react';

// Lightweight Indian mobile format & obvious fake-pattern validator
export const validateIndianPhone = (rawInput = '') => {
  let digits = String(rawInput).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      phone: digits,
      error: 'Please enter a valid 10-digit Indian mobile number.',
    };
  }

  const hasTooManySameDigits = /(\d)\1{7,}/.test(digits); // e.g. 9999999999, 9000000000
  const isRepeatingPair = /^(\d\d)\1{4}$/.test(digits); // e.g. 9898989898
  const head8 = digits.slice(0, 8);
  const isSequential =
    '01234567890123456789'.includes(head8) ||
    '98765432109876543210'.includes(head8); // e.g. 9876543210, 6789012345

  if (hasTooManySameDigits || isRepeatingPair || isSequential) {
    return {
      valid: false,
      phone: digits,
      error: 'Please enter your real WhatsApp / mobile number.',
    };
  }

  return { valid: true, phone: digits, error: '' };
};

export const PortalLoginGate = ({ onBackHome, isAppMode = false }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error('Google Sign-In error:', err);
      if (err.code !== 'auth/popup-closed-by-user') {
        setError('Could not sign in with Google. Please allow popups and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex flex-col justify-between p-4 sm:p-8 text-white">
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between min-h-[24px]">
        {!isAppMode && onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Pi &amp; Pixels Home
          </button>
        )}
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white text-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-blue-200/30">
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-7 text-white text-center">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center mb-4">
            <Code className="h-7 w-7 text-sky-200" />
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider text-sky-200 mb-2">
            <Sparkles className="h-3.5 w-3.5" /> Free Student Access
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight">Pi &amp; Pixels Student Portal</h1>
          <p className="text-xs sm:text-sm text-blue-100 mt-1.5">
            Practice MCQs, Board PYQs, Logic Gate Lab, Digital Tests &amp; Study Hub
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

          <p className="text-center text-[11px] text-gray-500">
            By continuing, you agree to our{' '}
            <a
              href="/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline font-semibold"
            >
              Privacy Policy
            </a>
            .
          </p>

          {!isAppMode && (
            <div className="pt-4 border-t border-gray-100">
              <AndroidAppInlineStrip variant="light" />
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-blue-300/70">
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
  const [avatarId] = useState(
    () => PRESET_AVATARS[Math.floor(Math.random() * PRESET_AVATARS.length)].id
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleClassChange = (nextClassId) => {
    setClassId(nextClassId);
    if ((nextClassId === 'class-11' || nextClassId === 'class-12') && board === 'ICSE') {
      setBoard('ISC');
    } else if (
      (nextClassId === 'class-8' || nextClassId === 'class-9' || nextClassId === 'class-10') &&
      board === 'ISC'
    ) {
      setBoard('ICSE');
    } else if (nextClassId === 'degree') {
      setBoard('University / Other');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanName = name.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const phoneCheck = validateIndianPhone(phone);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error);
      return;
    }

    setSaving(true);
    const nowIso = new Date().toISOString();
    const todayDate = nowIso.slice(0, 10);

    const privateUserDoc = {
      uid: user.uid,
      email: user.email || '',
      name: cleanName,
      phone: phoneCheck.phone,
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
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
        <div className="bg-gradient-to-r from-gray-950 via-blue-950 to-blue-900 p-6 sm:p-8 text-white flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Quick One-Time Setup
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Complete Your Student Profile
            </h1>
            <p className="text-xs sm:text-sm text-blue-200 mt-1 truncate">
              Signed in as {user?.email}
            </p>
          </div>
          <div
            title={`${activeAvatar.label} — changeable anytime in Profile`}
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
                inputMode="tel"
                maxLength={15}
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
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
                onChange={(e) => handleClassChange(e.target.value)}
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

          <p className="text-[11px] text-gray-500">
            A random avatar ({activeAvatar.emoji} {activeAvatar.label}) has been assigned — you can switch avatars anytime inside <strong>Profile &amp; Badges</strong>. Your phone stays strictly private.
          </p>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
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