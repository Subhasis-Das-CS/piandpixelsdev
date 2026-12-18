import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  BellRing,
  BellOff,
  CheckCheck,
  CheckCircle2,
  Pin,
  Clock,
  ArrowRight,
  Info,
  FileSpreadsheet,
  Video,
  BookOpen,
  AlertTriangle,
  Loader2,
  RefreshCw,
  X,
} from 'lucide-react';
import { auth } from '../../firebase';
import { isPushSupported, enableMobilePush } from '../../utils/pushNotifications';

const PRIORITY_STYLE = {
  info: {
    label: 'Notice',
    icon: Info,
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  exam: {
    label: 'Exam Alert',
    icon: FileSpreadsheet,
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  video: {
    label: 'New Video',
    icon: Video,
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  homework: {
    label: 'Homework',
    icon: BookOpen,
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  urgent: {
    label: 'Urgent',
    icon: AlertTriangle,
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

const formatRelativeDate = (iso) => {
  if (!iso) return '';
  try {
    const dt = new Date(iso);
    const diffMs = Date.now() - dt.getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  } catch {
    return '';
  }
};

const PortalNotificationsBell = ({
  notifications = [],
  unreadCount = 0,
  isRead,
  onMarkRead,
  onMarkAllRead,
  onActionNavigate,
  isPreviewMode = false,
  authUser = null,
  studentClassId = null,
}) => {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'
  const [pushSupported, setPushSupported] = useState(false);
  const [pushPermission, setPushPermission] = useState(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'default'
  );
  const [pushLoading, setPushLoading] = useState(false);
  const [pushSynced, setPushSynced] = useState(false);
  const [pushError, setPushError] = useState('');
  const containerRef = useRef(null);

  const effectiveUser = authUser || auth?.currentUser || null;
  const syncStorageKey = effectiveUser ? `pp_push_class_${effectiveUser.uid}` : null;

  // Check browser/TWA push support on mount
  useEffect(() => {
    let active = true;
    isPushSupported().then((supported) => {
      if (!active) return;
      setPushSupported(supported);
      if (supported && typeof Notification !== 'undefined') {
        setPushPermission(Notification.permission);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Auto-sync device token & class topic if permission was already granted
  useEffect(() => {
    if (isPreviewMode || !pushSupported || pushPermission !== 'granted' || !effectiveUser || !syncStorageKey) {
      return;
    }

    const currentClass = studentClassId || 'all';
    const lastSyncedClass = localStorage.getItem(syncStorageKey);

    if (lastSyncedClass === currentClass) {
      setPushSynced(true);
      return;
    }

    let cancelled = false;
    enableMobilePush(effectiveUser, studentClassId, lastSyncedClass && lastSyncedClass !== 'all' ? lastSyncedClass : null)
      .then(() => {
        if (cancelled) return;
        localStorage.setItem(syncStorageKey, currentClass);
        setPushSynced(true);
        setPushError('');
      })
      .catch((err) => {
        if (!cancelled) console.warn('Push auto-sync skipped:', err?.message);
      });

    return () => {
      cancelled = true;
    };
  }, [isPreviewMode, pushSupported, pushPermission, effectiveUser, studentClassId, syncStorageKey]);

  // Close popover on outside click or Escape key
  useEffect(() => {
    if (!open) return undefined;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleEnablePush = async () => {
    if (!effectiveUser || pushLoading) return;
    setPushLoading(true);
    setPushError('');
    try {
      const prevClass = syncStorageKey ? localStorage.getItem(syncStorageKey) : null;
      await enableMobilePush(
        effectiveUser,
        studentClassId,
        prevClass && prevClass !== 'all' ? prevClass : null
      );
      if (typeof Notification !== 'undefined') {
        setPushPermission(Notification.permission);
      }
      if (syncStorageKey) {
        localStorage.setItem(syncStorageKey, studentClassId || 'all');
      }
      setPushSynced(true);
    } catch (err) {
      if (typeof Notification !== 'undefined') {
        setPushPermission(Notification.permission);
      }
      setPushError(err?.message || 'Could not enable mobile alerts.');
    } finally {
      setPushLoading(false);
    }
  };

  const visibleList =
    filter === 'unread' ? notifications.filter((n) => !isRead(n.id)) : notifications;

  return (
    <div ref={containerRef} className="relative">
      {/* Header Bell Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications (${unreadCount} unread)`}
        className={`relative p-2 rounded-xl border transition-colors ${
          open
            ? 'bg-blue-50 border-blue-300 text-blue-800'
            : unreadCount > 0
            ? 'bg-white border-blue-200 text-blue-800 hover:bg-blue-50'
            : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
        }`}
      >
        <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm ring-2 ring-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {open && (
        <div className="fixed left-3 right-3 top-[4.25rem] sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 bg-white rounded-2xl border border-gray-200 shadow-2xl z-40 overflow-hidden flex flex-col max-h-[78vh]">
          {/* Panel Header */}
          <div className="px-4 py-3 bg-slate-950 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-sky-300" />
              <span className="text-sm font-extrabold">Notifications</span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-rose-600 text-[10px] font-extrabold">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {unreadCount > 0 && !isPreviewMode && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <CheckCheck className="h-3.5 w-3.5" /> Read all
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close notifications"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* All / Unread Toggle */}
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2 shrink-0">
            <div className="inline-flex rounded-lg bg-white p-0.5 border border-gray-200">
              {[
                { id: 'all', label: `All (${notifications.length})` },
                { id: 'unread', label: `Unread (${unreadCount})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilter(t.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                    filter === t.id
                      ? 'bg-blue-700 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {isPreviewMode && (
              <span className="text-[10px] font-bold text-amber-700">Preview Mode</span>
            )}
          </div>

          {/* Mobile Status-Bar Push Alerts Strip */}
          {!isPreviewMode && pushSupported && effectiveUser && (
            <div className="px-4 py-2.5 bg-indigo-50/70 border-b border-indigo-100 shrink-0">
              {pushPermission === 'granted' && pushSynced ? (
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Mobile alerts active on this device
                  </span>
                  <button
                    type="button"
                    onClick={handleEnablePush}
                    disabled={pushLoading}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
                    title="Refresh device push registration"
                  >
                    <RefreshCw className={`h-3 w-3 ${pushLoading ? 'animate-spin' : ''}`} />
                    Re-sync
                  </button>
                </div>
              ) : pushPermission === 'denied' ? (
                <div className="flex items-start gap-2 text-[11px] text-amber-800">
                  <BellOff className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-600" />
                  <span>
                    Mobile alerts are blocked. Allow notifications for <strong>Pi &amp; Pixels</strong> in your phone or browser settings.
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold text-indigo-950 leading-tight">
                      Get alerts on your phone bar
                    </p>
                    <p className="text-[10px] text-indigo-700 leading-tight mt-0.5">
                      Instant notice for tests, notes &amp; new videos
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleEnablePush}
                    disabled={pushLoading}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 disabled:opacity-60 text-white text-[11px] font-extrabold shadow-xs transition-colors"
                  >
                    {pushLoading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Enabling…
                      </>
                    ) : (
                      <>
                        <BellRing className="h-3.5 w-3.5" /> Enable Alerts
                      </>
                    )}
                  </button>
                </div>
              )}

              {pushError && (
                <p className="mt-1.5 text-[10px] font-bold text-rose-700">{pushError}</p>
              )}
            </div>
          )}

          {/* Notification Items List */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {visibleList.length === 0 ? (
              <div className="py-10 px-6 text-center space-y-1.5">
                <Bell className="h-8 w-8 text-gray-300 mx-auto" />
                <p className="text-sm font-extrabold text-gray-700">
                  {filter === 'unread' ? 'All caught up!' : 'No notices right now'}
                </p>
                <p className="text-xs text-gray-500">
                  Announcements, live test alerts, and new video updates from Subhasis Sir will appear here.
                </p>
              </div>
            ) : (
              visibleList.map((n) => {
                const unread = !isRead(n.id);
                const meta = PRIORITY_STYLE[n.priority] || PRIORITY_STYLE.info;
                const Icon = meta.icon;

                return (
                  <div
                    key={n.id}
                    onClick={() => {
                      if (unread) onMarkRead(n.id);
                    }}
                    className={`p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                      unread
                        ? 'bg-blue-50/45 hover:bg-blue-50/80'
                        : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {unread && (
                          <span
                            className="h-2 w-2 rounded-full bg-blue-600 shrink-0"
                            title="Unread"
                          />
                        )}
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${meta.badge}`}
                        >
                          <Icon className="h-3 w-3" /> {meta.label}
                        </span>
                        {n.pinned && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-amber-700">
                            <Pin className="h-2.5 w-2.5" /> Pinned
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400 font-semibold inline-flex items-center gap-0.5 shrink-0">
                        <Clock className="h-2.5 w-2.5" /> {formatRelativeDate(n.createdAt)}
                      </span>
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-snug ${
                        unread ? 'font-extrabold text-gray-950' : 'font-bold text-gray-800'
                      }`}
                    >
                      {n.title}
                    </p>

                    <p className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed">
                      {n.message}
                    </p>

                    {n.actionTab && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onMarkRead(n.id);
                            setOpen(false);
                            onActionNavigate(n.actionTab);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-[11px] font-extrabold shadow-xs"
                        >
                          {n.actionLabel || 'Open Section'} <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalNotificationsBell;