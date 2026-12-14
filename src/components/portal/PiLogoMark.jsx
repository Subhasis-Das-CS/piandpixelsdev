import React, { useId } from 'react';

const PiLogoMark = ({ className = 'h-6 w-6' }) => {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="10"
          x2="38"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>

      {/* Graceful Mathematical Pi Top Bar */}
      <path
        d="M10 17C11.8 13.8 14.8 13.2 19 13.5H36.5C38.2 13.5 39.2 12.8 39.8 11.5"
        stroke={`url(#${gradId})`}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left Leg (Classic Subtle Sweep) */}
      <path
        d="M18.5 14L16.8 30.5C16.3 34.2 14.8 36.2 12.8 37"
        stroke={`url(#${gradId})`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Right Leg (Classic Mathematical Foot Hook) */}
      <path
        d="M30 14V32.2C30 35.4 31.8 37 34.4 37C36.4 37 37.8 35.9 38.6 34.2"
        stroke={`url(#${gradId})`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Subtle "Pixels" Spark Accents */}
      <rect x="37.5" y="6.5" width="3.8" height="3.8" rx="1" fill="#38bdf8" />
      <rect x="42" y="11" width="2.6" height="2.6" rx="0.7" fill="#7dd3fc" opacity="0.85" />
    </svg>
  );
};

export default PiLogoMark;