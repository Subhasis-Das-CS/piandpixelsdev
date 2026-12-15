import { useState, useEffect, useMemo, useCallback } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase';

const getTodayLocalIso = () => {
  try {
    return new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local timezone
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
};

const isExpired = (expiresAt) => {
  if (!expiresAt) return false;
  return String(expiresAt).slice(0, 10) < getTodayLocalIso();
};

const loadStoredSet = (storage, key) => {
  try {
    const raw = storage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const usePortalNotifications = ({
  userId = null,
  classId = null,
  enabled = false,
  isPreviewMode = false,
}) => {
  const [rawNotifications, setRawNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const readStorageKey = userId ? `pi_pixels_notif_read_${userId}` : null;
  const dismissStorageKey = userId ? `pi_pixels_notif_dismiss_${userId}` : null;

  const [readIds, setReadIds] = useState([]);
  const [dismissedIds, setDismissedIds] = useState([]);

  // Sync persisted read & session-dismissed IDs when user changes
  useEffect(() => {
    if (!readStorageKey || typeof window === 'undefined') {
      setReadIds([]);
      setDismissedIds([]);
      return;
    }
    setReadIds(loadStoredSet(window.localStorage, readStorageKey));
    setDismissedIds(loadStoredSet(window.sessionStorage, dismissStorageKey));
  }, [readStorageKey, dismissStorageKey]);

  // Real-time Firestore subscription to portal_notifications
  useEffect(() => {
    if (!enabled || !db) {
      setRawNotifications([]);
      return undefined;
    }

    setLoading(true);
    const unsub = onSnapshot(
      collection(db, 'portal_notifications'),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setRawNotifications(list);
        setLoading(false);
      },
      (err) => {
        console.error('Portal notifications listener error:', err);
        setLoading(false);
      }
    );

    return () => unsub();
  }, [enabled]);

  // Filter strictly to active, non-expired notifications matching this student / preview class
  const notifications = useMemo(() => {
    return rawNotifications
      .filter((n) => n.active !== false && !isExpired(n.expiresAt))
      .filter((n) => {
        if (n.targetType === 'all') return true;
        if (n.targetType === 'class') return Boolean(classId) && n.targetClassId === classId;
        if (n.targetType === 'student') {
          if (isPreviewMode) return false;
          return Boolean(userId) && n.targetUid === userId;
        }
        return false;
      })
      .sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        const aUrgent = a.priority === 'urgent';
        const bUrgent = b.priority === 'urgent';
        if (bUrgent !== aUrgent) return bUrgent ? 1 : -1;
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });
  }, [rawNotifications, classId, userId, isPreviewMode]);

  const readSet = useMemo(() => new Set(readIds), [readIds]);
  const dismissedSet = useMemo(() => new Set(dismissedIds), [dismissedIds]);

  const isRead = useCallback((id) => readSet.has(id), [readSet]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !readSet.has(n.id)).length,
    [notifications, readSet]
  );

  // Pick the highest-priority unread Pinned or Urgent notice for the top workspace banner
  const topBannerNotice = useMemo(() => {
    return (
      notifications.find(
        (n) =>
          (n.priority === 'urgent' || n.pinned) &&
          !readSet.has(n.id) &&
          !dismissedSet.has(n.id)
      ) || null
    );
  }, [notifications, readSet, dismissedSet]);

  const markAsRead = useCallback(
    (id) => {
      if (!id || isPreviewMode) return;
      setReadIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id].slice(-250);
        if (readStorageKey && typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(readStorageKey, JSON.stringify(next));
          } catch {
            // Ignore storage quota errors
          }
        }
        return next;
      });
    },
    [readStorageKey, isPreviewMode]
  );

  const markAllAsRead = useCallback(() => {
    if (isPreviewMode || notifications.length === 0) return;
    setReadIds((prev) => {
      const merged = Array.from(new Set([...prev, ...notifications.map((n) => n.id)])).slice(-250);
      if (readStorageKey && typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(readStorageKey, JSON.stringify(merged));
        } catch {
          // Ignore storage quota errors
        }
      }
      return merged;
    });
  }, [notifications, readStorageKey, isPreviewMode]);

  const dismissBanner = useCallback(
    (id) => {
      if (!id) return;
      setDismissedIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        if (dismissStorageKey && typeof window !== 'undefined') {
          try {
            window.sessionStorage.setItem(dismissStorageKey, JSON.stringify(next));
          } catch {
            // Ignore storage quota errors
          }
        }
        return next;
      });
    },
    [dismissStorageKey]
  );

  return {
    notifications,
    unreadCount,
    loading,
    isRead,
    markAsRead,
    markAllAsRead,
    topBannerNotice,
    dismissBanner,
  };
};