import React, { useState } from 'react';
import {
  PRESET_AVATARS,
  PORTAL_CLASSES,
  PORTAL_BOARDS,
  LEVEL_TIERS,
  BADGE_DEFINITIONS,
  getAvatarById,
} from '../../data/portalConfig';
import { validateIndianPhone } from './PortalAuthOnboarding';
import {
  Check,
  Save,
  ShieldCheck,
  Trophy,
  Lock,
  Sparkles,
  Flame,
  Trash2,
  AlertTriangle,
} from 'lucide-react';

const PortalProfileBadges = ({
  profile,
  metrics,
  isAdmin = false,
  onUpdateProfile,
  onDeleteAccount,
}) => {
  const [name, setName] = useState(profile.name || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [classId, setClassId] = useState(profile.classId || 'class-10');
  const [board, setBoard] = useState(profile.board || 'ICSE');
  const [avatarId, setAvatarId] = useState(profile.avatarId || PRESET_AVATARS[0].id);

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // Account Deletion Confirmation State (Required for Google Play Store Policy)
  const [showDeleteBox, setShowDeleteBox] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const activeAvatar = getAvatarById(avatarId);

  const handleSave = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: '', text: '' });

    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setStatusMsg({ type: 'error', text: 'Please enter your full name.' });
      return;
    }

    const phoneCheck = validateIndianPhone(phone);
    if (!phoneCheck.valid) {
      setStatusMsg({ type: 'error', text: phoneCheck.error });
      return;
    }

    setSaving(true);
    try {
      await onUpdateProfile({
        name: cleanName,
        phone: phoneCheck.phone,
        classId,
        board,
        avatarId,
      });
      setPhone(phoneCheck.phone);
      setStatusMsg({ type: 'success', text: 'Profile and avatar updated!' });
    } catch (err) {
      console.error('Profile update failed:', err);
      setStatusMsg({ type: 'error', text: 'Could not save changes. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!onDeleteAccount) return;
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') {
      setDeleteError('Please type DELETE in capital letters to confirm.');
      return;
    }
    setDeleteError('');
    setDeleting(true);
    try {
      await onDeleteAccount();
    } catch (err) {
      console.error('Account deletion failed:', err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setDeleteError('Google re-verification was cancelled. Please try again to confirm deletion.');
      } else {
        setDeleteError(
          err?.message || 'Could not delete account right now. Please email piandpixels@gmail.com.'
        );
      }
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Grid: Profile Editor + Student Rank Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Edit Profile & Avatar Picker */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div
                className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${activeAvatar.bg} flex items-center justify-center text-3xl shadow-md`}
              >
                {activeAvatar.emoji}
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                  Student Profile Settings
                </h2>
                <p className="text-xs text-gray-500">{profile.email}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase">
              <ShieldCheck className="h-3.5 w-3.5" /> {profile.subscriptionPlan || 'Free'} Plan
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (statusMsg.text) setStatusMsg({ type: '', text: '' });
                }}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Phone / WhatsApp (Private)
              </label>
              <input
                type="tel"
                inputMode="tel"
                maxLength={15}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (statusMsg.text) setStatusMsg({ type: '', text: '' });
                }}
                placeholder="10-digit mobile number"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Class
              </label>
              <select
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none"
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
                Board
              </label>
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none"
              >
                {PORTAL_BOARDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preset Avatar Grid */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
              Select Profile Avatar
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
                      className={`h-9 w-9 rounded-full bg-gradient-to-br ${av.bg} flex items-center justify-center text-lg`}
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

          {statusMsg.text && (
            <div
              className={`p-3 rounded-xl text-xs font-bold border ${
                statusMsg.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {statusMsg.text}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-gray-500">
              Your phone &amp; email stay strictly private. Only your name, avatar, class, level &amp; badges appear in Community.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="shrink-0 ml-3 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold inline-flex items-center gap-1.5 shadow-sm disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>

        {/* Right: Level & XP Ladder */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-blue-700" /> Student Level Ladder
              </h3>
              <p className="text-xs text-gray-500">
                Earn +10 XP per solved MCQ, +10 bonus for 1st-try, +50 per finished topic
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-extrabold">
              <Flame className="h-3.5 w-3.5" /> {profile.streak || 1}d
            </span>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {LEVEL_TIERS.map((tier) => {
              const reached = metrics.xp >= tier.minXp;
              const isCurrent = tier.level === metrics.levelInfo.level;
              return (
                <div
                  key={tier.level}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm ${
                    isCurrent
                      ? 'bg-blue-50 border-blue-400 ring-1 ring-blue-300 font-bold text-blue-950'
                      : reached
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                      : 'bg-gray-50 border-gray-200 text-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-7 w-7 rounded-lg flex items-center justify-center font-extrabold text-xs ${
                        isCurrent
                          ? 'bg-blue-700 text-white'
                          : reached
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {tier.level}
                    </span>
                    <span>{tier.title}</span>
                  </div>
                  <span className="font-mono text-xs font-bold">
                    {tier.minXp} XP
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Achievement Badges Showcase */}
      <section className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-gray-900 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" /> Achievements &amp; Badges
            </h3>
            <p className="text-xs text-gray-500">
              {metrics.unlockedBadges.length} of {BADGE_DEFINITIONS.length} badges unlocked
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = metrics.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-4 border-2 transition-all flex items-start gap-3 ${
                  unlocked
                    ? 'bg-gradient-to-br from-blue-50 to-white border-blue-300 shadow-sm'
                    : 'bg-gray-50 border-gray-200 opacity-65'
                }`}
              >
                <div
                  className={`h-11 w-11 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                    unlocked ? 'bg-blue-100' : 'bg-gray-200 grayscale'
                  }`}
                >
                  {unlocked ? badge.icon : <Lock className="h-5 w-5 text-gray-500" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="font-extrabold text-sm text-gray-900 truncate">
                      {badge.title}
                    </p>
                    {unlocked && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                        Earned
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5 leading-snug">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Account Privacy & Self-Service Deletion (Play Store Policy Compliant) */}
      {!isAdmin && onDeleteAccount && (
        <section className="bg-white rounded-2xl border border-rose-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-rose-950">
                  Delete Account &amp; Personal Data
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">
                  Permanently deletes your profile, phone number, leaderboard card, XP, and saved MCQ progress. This cannot be undone.
                </p>
              </div>
            </div>

            {!showDeleteBox && (
              <button
                type="button"
                onClick={() => {
                  setShowDeleteBox(true);
                  setDeleteError('');
                  setDeleteConfirmText('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-extrabold transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete My Account
              </button>
            )}
          </div>

          {showDeleteBox && (
            <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-4 space-y-3">
              <p className="text-xs font-semibold text-rose-900">
                Type <code className="px-1.5 py-0.5 rounded bg-white border border-rose-300 font-mono">DELETE</code> below to permanently erase your account. You may be asked to verify via Google Sign-In.
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => {
                    setDeleteConfirmText(e.target.value);
                    if (deleteError) setDeleteError('');
                  }}
                  placeholder="Type DELETE to confirm"
                  className="flex-1 px-3.5 py-2 rounded-xl border border-rose-300 bg-white text-sm font-mono font-bold text-gray-900 outline-none focus:ring-2 focus:ring-rose-500"
                />
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold disabled:opacity-60"
                >
                  {deleting ? 'Deleting...' : 'Permanently Delete Account'}
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => {
                    setShowDeleteBox(false);
                    setDeleteError('');
                  }}
                  className="px-4 py-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
              {deleteError && (
                <p className="text-xs font-bold text-rose-700">{deleteError}</p>
              )}
            </div>
          )}

          <div className="pt-1 text-[11px] text-gray-500 flex flex-wrap gap-4">
            <a href="/privacy/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline font-semibold">
              Privacy Policy
            </a>
            <a href="/delete-account/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline font-semibold">
              Account Deletion Policy
            </a>
          </div>
        </section>
      )}
    </div>
  );
};

export default PortalProfileBadges;
