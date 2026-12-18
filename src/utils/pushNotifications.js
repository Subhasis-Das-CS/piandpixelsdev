import { getMessaging, getToken, onMessage, isSupported } from 'firebase/messaging';
import { doc, setDoc } from 'firebase/firestore';
import { app, db } from '../firebase';

const VAPID_KEY = 'BIKfYKkLw6WgohBzY5Dy4E3sM485IyekkYBhsMvB54p1cSHm1IsAFjBernp4Kw9fnt30Nw9khRoITC1MUOaco_E';
const PUSH_WORKER_URL = 'https://pi-pixels-push.subhashishdas2000.workers.dev';

// Registers FCM service worker in its own scope and waits until it is active
async function getMessagingRegistration() {
  const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
    scope: '/firebase-cloud-messaging-push-scope',
  });

  if (reg.active) return reg;

  await new Promise((resolve, reject) => {
    let settled = false;
    let watchedSw = null;

    const finish = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (watchedSw) watchedSw.removeEventListener('statechange', onStateChange);
      reg.removeEventListener('updatefound', onUpdateFound);
      if (err) reject(err);
      else resolve();
    };

    const timeout = setTimeout(() => {
      if (reg.active) {
        finish();
      } else {
        finish(
          new Error('Push service worker took too long to activate. Tap Enable Alerts once more.')
        );
      }
    }, 10000);

    const watchWorker = (sw) => {
      if (watchedSw) watchedSw.removeEventListener('statechange', onStateChange);
      watchedSw = sw;
      if (watchedSw) watchedSw.addEventListener('statechange', onStateChange);
    };

    const onStateChange = () => {
      if (reg.active || watchedSw?.state === 'activated') {
        finish();
      } else if (watchedSw?.state === 'redundant') {
        const replacement = reg.installing || reg.waiting;
        if (replacement && replacement !== watchedSw) {
          watchWorker(replacement);
        } else if (reg.active) {
          finish();
        } else {
          finish(
            new Error('Push service worker failed to activate. Verify /firebase-messaging-sw.js is deployed.')
          );
        }
      }
    };

    const onUpdateFound = () => {
      if (reg.installing) watchWorker(reg.installing);
    };

    reg.addEventListener('updatefound', onUpdateFound);

    const initialSw = reg.installing || reg.waiting;
    if (!initialSw) {
      finish(new Error('Push service worker did not install. Check /firebase-messaging-sw.js.'));
      return;
    }

    watchWorker(initialSw);
    onStateChange();
  });

  return reg;
}

export async function isPushSupported() {
  if (typeof window === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator)) {
    return false;
  }
  return isSupported();
}

export async function enableMobilePush(authUser, classId, previousClassId = null) {
  if (!authUser || !app) throw new Error('Please sign in first.');
  if (!(await isPushSupported())) {
    throw new Error('Push notifications are not supported on this browser.');
  }

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    throw new Error('Notification permission was denied.');
  }

  const swReg = await getMessagingRegistration();
  const messaging = getMessaging(app);
  const fcmToken = await getToken(messaging, {
    vapidKey: VAPID_KEY,
    serviceWorkerRegistration: swReg,
  });

  if (!fcmToken) {
    throw new Error('Could not generate a notification token for this device.');
  }

  // Subscribe device to 'all' + student's class topic via Cloudflare Worker
  const idToken = await authUser.getIdToken();
  const res = await fetch(`${PUSH_WORKER_URL}/subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ token: fcmToken, classId, previousClassId }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to subscribe device to push alerts.');
  }

  // Record token status in Firestore (optional, helpful for admin analytics)
  if (db) {
    await setDoc(
      doc(db, 'fcm_tokens', `${authUser.uid}_${fcmToken.slice(0, 12)}`),
      {
        uid: authUser.uid,
        classId: classId || 'all',
        token: fcmToken,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  }

  return fcmToken;
}

// Called from Admin Center right after saving a notice to portal_notifications
export async function sendMobilePushBroadcast(
  authUser,
  { title, message, targetClass = 'all', targetTab = 'dashboard' }
) {
  if (!authUser) throw new Error('Admin session required.');
  const idToken = await authUser.getIdToken();

  const res = await fetch(`${PUSH_WORKER_URL}/send`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ title, message, targetClass, targetTab }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to send mobile push notification.');
  }
  return data;
}

// Optional: show a system notification even if the portal tab is open in foreground
export async function listenForegroundMessages(onMessageCallback) {
  if (!(await isPushSupported()) || !app) return () => {};
  const messaging = getMessaging(app);
  return onMessage(messaging, (payload) => {
    onMessageCallback?.(payload);
  });
}