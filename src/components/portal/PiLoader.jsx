import React, { useEffect, useState } from 'react';

const PI_DIGITS = '3.14159265358979323846264338327950288419716939937510';

const PiLoader = ({
  message = 'Initializing Pi & Pixels Portal',
  fullScreen = true,
}) => {
  const [digitCount, setDigitCount] = useState(6);

  // Smoothly stream digits of Pi while loading
  useEffect(() => {
    const id = setInterval(() => {
      setDigitCount((prev) => (prev >= PI_DIGITS.length ? 6 : prev + 2));
    }, 120);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`${
        fullScreen ? 'min-h-screen' : 'min-h-[320px] rounded-2xl'
      } w-full bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden select-none`}
    >
      {/* Inline keyframes so no tailwind.config.js edit is needed */}
      <style>{`
        @keyframes piSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes piSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes piBarSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}</style>

      {/* Subtle Blueprint Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.18) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient Center Glow */}
      <div className="absolute h-64 w-64 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />

      {/* Animated Pi Core */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative h-32 w-32 flex items-center justify-center">
          {/* Outer Dashed Orbit Ring */}
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full"
            style={{ animation: 'piSpinSlow 8s linear infinite' }}
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="8 6"
              strokeOpacity="0.55"
            />
            {/* Orbiting Pixel Square */}
            <rect x="57" y="2" width="6" height="6" rx="1.5" fill="#38bdf8" />
          </svg>

          {/* Inner Reverse Orbit Ring */}
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]"
            style={{ animation: 'piSpinReverse 5s linear infinite' }}
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="2"
              strokeDasharray="36 90"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <rect x="106" y="57" width="6" height="6" rx="1.5" fill="#93c5fd" />
          </svg>

          {/* Glowing Pi Symbol Badge */}
          <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 border border-sky-300/40 shadow-[0_0_30px_rgba(56,189,248,0.45)] flex items-center justify-center">
            <span className="font-mono text-4xl font-extrabold text-white leading-none tracking-tight animate-pulse">
              π
            </span>
          </div>
        </div>

        {/* Brand & Status Text */}
        <p className="mt-5 text-base sm:text-lg font-extrabold tracking-tight text-white">
          Pi <span className="text-sky-400">&amp;</span> Pixels
        </p>
        <p className="mt-1 text-xs sm:text-sm font-medium text-blue-200">
          {message}
        </p>

        {/* Streaming Pi Digits Ticker */}
        <div className="mt-3 px-3.5 py-1 rounded-full bg-white/5 border border-blue-400/25 font-mono text-xs text-sky-300 tracking-wider min-w-[230px] text-center">
          π ≈ {PI_DIGITS.slice(0, digitCount)}
          <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 align-middle animate-pulse" />
        </div>

        {/* Sleek Indeterminate Progress Bar */}
        <div className="mt-4 w-48 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full w-2/5 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-400"
            style={{ animation: 'piBarSlide 1.3s ease-in-out infinite' }}
          />
        </div>
      </div>
    </div>
  );
};

export default PiLoader;