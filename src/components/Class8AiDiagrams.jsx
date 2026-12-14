import React from 'react';

/* 1. Three Core Domains of Artificial Intelligence (Data, Computer Vision, NLP) */
export const AiThreeDomainsSvg = () => (
  <svg
    viewBox="0 0 820 360"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Three Core Domains of Artificial Intelligence: Data, Computer Vision, and Natural Language Processing"
  >
    <rect x="0" y="0" width="820" height="360" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="30" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      The Three Core Domains of Artificial Intelligence (AI)
    </text>

    {/* Top Center Hub: AI */}
    <rect x="295" y="46" width="230" height="44" rx="22" fill="#1e3a8a" />
    <text x="410" y="73" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="800" fill="#ffffff">
      ARTIFICIAL INTELLIGENCE
    </text>

    {/* Connecting Lines */}
    <polyline points="410,90 410,112 146,112 146,128" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
    <line x1="410" y1="90" x2="410" y2="128" stroke="#0284c7" strokeWidth="2.2" />
    <polyline points="410,90 410,112 674,112 674,128" fill="none" stroke="#6d28d9" strokeWidth="2.2" />

    {/* Domain 1: Data Science / Statistical Data */}
    <g transform="translate(24, 130)">
      <rect width="244" height="206" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.2" />
      <rect width="244" height="42" rx="12" fill="#dbeafe" />
      <rect y="26" width="244" height="16" fill="#dbeafe" />
      <text x="122" y="27" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#1e3a8a">
        1. Data (Statistical AI)
      </text>
      <text x="122" y="64" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
        Finds patterns in numbers &amp; tables
      </text>
      <text x="18" y="92" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Weather &amp; price prediction
      </text>
      <text x="18" y="114" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • YouTube / Netflix recommendations
      </text>
      <text x="18" y="136" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Fraud detection in banking
      </text>
      <rect x="16" y="160" width="212" height="30" rx="7" fill="#eff6ff" stroke="#93c5fd" />
      <text x="122" y="179" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#1e40af">
        Input: Numbers, History, Logs
      </text>
    </g>

    {/* Domain 2: Computer Vision (CV) */}
    <g transform="translate(288, 130)">
      <rect width="244" height="206" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2.2" />
      <rect width="244" height="42" rx="12" fill="#e0f2fe" />
      <rect y="26" width="244" height="16" fill="#e0f2fe" />
      <text x="122" y="27" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0c4a6e">
        2. Computer Vision (CV)
      </text>
      <text x="122" y="64" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#0284c7">
        Helps machines &quot;see&quot; images &amp; video
      </text>
      <text x="18" y="92" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Face Unlock on smartphones
      </text>
      <text x="18" y="114" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Self-driving cars &amp; traffic signs
      </text>
      <text x="18" y="136" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Medical X-ray / MRI scan analysis
      </text>
      <rect x="16" y="160" width="212" height="30" rx="7" fill="#f0f9ff" stroke="#7dd3fc" />
      <text x="122" y="179" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#0369a1">
        Input: Photos, Cameras, Pixels
      </text>
    </g>

    {/* Domain 3: Natural Language Processing (NLP) */}
    <g transform="translate(552, 130)">
      <rect width="244" height="206" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.2" />
      <rect width="244" height="42" rx="12" fill="#ede9fe" />
      <rect y="26" width="244" height="16" fill="#ede9fe" />
      <text x="122" y="27" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#4c1d95">
        3. NLP (Language AI)
      </text>
      <text x="122" y="64" textAnchor="middle" fontFamily="sans-serif" fontSize="11.5" fontWeight="700" fill="#6d28d9">
        Understands human text &amp; speech
      </text>
      <text x="18" y="92" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Voice assistants (Siri, Alexa)
      </text>
      <text x="18" y="114" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Chatbots &amp; Google Translate
      </text>
      <text x="18" y="136" fontFamily="sans-serif" fontSize="11.2" fill="#334155">
        • Email spam filters &amp; spell-check
      </text>
      <rect x="16" y="160" width="212" height="30" rx="7" fill="#f5f3ff" stroke="#c4b5fd" />
      <text x="122" y="179" textAnchor="middle" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#5b21b6">
        Input: Text, Speech, Sentences
      </text>
    </g>
  </svg>
);

/* 2. 5-Stage AI Project Cycle & Core Anatomy of a Robot */
export const AiProjectCycleAndRobotSvg = () => (
  <svg
    viewBox="0 0 820 360"
    className="w-full h-auto max-w-4xl mx-auto select-none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="5-Stage AI Project Cycle and Robot Sense-Think-Act Architecture"
  >
    <defs>
      <marker id="ai-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
      </marker>
    </defs>

    <rect x="0" y="0" width="820" height="360" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="410" y="28" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a">
      5-Stage AI Project Cycle &amp; How a Robot Works (Sense → Think → Act)
    </text>

    {/* Top Section: 5-Stage AI Project Cycle */}
    <text x="24" y="54" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill="#0f172a">
      A. The 5-Stage AI Project Cycle
    </text>
    {[
      { step: '1. Problem', sub: 'Scoping', hint: 'Define goal', x: 24, bg: '#dbeafe', bd: '#1d4ed8', fg: '#1e3a8a' },
      { step: '2. Data', sub: 'Acquisition', hint: 'Collect data', x: 182, bg: '#e0f2fe', bd: '#0284c7', fg: '#0c4a6e' },
      { step: '3. Data', sub: 'Exploration', hint: 'Charts & patterns', x: 340, bg: '#ede9fe', bd: '#6d28d9', fg: '#4c1d95' },
      { step: '4. Modelling', sub: '& Training', hint: 'Train AI model', x: 498, bg: '#fef3c7', bd: '#d97706', fg: '#92400e' },
      { step: '5. Evaluation', sub: '& Testing', hint: 'Check accuracy', x: 656, bg: '#dcfce7', bd: '#15803d', fg: '#14532d' },
    ].map((item, idx) => (
      <g key={item.step}>
        <rect x={item.x} y="64" width="140" height="84" rx="10" fill={item.bg} stroke={item.bd} strokeWidth="2" />
        <text x={item.x + 70} y="88" textAnchor="middle" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" fill={item.fg}>
          {item.step}
        </text>
        <text x={item.x + 70} y="105" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="800" fill={item.fg}>
          {item.sub}
        </text>
        <text x={item.x + 70} y="130" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#475569">
          {item.hint}
        </text>
        {idx < 4 && (
          <line
            x1={item.x + 140}
            y1="106"
            x2={item.x + 154}
            y2="106"
            stroke="#1d4ed8"
            strokeWidth="2.2"
            markerEnd="url(#ai-arr)"
          />
        )}
      </g>
    ))}

    {/* Bottom Section: Robot Sense -> Think -> Act */}
    <g transform="translate(24, 174)">
      <rect width="772" height="164" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="386" y="26" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill="#0f172a">
        B. Anatomy of a Robot: Sense → Think → Act Loop
      </text>

      {/* Sensors */}
      <g transform="translate(24, 44)">
        <rect width="214" height="98" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="107" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#0c4a6e">
          1. SENSORS (Input)
        </text>
        <text x="107" y="46" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#0369a1">
          &quot;Eyes &amp; Ears&quot; of the Robot
        </text>
        <text x="107" y="68" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#334155">
          Cameras, Ultrasonic, IR,
        </text>
        <text x="107" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#334155">
          Temperature &amp; Touch Sensors
        </text>
      </g>

      <line x1="238" y1="93" x2="272" y2="93" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ai-arr)" />

      {/* Controller / AI Brain */}
      <g transform="translate(279, 44)">
        <rect width="214" height="98" rx="10" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
        <text x="107" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#1e3a8a">
          2. CONTROLLER (Think)
        </text>
        <text x="107" y="46" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#1d4ed8">
          &quot;Brain&quot; (CPU + AI Software)
        </text>
        <text x="107" y="68" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#334155">
          Processes sensor signals &amp;
        </text>
        <text x="107" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#334155">
          decides the next action
        </text>
      </g>

      <line x1="493" y1="93" x2="527" y2="93" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ai-arr)" />

      {/* Actuators */}
      <g transform="translate(534, 44)">
        <rect width="214" height="98" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
        <text x="107" y="24" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fontWeight="800" fill="#14532d">
          3. ACTUATORS (Output)
        </text>
        <text x="107" y="46" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#15803d">
          &quot;Muscles &amp; Limbs&quot;
        </text>
        <text x="107" y="68" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#334155">
          Motors, Wheels, Robotic Arms,
        </text>
        <text x="107" y="84" textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#334155">
          Grippers &amp; Speakers
        </text>
      </g>
    </g>
  </svg>
);