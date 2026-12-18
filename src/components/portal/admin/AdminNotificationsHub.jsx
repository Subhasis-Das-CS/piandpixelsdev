import React, { useState, useMemo } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../../../firebase';
import { PORTAL_CLASSES } from '../../../data/portalConfig';
import { sendMobilePushBroadcast } from '../../../utils/pushNotifications';
import {
  Bell,
  Plus,
  Edit3,
  Trash2,
  Pin,
  Eye,
  EyeOff,
  Users,
  User,
  Globe,
  Clock,
  Search,
  X,
  AlertTriangle,
  Video,
  BookOpen,
  FileSpreadsheet,
  Info,
  Sparkles,
  Smartphone,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

const NOTIFICATION_PRIORITIES = [
  {
    id: 'info',
    label: 'General Notice',
    icon: Info,
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    cardBorder: 'border-blue-200 bg-blue-50/40',
  },
  {
    id: 'exam',
    label: 'Exam / Test Alert',
    icon: FileSpreadsheet,
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    cardBorder: 'border-indigo-200 bg-indigo-50/40',
  },
  {
    id: 'video',
    label: 'New Video / Lesson',
    icon: Video,
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    cardBorder: 'border-emerald-200 bg-emerald-50/40',
  },
  {
    id: 'homework',
    label: 'Homework / Revision',
    icon: BookOpen,
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    cardBorder: 'border-amber-200 bg-amber-50/40',
  },
  {
    id: 'urgent',
    label: 'Urgent Update',
    icon: AlertTriangle,
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    cardBorder: 'border-rose-300 bg-rose-50/50',
  },
];

const ACTION_TABS = [
  { id: '', label: 'None (Info Only)' },
  { id: 'tests', label: 'Open Digital Tests' },
  { id: 'content', label: 'Open Content & Videos' },
  { id: 'practice', label: 'Open Practice MCQs' },
  { id: 'notes', label: 'Open Study Hub (Notes)' },
  { id: 'dashboard', label: 'Open Dashboard' },
];

const QUICK_TEMPLATES = [
  {
    label: 'Unit Test Live',
    priority: 'exam',
    title: 'New Digital Unit Test Published!',
    message:
      'A new timed digital test is now live in your Digital Tests tab. Complete it before the deadline without switching tabs.',
    actionTab: 'tests',
  },
  {
    label: 'New Lecture Video',
    priority: 'video',
    title: 'New Recorded Lecture Uploaded',
    message:
      'A new lecture video and chapter notes have been added to Content & Videos. Watch it before our next class and post doubts in the comments.',
    actionTab: 'content',
  },
  {
    label: 'MCQ Revision Target',
    priority: 'homework',
    title: 'Weekend Practice Target: 30 MCQs',
    message:
      'Complete at least 30 Practice MCQs from your current chapter and review your Mistake Bank before Monday.',
    actionTab: 'practice',
  },
];

const EMPTY_FORM = {
  targetType: 'class', // 'all' | 'class' | 'student'
  targetClassId: 'class-10',
  targetUid: '',
  priority: 'info',
  title: '',
  message: '',
  actionTab: '',
  expiresAt: '',
  pinned: false,
  active: true,
};

const getPriorityMeta = (id) =>
  NOTIFICATION_PRIORITIES.find((p) => p.id === id) || NOTIFICATION_PRIORITIES[0];

const isExpired = (expiresAt) => {
  if (!expiresAt) return false;
  const today = new Date().toISOString().slice(0, 10);
  return String(expiresAt).slice(0, 10) < today;
};

const formatDateShort = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return String(iso);
  }
};

const AdminNotificationsHub = ({
  notifications = [],
  students = [],
  pushTokens = [],
  adminUser = null,
  onNotificationsChange,
  loadError = '',
}) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [sendMobilePush, setSendMobilePush] = useState(true);
  const [repushingId, setRepushingId] = useState(null);
  const [pushFeedback, setPushFeedback] = useState(null); // { type: 'success' | 'error', text: string }
  const [studentPickerFilter, setStudentPickerFilter] = useState('all');

  // Manage list filters
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'archived' | 'expired'
  const [audienceFilter, setAudienceFilter] = useState('any'); // 'any' | 'all' | 'class' | 'student'
  const [searchQuery, setSearchQuery] = useState('');

  const effectiveAdmin = adminUser || auth?.currentUser || null;

  const getClassLabel = (cid) =>
    PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  const pickerStudents = useMemo(
    () =>
      students
        .filter((s) => studentPickerFilter === 'all' || s.classId === studentPickerFilter)
        .sort((a, b) => (a.name || '').localeCompare(b.name || '')),
    [students, studentPickerFilter]
  );

  // Count subscribed push devices matching the current target audience
  const targetDeviceCount = useMemo(() => {
    if (form.targetType === 'all') return pushTokens.length;
    if (form.targetType === 'class') {
      return pushTokens.filter((t) => t.classId === form.targetClassId).length;
    }
    if (form.targetType === 'student' && form.targetUid) {
      return pushTokens.filter((t) => t.uid === form.targetUid).length;
    }
    return 0;
  }, [pushTokens, form.targetType, form.targetClassId, form.targetUid]);

  const resolveTargetLabel = (data) => {
    if (data.targetType === 'all') return 'All Students';
    if (data.targetType === 'class') return getClassLabel(data.targetClassId);
    const matched = students.find((s) => s.id === data.targetUid);
    return matched
      ? `${matched.name} (${getClassLabel(matched.classId)})`
      : data.targetLabel || 'Individual Student';
  };

  const filteredNotifications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notifications
      .filter((n) => {
        const exp = isExpired(n.expiresAt);
        const live = n.active !== false && !exp;
        if (statusFilter === 'active' && !live) return false;
        if (statusFilter === 'archived' && n.active !== false) return false;
        if (statusFilter === 'expired' && !exp) return false;
        if (audienceFilter !== 'any' && n.targetType !== audienceFilter) return false;
        if (
          q &&
          !(n.title || '').toLowerCase().includes(q) &&
          !(n.message || '').toLowerCase().includes(q) &&
          !(n.targetLabel || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });
  }, [notifications, statusFilter, audienceFilter, searchQuery]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.message.trim()) return;
    if (form.targetType === 'student' && !form.targetUid) {
      alert('Please select a target student.');
      return;
    }

    setSaving(true);
    setPushFeedback(null);

    const actionMeta = ACTION_TABS.find((a) => a.id === form.actionTab);
    const payload = {
      targetType: form.targetType,
      targetClassId: form.targetType === 'class' ? form.targetClassId : '',
      targetUid: form.targetType === 'student' ? form.targetUid : '',
      targetLabel: resolveTargetLabel(form),
      priority: form.priority,
      title: form.title.trim(),
      message: form.message.trim(),
      actionTab: form.actionTab || '',
      actionLabel: form.actionTab && actionMeta ? actionMeta.label : '',
      expiresAt: form.expiresAt || '',
      pinned: Boolean(form.pinned),
      active: Boolean(form.active),
      updatedAt: new Date().toISOString(),
    };

    try {
      if (editingId) {
        await updateDoc(doc(db, 'portal_notifications', editingId), payload);
        onNotificationsChange((prev) =>
          prev.map((n) => (n.id === editingId ? { ...n, ...payload } : n))
        );
        setEditingId(null);
      } else {
        const createdPayload = { ...payload, createdAt: new Date().toISOString() };
        const ref = await addDoc(collection(db, 'portal_notifications'), createdPayload);
        onNotificationsChange((prev) => [{ id: ref.id, ...createdPayload }, ...prev]);
      }

      // Send native Android / Web Push via Cloudflare Worker when checked
      if (sendMobilePush && payload.active && payload.targetType !== 'student') {
        try {
          const targetClass =
            payload.targetType === 'class' ? payload.targetClassId : 'all';
          await sendMobilePushBroadcast(effectiveAdmin, {
            title: payload.title,
            message: payload.message,
            targetClass,
            targetTab: payload.actionTab || 'dashboard',
          });
          setPushFeedback({
            type: 'success',
            text: `Notification saved & pushed to Android mobile bar (${payload.targetLabel}).`,
          });
        } catch (pushErr) {
          console.error('Mobile push broadcast error:', pushErr);
          setPushFeedback({
            type: 'error',
            text: `Saved to portal bell, but mobile push failed: ${pushErr?.message || 'Check Worker URL / secrets.'}`,
          });
        }
      } else {
        setPushFeedback({
          type: 'success',
          text: editingId
            ? 'Notification updated in Student Portal bell.'
            : 'Notification published to Student Portal bell.',
        });
      }

      setForm(EMPTY_FORM);
      setSendMobilePush(true);
    } catch (err) {
      console.error('Publish notification error:', err);
      alert(
        'Could not save notification. Make sure the portal_notifications Firestore rule is published.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRepushMobile = async (item) => {
    if (item.targetType === 'student' || repushingId) return;
    const targetLabel = item.targetLabel || resolveTargetLabel(item);
    if (!window.confirm(`Send a mobile notification bar alert now to "${targetLabel}"?`)) {
      return;
    }

    setRepushingId(item.id);
    setPushFeedback(null);
    try {
      const targetClass = item.targetType === 'class' ? item.targetClassId : 'all';
      await sendMobilePushBroadcast(effectiveAdmin, {
        title: item.title,
        message: item.message,
        targetClass,
        targetTab: item.actionTab || 'dashboard',
      });
      setPushFeedback({
        type: 'success',
        text: `Mobile bar push sent to ${targetLabel}: "${item.title}"`,
      });
    } catch (err) {
      console.error('Re-push error:', err);
      setPushFeedback({
        type: 'error',
        text: `Mobile push failed: ${err?.message || 'Check Cloudflare Worker settings.'}`,
      });
    } finally {
      setRepushingId(null);
    }
  };

  const handleEditStart = (item) => {
    setEditingId(item.id);
    setSendMobilePush(false); // Avoid accidental duplicate pushes when editing text
    setPushFeedback(null);
    setForm({
      targetType: item.targetType || 'all',
      targetClassId: item.targetClassId || 'class-10',
      targetUid: item.targetUid || '',
      priority: item.priority || 'info',
      title: item.title || '',
      message: item.message || '',
      actionTab: item.actionTab || '',
      expiresAt: item.expiresAt || '',
      pinned: Boolean(item.pinned),
      active: item.active !== false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleField = async (item, field) => {
    const current = field === 'active' ? item.active !== false : Boolean(item[field]);
    const next = !current;
    await updateDoc(doc(db, 'portal_notifications', item.id), {
      [field]: next,
      updatedAt: new Date().toISOString(),
    });
    onNotificationsChange((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, [field]: next } : n))
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this notification permanently?')) return;
    await deleteDoc(doc(db, 'portal_notifications', id));
    onNotificationsChange((prev) => prev.filter((n) => n.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
      setSendMobilePush(true);
    }
  };

  const previewMeta = getPriorityMeta(form.priority);
  const PreviewIcon = previewMeta.icon;
  const activeCount = notifications.filter(
    (n) => n.active !== false && !isExpired(n.expiresAt)
  ).length;
  const mobilePushEligible = form.targetType !== 'student' && form.active;

  return (
    <div className="space-y-5">
      {loadError && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
          {loadError}
        </div>
      )}

      {pushFeedback && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-between gap-2 ${
            pushFeedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {pushFeedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            )}
            {pushFeedback.text}
          </span>
          <button
            type="button"
            onClick={() => setPushFeedback(null)}
            className="p-1 rounded-lg hover:bg-black/5"
            aria-label="Dismiss status"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Compose Notification Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              {editingId ? (
                <>
                  <Edit3 className="h-4 w-4 text-amber-600" /> Edit Notification
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 text-blue-700" /> Broadcast Student Notification
                </>
              )}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_FORM);
                  setSendMobilePush(true);
                }}
                className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1"
              >
                <X className="h-3.5 w-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          {/* Quick Templates */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-500 inline-flex items-center gap-1 mr-1">
              <Sparkles className="h-3 w-3 text-blue-600" /> Quick Fill:
            </span>
            {QUICK_TEMPLATES.map((tpl) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    priority: tpl.priority,
                    title: tpl.title,
                    message: tpl.message,
                    actionTab: tpl.actionTab,
                  }))
                }
                className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-[11px] font-bold"
              >
                + {tpl.label}
              </button>
            ))}
          </div>

          {/* Audience Targeting */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-gray-200 space-y-3">
            <p className="text-[11px] font-extrabold uppercase text-gray-600">
              1. Target Audience
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'all', label: 'All Students', icon: Globe },
                { id: 'class', label: 'Specific Class', icon: Users },
                { id: 'student', label: '1 Student', icon: User },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = form.targetType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, targetType: opt.id }))}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                      active
                        ? 'bg-blue-700 text-white border-blue-700 shadow-xs'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" /> {opt.label}
                  </button>
                );
              })}
            </div>

            {form.targetType === 'class' && (
              <select
                value={form.targetClassId}
                onChange={(e) => setForm({ ...form, targetClassId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm font-bold bg-white"
              >
                {PORTAL_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label} ({students.filter((s) => s.classId === c.id).length} students)
                  </option>
                ))}
              </select>
            )}

            {form.targetType === 'student' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={studentPickerFilter}
                  onChange={(e) => setStudentPickerFilter(e.target.value)}
                  className="px-2.5 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
                >
                  <option value="all">Filter Class: All</option>
                  {PORTAL_CLASSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <select
                  value={form.targetUid}
                  onChange={(e) => setForm({ ...form, targetUid: e.target.value })}
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm font-bold bg-white"
                >
                  <option value="">-- Choose Student --</option>
                  {pickerStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({getClassLabel(s.classId)})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Priority + Action Link + Expiry */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Priority / Tag
              </label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
              >
                {NOTIFICATION_PRIORITIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Deep-Link Button
              </label>
              <select
                value={form.actionTab}
                onChange={(e) => setForm({ ...form, actionTab: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
              >
                {ACTION_TABS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Auto-Expire Date
              </label>
              <input
                type="date"
                value={form.expiresAt}
                onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
              />
            </div>
          </div>

          {/* Title & Body */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Notification Heading *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Sunday 6 PM — ISC Class 12 K-Map Live Test"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Message Details *
              </label>
              <textarea
                rows="3"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write clear instructions, date/time, or revision notes..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.pinned}
                onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
                className="rounded border-gray-300 text-blue-700"
              />
              Pin to Top of Student Bell
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="rounded border-gray-300 text-blue-700"
              />
              Active Immediately
            </label>
          </div>

          {/* Android Mobile Bar Push Toggle */}
          <div
            className={`p-3 rounded-xl border transition-colors ${
              mobilePushEligible && sendMobilePush
                ? 'bg-indigo-50/80 border-indigo-200'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <label
              className={`flex items-start gap-2.5 ${
                mobilePushEligible ? 'cursor-pointer' : 'opacity-60 cursor-not-allowed'
              }`}
            >
              <input
                type="checkbox"
                checked={mobilePushEligible && sendMobilePush}
                disabled={!mobilePushEligible}
                onChange={(e) => setSendMobilePush(e.target.checked)}
                className="mt-0.5 rounded border-indigo-300 text-indigo-700"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-indigo-950 inline-flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-indigo-700" />
                    Also send to Android Mobile Notification Bar
                  </span>
                  {form.targetType !== 'student' && (
                    <span className="px-2 py-0.5 rounded-full bg-white border border-indigo-200 text-[10px] font-extrabold text-indigo-800">
                      {targetDeviceCount} device{targetDeviceCount === 1 ? '' : 's'} enabled
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-600 mt-0.5">
                  {form.targetType === 'student'
                    ? 'Mobile status-bar push works for All Students or Specific Class. 1-student notices appear inside their Portal Bell.'
                    : !form.active
                    ? 'Enable "Active Immediately" above to send a mobile bar push right away.'
                    : 'Pops up on phones with sound & vibration even when the Pi & Pixels app is closed.'}
                </p>
              </div>
            </label>
          </div>

          {/* Live Student Notification Card Preview */}
          {(form.title.trim() || form.message.trim()) && (
            <div className="space-y-1.5 pt-1">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                Preview (How Students Will See This)
              </p>
              <div className={`p-3.5 rounded-xl border space-y-1.5 ${previewMeta.cardBorder}`}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${previewMeta.badge}`}
                  >
                    <PreviewIcon className="h-3 w-3" /> {previewMeta.label}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500">
                    To: {resolveTargetLabel(form)}
                  </span>
                </div>
                <p className="text-sm font-extrabold text-gray-900">
                  {form.title || 'Notification Heading'}
                </p>
                <p className="text-xs text-gray-700 whitespace-pre-wrap">
                  {form.message || 'Notification message preview...'}
                </p>
                {form.actionTab && (
                  <span className="inline-block mt-1 px-2.5 py-1 rounded-lg bg-blue-700 text-white text-[10px] font-bold">
                    {ACTION_TABS.find((a) => a.id === form.actionTab)?.label} →
                  </span>
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold shadow-sm disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {mobilePushEligible && sendMobilePush ? 'Publishing & Pushing...' : 'Saving...'}
              </>
            ) : editingId ? (
              mobilePushEligible && sendMobilePush ? (
                'Update & Push to Mobile'
              ) : (
                'Update Notification'
              )
            ) : mobilePushEligible && sendMobilePush ? (
              'Publish & Push to Mobile'
            ) : (
              'Publish Notification'
            )}
          </button>
        </form>

        {/* Right: Published Notifications Queue */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <Bell className="h-4 w-4 text-blue-700" />
                Notifications Feed ({activeCount} Live / {notifications.length} Total)
              </h3>
              <p className="text-[11px] text-gray-500">
                Stored in <code className="font-mono">portal_notifications</code> •{' '}
                <span className="font-bold text-indigo-700">
                  {pushTokens.length} mobile alert device{pushTokens.length === 1 ? '' : 's'} registered
                </span>
              </p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[160px]">
              <Search className="h-3.5 w-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notices..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-gray-300 text-xs"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
            >
              <option value="all">Status: All</option>
              <option value="active">Live Now</option>
              <option value="archived">Archived / Paused</option>
              <option value="expired">Expired</option>
            </select>

            <select
              value={audienceFilter}
              onChange={(e) => setAudienceFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
            >
              <option value="any">Audience: Any</option>
              <option value="all">All Students</option>
              <option value="class">Class Notices</option>
              <option value="student">Individual</option>
            </select>
          </div>

          {filteredNotifications.length === 0 ? (
            <div className="py-12 text-center space-y-1.5 bg-gray-50 rounded-xl border border-gray-100">
              <Bell className="h-9 w-9 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-gray-600">No notifications here yet</p>
              <p className="text-xs text-gray-400">
                Compose a class alert, exam reminder, or personal student note on the left.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
              {filteredNotifications.map((n) => {
                const meta = getPriorityMeta(n.priority);
                const Icon = meta.icon;
                const exp = isExpired(n.expiresAt);
                const paused = n.active === false;
                const canRepush = n.targetType !== 'student' && !paused && !exp;

                return (
                  <div
                    key={n.id}
                    className={`p-3.5 rounded-xl border space-y-2 ${
                      paused || exp
                        ? 'border-gray-200 bg-gray-100/70 opacity-75'
                        : n.pinned
                        ? 'border-amber-300 bg-amber-50/40'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${meta.badge}`}
                          >
                            <Icon className="h-3 w-3" /> {meta.label}
                          </span>
                          <span className="text-[10px] font-extrabold uppercase text-blue-800">
                            To: {n.targetLabel || resolveTargetLabel(n)}
                          </span>
                          {n.pinned && (
                            <span className="text-[10px] font-extrabold text-amber-700 inline-flex items-center gap-0.5">
                              <Pin className="h-2.5 w-2.5" /> Pinned
                            </span>
                          )}
                          {paused && (
                            <span className="px-1.5 py-0.5 rounded bg-gray-200 text-gray-700 text-[10px] font-bold">
                              Archived
                            </span>
                          )}
                          {exp && (
                            <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">
                              Expired
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-extrabold text-gray-900 mt-1">{n.title}</p>
                        <p className="text-xs text-gray-600 whitespace-pre-wrap mt-0.5">
                          {n.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {canRepush && (
                          <button
                            type="button"
                            onClick={() => handleRepushMobile(n)}
                            disabled={repushingId === n.id}
                            className="p-1.5 rounded-lg bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 disabled:opacity-50"
                            title="Re-push to Android mobile bar"
                          >
                            {repushingId === n.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Smartphone className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleEditStart(n)}
                          className="p-1.5 rounded-lg bg-white border border-gray-200 text-blue-700 hover:bg-blue-50"
                          title="Edit"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleField(n, 'pinned')}
                          className={`p-1.5 rounded-lg bg-white border border-gray-200 ${
                            n.pinned ? 'text-amber-600' : 'text-gray-400 hover:text-amber-600'
                          }`}
                          title={n.pinned ? 'Unpin' : 'Pin'}
                        >
                          <Pin className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleField(n, 'active')}
                          className="p-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-blue-700"
                          title={paused ? 'Activate' : 'Archive / Pause'}
                        >
                          {paused ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(n.id)}
                          className="p-1.5 rounded-lg bg-white border border-gray-200 text-rose-600 hover:bg-rose-50"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-gray-200/70 text-[11px] text-gray-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Posted {formatDateShort(n.createdAt)}
                        {n.expiresAt ? ` • Expires ${formatDateShort(n.expiresAt)}` : ''}
                      </span>
                      {n.actionLabel && (
                        <span className="font-bold text-blue-700">Link: {n.actionLabel}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminNotificationsHub;