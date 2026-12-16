// Detects whether Pi & Pixels is running inside the installed Android TWA / PWA app.
// Scoped strictly to sessionStorage so regular Chrome browser visits to piandpixels.in
// (and Googlebot / SEO pages) are never affected.

const APP_MODE_KEY = 'pi_portal_app_mode';
const ANDROID_PACKAGE_REFERRER = 'android-app://in.piandpixels.portal/';

export const isInstalledPortalApp = () => {
  if (typeof window === 'undefined') return false;

  try {
    const params = new URLSearchParams(window.location.search);
    const launchedViaAppQuery = params.get('app') === 'portal';
    const launchedViaPlayTwa =
      typeof document !== 'undefined' &&
      typeof document.referrer === 'string' &&
      document.referrer.startsWith(ANDROID_PACKAGE_REFERRER);
    const isStandaloneDisplay =
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator?.standalone === true;

    if (launchedViaAppQuery || launchedViaPlayTwa || isStandaloneDisplay) {
      sessionStorage.setItem(APP_MODE_KEY, '1');
      return true;
    }

    return sessionStorage.getItem(APP_MODE_KEY) === '1';
  } catch {
    return false;
  }
};
