import React, { useState, useEffect } from 'react';
import { X, Smartphone, BookOpen, FileText, Trophy, Zap, ArrowUpRight } from 'lucide-react';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=in.piandpixels.portal';

const BANNER_DISMISS_KEY = 'pi_pixels_android_banner_dismissed_at';
const BANNER_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// Verified Version 5-M (37x37) QR Code SVG path for PLAY_STORE_URL (0 external requests)
const PLAY_STORE_QR_PATH =
  'M0,0h7v1h-7zM8,0h2v1h-2zM13,0h2v1h-2zM18,0h2v1h-2zM24,0h1v1h-1zM26,0h3v1h-3zM30,0h7v1h-7zM0,1h1v1h-1zM6,1h1v1h-1zM11,1h1v1h-1zM14,1h5v1h-5zM20,1h2v1h-2zM24,1h1v1h-1zM28,1h1v1h-1zM30,1h1v1h-1zM36,1h1v1h-1zM0,2h1v1h-1zM2,2h3v1h-3zM6,2h1v1h-1zM9,2h1v1h-1zM16,2h6v1h-6zM23,2h2v1h-2zM26,2h2v1h-2zM30,2h1v1h-1zM32,2h3v1h-3zM36,2h1v1h-1zM0,3h1v1h-1zM2,3h3v1h-3zM6,3h1v1h-1zM8,3h2v1h-2zM11,3h1v1h-1zM14,3h2v1h-2zM19,3h2v1h-2zM24,3h5v1h-5zM30,3h1v1h-1zM32,3h3v1h-3zM36,3h1v1h-1zM0,4h1v1h-1zM2,4h3v1h-3zM6,4h1v1h-1zM8,4h3v1h-3zM12,4h1v1h-1zM16,4h1v1h-1zM18,4h1v1h-1zM21,4h3v1h-3zM26,4h3v1h-3zM30,4h1v1h-1zM32,4h3v1h-3zM36,4h1v1h-1zM0,5h1v1h-1zM6,5h1v1h-1zM8,5h2v1h-2zM11,5h2v1h-2zM15,5h1v1h-1zM18,5h5v1h-5zM25,5h1v1h-1zM28,5h1v1h-1zM30,5h1v1h-1zM36,5h1v1h-1zM0,6h7v1h-7zM8,6h1v1h-1zM10,6h1v1h-1zM12,6h1v1h-1zM14,6h1v1h-1zM16,6h1v1h-1zM18,6h1v1h-1zM20,6h1v1h-1zM22,6h1v1h-1zM24,6h1v1h-1zM26,6h1v1h-1zM28,6h1v1h-1zM30,6h7v1h-7zM8,7h1v1h-1zM10,7h1v1h-1zM12,7h1v1h-1zM15,7h4v1h-4zM22,7h1v1h-1zM24,7h1v1h-1zM0,8h1v1h-1zM4,8h1v1h-1zM6,8h3v1h-3zM11,8h1v1h-1zM15,8h1v1h-1zM18,8h2v1h-2zM22,8h3v1h-3zM27,8h1v1h-1zM29,8h5v1h-5zM36,8h1v1h-1zM2,9h4v1h-4zM7,9h3v1h-3zM13,9h1v1h-1zM16,9h2v1h-2zM19,9h2v1h-2zM23,9h1v1h-1zM25,9h1v1h-1zM27,9h2v1h-2zM32,9h2v1h-2zM35,9h1v1h-1zM0,10h1v1h-1zM6,10h1v1h-1zM10,10h3v1h-3zM14,10h1v1h-1zM16,10h1v1h-1zM18,10h1v1h-1zM20,10h2v1h-2zM23,10h7v1h-7zM31,10h1v1h-1zM33,10h2v1h-2zM0,11h1v1h-1zM2,11h1v1h-1zM5,11h1v1h-1zM7,11h2v1h-2zM11,11h2v1h-2zM17,11h2v1h-2zM21,11h3v1h-3zM26,11h4v1h-4zM32,11h4v1h-4zM0,12h5v1h-5zM6,12h2v1h-2zM10,12h1v1h-1zM15,12h3v1h-3zM19,12h1v1h-1zM21,12h2v1h-2zM24,12h1v1h-1zM27,12h1v1h-1zM29,12h2v1h-2zM33,12h4v1h-4zM2,13h2v1h-2zM5,13h1v1h-1zM7,13h3v1h-3zM12,13h7v1h-7zM23,13h6v1h-6zM32,13h2v1h-2zM0,14h2v1h-2zM3,14h4v1h-4zM8,14h1v1h-1zM11,14h2v1h-2zM14,14h3v1h-3zM18,14h1v1h-1zM21,14h5v1h-5zM27,14h1v1h-1zM29,14h1v1h-1zM31,14h4v1h-4zM3,15h1v1h-1zM5,15h1v1h-1zM8,15h1v1h-1zM10,15h2v1h-2zM13,15h3v1h-3zM21,15h1v1h-1zM23,15h2v1h-2zM26,15h1v1h-1zM31,15h2v1h-2zM34,15h1v1h-1zM1,16h4v1h-4zM6,16h1v1h-1zM8,16h2v1h-2zM11,16h1v1h-1zM13,16h1v1h-1zM15,16h2v1h-2zM19,16h2v1h-2zM23,16h2v1h-2zM26,16h1v1h-1zM28,16h4v1h-4zM33,16h2v1h-2zM0,17h1v1h-1zM4,17h1v1h-1zM8,17h2v1h-2zM11,17h1v1h-1zM13,17h1v1h-1zM18,17h2v1h-2zM21,17h3v1h-3zM26,17h3v1h-3zM32,17h4v1h-4zM0,18h1v1h-1zM3,18h2v1h-2zM6,18h1v1h-1zM12,18h4v1h-4zM17,18h3v1h-3zM23,18h1v1h-1zM26,18h2v1h-2zM30,18h1v1h-1zM34,18h1v1h-1zM2,19h2v1h-2zM5,19h1v1h-1zM7,19h3v1h-3zM11,19h1v1h-1zM14,19h4v1h-4zM19,19h3v1h-3zM23,19h2v1h-2zM27,19h3v1h-3zM34,19h2v1h-2zM1,20h3v1h-3zM6,20h1v1h-1zM9,20h5v1h-5zM17,20h1v1h-1zM21,20h2v1h-2zM24,20h1v1h-1zM27,20h1v1h-1zM29,20h3v1h-3zM34,20h1v1h-1zM0,21h1v1h-1zM3,21h2v1h-2zM7,21h1v1h-1zM9,21h2v1h-2zM12,21h1v1h-1zM14,21h3v1h-3zM18,21h1v1h-1zM21,21h3v1h-3zM26,21h3v1h-3zM31,21h2v1h-2zM0,22h1v1h-1zM2,22h5v1h-5zM10,22h1v1h-1zM13,22h3v1h-3zM17,22h1v1h-1zM20,22h1v1h-1zM23,22h6v1h-6zM30,22h5v1h-5zM1,23h1v1h-1zM3,23h3v1h-3zM7,23h2v1h-2zM10,23h1v1h-1zM12,23h7v1h-7zM22,23h1v1h-1zM24,23h1v1h-1zM29,23h4v1h-4zM34,23h1v1h-1zM36,23h1v1h-1zM2,24h1v1h-1zM4,24h4v1h-4zM11,24h1v1h-1zM13,24h1v1h-1zM15,24h1v1h-1zM18,24h2v1h-2zM22,24h2v1h-2zM27,24h1v1h-1zM29,24h2v1h-2zM33,24h3v1h-3zM0,25h3v1h-3zM5,25h1v1h-1zM7,25h2v1h-2zM10,25h2v1h-2zM13,25h2v1h-2zM16,25h1v1h-1zM19,25h2v1h-2zM23,25h1v1h-1zM25,25h1v1h-1zM27,25h2v1h-2zM32,25h1v1h-1zM34,25h1v1h-1zM2,26h3v1h-3zM6,26h1v1h-1zM8,26h1v1h-1zM10,26h5v1h-5zM16,26h3v1h-3zM20,26h1v1h-1zM22,26h2v1h-2zM26,26h4v1h-4zM32,26h1v1h-1zM34,26h1v1h-1zM2,27h1v1h-1zM7,27h1v1h-1zM10,27h2v1h-2zM13,27h1v1h-1zM17,27h2v1h-2zM21,27h2v1h-2zM26,27h3v1h-3zM31,27h2v1h-2zM34,27h1v1h-1zM36,27h1v1h-1zM0,28h3v1h-3zM4,28h3v1h-3zM8,28h1v1h-1zM10,28h1v1h-1zM13,28h1v1h-1zM15,28h1v1h-1zM17,28h1v1h-1zM19,28h4v1h-4zM24,28h1v1h-1zM26,28h1v1h-1zM28,28h5v1h-5zM34,28h1v1h-1zM36,28h1v1h-1zM8,29h3v1h-3zM14,29h4v1h-4zM23,29h1v1h-1zM25,29h2v1h-2zM28,29h1v1h-1zM32,29h1v1h-1zM35,29h1v1h-1zM0,30h7v1h-7zM8,30h1v1h-1zM10,30h1v1h-1zM12,30h1v1h-1zM15,30h1v1h-1zM18,30h1v1h-1zM20,30h5v1h-5zM28,30h1v1h-1zM30,30h1v1h-1zM32,30h1v1h-1zM35,30h1v1h-1zM0,31h1v1h-1zM6,31h1v1h-1zM9,31h1v1h-1zM12,31h5v1h-5zM19,31h3v1h-3zM27,31h2v1h-2zM32,31h3v1h-3zM36,31h1v1h-1zM0,32h1v1h-1zM2,32h3v1h-3zM6,32h1v1h-1zM8,32h1v1h-1zM10,32h4v1h-4zM16,32h1v1h-1zM20,32h1v1h-1zM28,32h7v1h-7zM36,32h1v1h-1zM0,33h1v1h-1zM2,33h3v1h-3zM6,33h1v1h-1zM10,33h3v1h-3zM14,33h1v1h-1zM18,33h2v1h-2zM22,33h2v1h-2zM26,33h2v1h-2zM29,33h3v1h-3zM33,33h2v1h-2zM36,33h1v1h-1zM0,34h1v1h-1zM2,34h3v1h-3zM6,34h1v1h-1zM9,34h1v1h-1zM11,34h1v1h-1zM13,34h3v1h-3zM17,34h3v1h-3zM21,34h1v1h-1zM23,34h5v1h-5zM30,34h1v1h-1zM33,34h1v1h-1zM0,35h1v1h-1zM6,35h1v1h-1zM9,35h1v1h-1zM11,35h1v1h-1zM15,35h3v1h-3zM19,35h3v1h-3zM24,35h1v1h-1zM32,35h4v1h-4zM0,36h7v1h-7zM8,36h1v1h-1zM10,36h2v1h-2zM13,36h2v1h-2zM17,36h1v1h-1zM20,36h2v1h-2zM23,36h2v1h-2zM27,36h1v1h-1zM30,36h2v1h-2zM34,36h3v1h-3z';

/**
 * Returns true if the page is already running inside the Pi & Pixels Android App
 * (TWA / WebView / Capacitor / installed PWA), so app-install prompts stay hidden.
 */
export const isInsideAndroidApp = () => {
  if (typeof window === 'undefined') return false;
  try {
    const ua = navigator.userAgent || '';
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator?.standalone === true;
    const isAndroidReferrer = (document.referrer || '').startsWith('android-app://');
    const isWebView = /\bwv\b|; wv\)/i.test(ua);
    const isCapacitor = Boolean(window.Capacitor?.isNativePlatform?.());
    return Boolean(isStandalone || isAndroidReferrer || isWebView || isCapacitor);
  } catch {
    return false;
  }
};

const isAndroidMobileBrowser = () => {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /Android/i.test(ua) && !isInsideAndroidApp();
};

/* Official-style Google Play triangle icon */
const GooglePlayTriangle = ({ className = 'h-6 w-6 shrink-0' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 01-.61-1.335V3.15c0-.517.224-.995.609-1.336z"
    />
    <path
      fill="#34A853"
      d="M17.203 8.589L13.792 12 3.609 1.814a1.69 1.69 0 011.83-.177l11.764 6.952z"
    />
    <path
      fill="#FBBC05"
      d="M20.436 10.502c.752.444.752 1.552 0 1.996l-3.233 1.913L13.792 12l3.411-3.411 3.233 1.913z"
    />
    <path
      fill="#EA4335"
      d="M13.792 12l3.411 3.411-11.764 6.952a1.69 1.69 0 01-1.83-.177L13.792 12z"
    />
  </svg>
);

/**
 * 1. Reusable "GET IT ON Google Play" Badge
 * Automatically hides itself when already inside the Android app unless `alwaysShow` is true.
 */
export const PlayStoreBadge = ({
  size = 'md',
  className = '',
  alwaysShow = false,
}) => {
  if (!alwaysShow && isInsideAndroidApp()) return null;

  const sizeStyles =
    size === 'sm'
      ? 'px-3.5 py-2 rounded-lg gap-2.5'
      : size === 'lg'
      ? 'px-5 py-3 rounded-xl gap-3.5'
      : 'px-4 py-2.5 rounded-xl gap-3';

  const iconSize =
    size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-7 w-7' : 'h-6 w-6';

  const subText =
    size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-[10.5px]' : 'text-[10px]';

  const mainText =
    size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base';

  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Pi & Pixels Student Portal on Google Play"
      className={`inline-flex items-center bg-black hover:bg-slate-900 text-white border border-slate-600/80 transition-colors shadow-sm select-none ${sizeStyles} ${className}`}
    >
      <GooglePlayTriangle className={`${iconSize} shrink-0`} />
      <span className="flex flex-col text-left leading-none">
        <span className={`${subText} uppercase tracking-wider font-semibold text-slate-200`}>
          Get it on
        </span>
        <span className={`${mainText} font-bold tracking-tight text-white mt-0.5`}>
          Google Play
        </span>
      </span>
    </a>
  );
};

/**
 * 2. Smart Mobile-Only Top App Banner (Android browsers only, dismissible for 7 days)
 */
export const AndroidAppTopBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isAndroidMobileBrowser()) return;
    try {
      const dismissedAt = Number(localStorage.getItem(BANNER_DISMISS_KEY) || 0);
      if (dismissedAt && Date.now() - dismissedAt < BANNER_COOLDOWN_MS) {
        return;
      }
    } catch {
      // ignore storage errors
    }
    setVisible(true);
  }, []);

  if (!visible) return null;

  const handleDismiss = () => {
    try {
      localStorage.setItem(BANNER_DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 text-white border-b border-blue-800/70 px-3 py-2.5 sm:hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss app banner"
            className="p-1 rounded-md text-blue-300 hover:text-white hover:bg-white/10 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
          <img
            src="/logo.png"
            alt="Pi & Pixels App"
            className="h-8 w-8 rounded-lg border border-white/25 object-cover shrink-0 bg-blue-900"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="min-w-0">
            <p className="text-xs font-extrabold leading-tight truncate">
              Pi &amp; Pixels Android App
            </p>
            <p className="text-[11px] text-sky-200 leading-tight truncate">
              Free Notes, Board PYQs &amp; MCQs
            </p>
          </div>
        </div>

        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shrink-0 transition-colors"
        >
          Install
        </a>
      </div>
    </div>
  );
};

/**
 * 3. Dedicated Homepage "Study On The Go" Section with Scannable Desktop QR Code
 */
export const AndroidAppSpotlightSection = () => {
  if (isInsideAndroidApp()) return null;

  const highlights = [
    {
      icon: BookOpen,
      title: 'Chapter-Wise Notes & Diagrams',
      desc: 'ICSE & ISC syllabus notes with vector logic gates, K-Maps & Java code.',
    },
    {
      icon: FileText,
      title: 'Board PYQs & Sample Papers',
      desc: 'Solved board papers and 100% free shareable question paper PDFs.',
    },
    {
      icon: Trophy,
      title: 'MCQ Streaks & Mistake Bank',
      desc: 'Track daily streaks, accuracy graphs, and revisit weak topics fast.',
    },
    {
      icon: Zap,
      title: 'One-Tap Cloud Sync',
      desc: 'Sign in once with Google — progress stays synced across web & mobile.',
    },
  ];

  return (
    <section
      id="android-app"
      className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white shadow-xl border border-blue-800/60 p-6 sm:p-10 lg:p-12">
          {/* Subtle decorative glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <Smartphone className="h-3.5 w-3.5" /> Now Live on Google Play
                </span>
                <span className="text-xs font-semibold text-sky-200/90">
                  100% Free for All Students
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                  Study Computer Science Anywhere with the 
                  <span className="text-sky-300">Pi &amp; Pixels App</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-blue-100/90 max-w-2xl leading-relaxed">
                  Carry your entire ICSE &amp; ISC Study Hub, solved Board PYQs, timed practice
                  tests, and Java/Python programs right in your pocket.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl bg-white/5 border border-white/10 p-3.5"
                    >
                      <div className="p-2 rounded-xl bg-blue-600/30 border border-blue-400/30 text-sky-300 shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-blue-100/80 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <PlayStoreBadge size="lg" />
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-200 hover:text-white underline underline-offset-4 transition-colors"
                >
                  Open Play Store listing <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Desktop QR Card */}
            <div className="hidden md:flex lg:col-span-4 justify-center">
              <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-2xl border border-blue-200 flex flex-col items-center text-center max-w-[230px] w-full">
                <div className="flex items-center gap-2 mb-3">
                  <img
                    src="/logo.png"
                    alt="Pi & Pixels"
                    className="h-7 w-7 rounded-full border border-blue-200 object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className="text-xs font-extrabold text-blue-950 tracking-tight">
                    Pi &amp; Pixels Portal
                  </span>
                </div>

                <div className="p-2 rounded-xl bg-white border-2 border-slate-200">
                  <svg
                    viewBox="-4 -4 45 45"
                    className="w-40 h-40 block"
                    shapeRendering="crispEdges"
                    role="img"
                    aria-label="QR Code to download Pi & Pixels Android App on Google Play"
                  >
                    <rect x="-4" y="-4" width="45" height="45" fill="#ffffff" />
                    <path d={PLAY_STORE_QR_PATH} fill="#0f172a" />
                  </svg>
                </div>

                <p className="mt-3 text-xs font-extrabold text-slate-900">
                  Scan to Install on Android
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Point your phone camera at the QR code
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * 4. Compact Contextual Strip for WelcomeModal, PortalLoginGate, Study Hub & PYQ pages
 */
export const AndroidAppInlineStrip = ({ variant = 'light', className = '' }) => {
  if (isInsideAndroidApp()) return null;

  const isDark = variant === 'dark';

  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 border transition-all ${
        isDark
          ? 'bg-white/10 hover:bg-white/15 border-white/15 text-white'
          : 'bg-slate-50 hover:bg-blue-50/70 border-slate-200 hover:border-blue-300 text-slate-900'
      } ${className}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <GooglePlayTriangle className="h-5 w-5 shrink-0" />
        <div className="min-w-0 text-left">
          <p
            className={`text-xs font-bold leading-tight truncate ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Get the Pi &amp; Pixels Android App
          </p>
          <p
            className={`text-[11px] leading-tight truncate ${
              isDark ? 'text-sky-200' : 'text-slate-600'
            }`}
          >
            Free Notes, Board PYQs &amp; MCQs on Google Play
          </p>
        </div>
      </div>
      <span
        className={`inline-flex items-center gap-1 text-xs font-extrabold shrink-0 ${
          isDark
            ? 'text-emerald-300 group-hover:text-emerald-200'
            : 'text-blue-700 group-hover:text-blue-800'
        }`}
      >
        Install <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  );
};

export default PlayStoreBadge;