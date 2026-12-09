import React, { useState, useEffect } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';
import WelcomeModal from './components/WelcomeModal';
import EnrollModal from './components/EnrollModal';
import NotesPage from './pages/NotesPage';
import AdminPage from './pages/AdminPage';
import PracticePage from './pages/PracticePage';
import PracticeAnalyticsPage from './pages/PracticeAnalyticsPage';
import {
  BookOpen,
  Code,
  Phone,
  MapPin,
  Globe,
  Menu,
  X,
  ChevronRight,
  Award,
  Mail,
  Trophy,
  Star,
  MessageCircle,
  Send,
  CheckCircle,
  Cpu,
  Layers,
  Terminal,
  Target,
  ArrowUpRight,
  Zap,
  GraduationCap,
} from 'lucide-react';

const getPageFromHash = () => {
  if (window.location.hash.startsWith('#/practice-results')) return 'practice-results';
  if (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('practice')) {
    return 'practice';
  }
  if (window.location.hash.startsWith('#/practice')) return 'practice';
  if (window.location.hash.startsWith('#/notes')) return 'notes';
  if (window.location.hash.startsWith('#/admin')) return 'admin';
  return 'home';
};

const isSchoolLandingPage = () => {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.toLowerCase().includes('school');
};

/* Inline SVG Brand Icons */
const InstagramIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

/* Crisp Responsive Mathematical & CS Background Texture for Dark Hero */
const HeroMathTexture = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id="hero-math-grid" width="128" height="128" patternUnits="userSpaceOnUse">
        <path
          d="M 32 0 L 32 128 M 64 0 L 64 128 M 96 0 L 96 128 M 0 32 L 128 32 M 0 64 L 128 64 M 0 96 L 128 96"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="0.6"
          strokeOpacity="0.15"
        />
        <path
          d="M 128 0 L 0 0 0 128"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="1"
          strokeOpacity="0.24"
        />
        <rect x="-1.5" y="-1.5" width="3" height="3" fill="#38bdf8" fillOpacity="0.55" />
      </pattern>

      <linearGradient id="hero-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.06" />
        <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.40" />
        <stop offset="70%" stopColor="#60a5fa" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#818cf8" stopOpacity="0.08" />
      </linearGradient>

      <linearGradient id="hero-glow-stroke" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.16" />
        <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.22" />
      </linearGradient>
    </defs>

    {/* Blueprint Grid Base */}
    <rect width="100%" height="100%" fill="url(#hero-math-grid)" />

    {/* Sweeping Sine Wave & Exponential Curve */}
    <path
      d="M -40 430 Q 160 280, 360 390 T 760 360 T 1180 390 T 1560 300"
      fill="none"
      stroke="url(#hero-curve-grad)"
      strokeWidth="2.2"
    />
    <path
      d="M -20 520 C 260 510, 560 460, 860 310 S 1220 120, 1500 30"
      fill="none"
      stroke="url(#hero-glow-stroke)"
      strokeWidth="1.8"
      strokeDasharray="6 6"
    />

    {/* Corner Geometric Orbits */}
    <g fill="none">
      <circle cx="92%" cy="14%" r="96" stroke="#38bdf8" strokeWidth="1.1" strokeOpacity="0.26" strokeDasharray="6 6" />
      <circle cx="92%" cy="14%" r="54" stroke="#60a5fa" strokeWidth="0.9" strokeOpacity="0.26" />
      <circle cx="6%" cy="82%" r="80" stroke="#818cf8" strokeWidth="1.1" strokeOpacity="0.24" strokeDasharray="5 5" />
    </g>

    {/* Pixel Motifs */}
    <g fill="#38bdf8">
      <rect x="4%" y="22%" width="7" height="7" rx="1.5" opacity="0.38" />
      <rect x="6.5%" y="24%" width="5" height="5" rx="1" opacity="0.25" />
      <rect x="92%" y="60%" width="8" height="8" rx="1.5" opacity="0.36" />
      <rect x="94%" y="62.5%" width="5" height="5" rx="1" opacity="0.24" />
    </g>

    {/* Compact Mobile-Safe Corner Watermarks (< sm) */}
    <g className="sm:hidden" fontFamily="monospace" fontWeight="700">
      <text x="4%" y="9%" fontSize="34" fill="#38bdf8" opacity="0.32">π</text>
      <text x="84%" y="10%" fontSize="28" fill="#818cf8" opacity="0.30">∫</text>
      <text x="4%" y="56%" fontSize="11.5" fill="#7dd3fc" opacity="0.28">O(n log n)</text>
      <text x="72%" y="56%" fontSize="11.5" fill="#93c5fd" opacity="0.28">A ⊕ B</text>
      <text x="5%" y="96%" fontSize="22" fill="#60a5fa" opacity="0.28">Σ</text>
      <text x="72%" y="96%" fontSize="11.5" fill="#38bdf8" opacity="0.28">2ⁿ − 1</text>
    </g>

    {/* Rich Desktop Formulas & Binary Tree (>= sm) */}
    <g className="hidden sm:block">
      <g stroke="#60a5fa" strokeWidth="1.2" strokeOpacity="0.32" fill="#0f172a">
        <line x1="88%" y1="74%" x2="85.5%" y2="80%" />
        <line x1="88%" y1="74%" x2="90.5%" y2="80%" />
        <line x1="85.5%" y1="80%" x2="84%" y2="86%" />
        <line x1="85.5%" y1="80%" x2="87%" y2="86%" />
        <circle cx="88%" cy="74%" r="5" fill="#1d4ed8" fillOpacity="0.55" />
        <circle cx="85.5%" cy="80%" r="4.5" fill="#38bdf8" fillOpacity="0.5" />
        <circle cx="90.5%" cy="80%" r="4.5" fill="#38bdf8" fillOpacity="0.5" />
        <circle cx="84%" cy="86%" r="4" fill="#93c5fd" fillOpacity="0.45" />
        <circle cx="87%" cy="86%" r="4" fill="#93c5fd" fillOpacity="0.45" />
      </g>

      <g fontFamily="monospace" fontWeight="700">
        <text x="3.5%" y="17%" fontSize="54" fill="#38bdf8" opacity="0.34">π</text>
        <text x="11%" y="12%" fontSize="14" fill="#93c5fd" opacity="0.36">Σ(i=1→n) i = n(n+1)/2</text>
        <text x="72%" y="11%" fontSize="14" fill="#38bdf8" opacity="0.36">T(n) = 2T(n/2) + O(n)</text>
        <text x="91%" y="25%" fontSize="42" fill="#818cf8" opacity="0.30">∫</text>
        <text x="2.5%" y="48%" fontSize="13.5" fill="#60a5fa" opacity="0.32">F(A,B,C,D) = A&apos;B + CD&apos;</text>
        <text x="80%" y="50%" fontSize="13" fill="#7dd3fc" opacity="0.28">01010000 01001001</text>
        <text x="4%" y="83%" fontSize="15" fill="#38bdf8" opacity="0.36">A ⊕ B = A&apos;B + AB&apos;</text>
        <text x="36%" y="94%" fontSize="13.5" fill="#93c5fd" opacity="0.30">
          O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²)
        </text>
        <text x="76%" y="91%" fontSize="16" fill="#60a5fa" opacity="0.34">∀x ∈ ℕ, 2ⁿ &gt; n</text>
      </g>
    </g>
  </svg>
);

/* Clearly Visible Yet Clean Blueprint Math Texture for Light Sections */
const LightMathBackdrop = ({ id = 'light-math-pattern' }) => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id={id} width="240" height="240" patternUnits="userSpaceOnUse">
        <path
          d="M 60 0 L 60 240 M 120 0 L 120 240 M 180 0 L 180 240 M 0 60 L 240 60 M 0 120 L 240 120 M 0 180 L 240 180"
          fill="none"
          stroke="#2563eb"
          strokeWidth="0.6"
          strokeOpacity="0.07"
        />
        <path
          d="M 240 0 L 0 0 0 240"
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="1"
          strokeOpacity="0.11"
        />
        <path d="M -4 0 L 4 0 M 0 -4 L 0 4" stroke="#0284c7" strokeWidth="1.2" strokeOpacity="0.22" />

        <text x="18" y="46" fill="#1d4ed8" fillOpacity="0.15" fontSize="28" fontFamily="monospace" fontWeight="800">
          π
        </text>
        <text x="128" y="42" fill="#0284c7" fillOpacity="0.16" fontSize="12.5" fontFamily="monospace" fontWeight="700">
          O(n log n)
        </text>
        <text x="20" y="168" fill="#1e3a8a" fillOpacity="0.13" fontSize="13" fontFamily="monospace" fontWeight="700">
          A·B + A&apos;·C
        </text>
        <text x="176" y="196" fill="#1d4ed8" fillOpacity="0.16" fontSize="26" fontFamily="monospace" fontWeight="800">
          Σ
        </text>
        <text x="148" y="114" fill="#0284c7" fillOpacity="0.14" fontSize="20" fontFamily="monospace" fontWeight="700">
          ∫ dx
        </text>

        <path
          d="M 22 104 Q 44 82, 66 104 T 110 104"
          fill="none"
          stroke="#0284c7"
          strokeWidth="1.5"
          strokeOpacity="0.18"
        />

        <rect x="86" y="192" width="8" height="8" rx="1.5" fill="#2563eb" fillOpacity="0.16" />
        <rect x="97" y="192" width="8" height="8" rx="1.5" fill="none" stroke="#0284c7" strokeWidth="1.3" strokeOpacity="0.22" />
        <rect x="97" y="203" width="8" height="8" rx="1.5" fill="#0284c7" fillOpacity="0.15" />

        <line x1="196" y1="78" x2="184" y2="96" stroke="#1d4ed8" strokeWidth="1.1" strokeOpacity="0.16" />
        <line x1="196" y1="78" x2="208" y2="96" stroke="#1d4ed8" strokeWidth="1.1" strokeOpacity="0.16" />
        <circle cx="196" cy="78" r="3.5" fill="#1d4ed8" fillOpacity="0.18" />
        <circle cx="184" cy="96" r="3" fill="#0284c7" fillOpacity="0.18" />
        <circle cx="208" cy="96" r="3" fill="#0284c7" fillOpacity="0.18" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

/* Luminous Math & Logic Texture for the Blue-900 Study Hub Banner */
const BannerMathTexture = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id="banner-math-grid" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#93c5fd" strokeWidth="0.7" strokeOpacity="0.16" />
        <circle cx="0" cy="0" r="1.4" fill="#7dd3fc" fillOpacity="0.35" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#banner-math-grid)" />
    <g fontFamily="monospace" fontWeight="700" fill="#7dd3fc">
      <text x="84%" y="18%" fontSize="40" opacity="0.22">π</text>
      <text x="64%" y="18%" fontSize="13" opacity="0.22" className="hidden sm:block">F = Σ(0, 2, 5, 7)</text>
      <text x="74%" y="42%" fontSize="13" opacity="0.18" className="hidden sm:block">void push(int x)</text>
      <text x="4%" y="92%" fontSize="22" opacity="0.18">2ⁿ − 1</text>
    </g>
    <path
      d="M 540 20 Q 720 110, 920 40 T 1360 95"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="1.6"
      strokeOpacity="0.24"
    />
  </svg>
);

const BATCH_RESULTS = {
  '2026': {
    title: 'ICSE 2026 Batch',
    subtitle: 'Multiple Perfect 100/100 Scores',
    avg: '91.08',
    accent: 'blue',
    students: [
      { name: 'Ashmita Goswami', marks: 100 },
      { name: 'Aadi Karmakar', marks: 100 },
      { name: 'Subhradipto Acharjee', marks: 100 },
      { name: 'Bidisha Das', marks: 99 },
      { name: 'Urjita Paul', marks: 99 },
    ],
  },
  '2025': {
    title: 'ICSE 2025 Batch',
    subtitle: 'Multiple Perfect 100/100 Scores',
    avg: '92.26',
    accent: 'dark',
    students: [
      { name: 'Trishan Bhattacharya', marks: 100 },
      { name: 'Sreeyut Jana', marks: 100 },
      { name: 'Arinjoy Chanda', marks: 99 },
      { name: 'Abhigyan Bhattacharya', marks: 99 },
      { name: 'Saptaparna Sarkar', marks: 99 },
    ],
  },
};

const App = () => {
  const isSchoolPage = isSchoolLandingPage();
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [activeResultBatch, setActiveResultBatch] = useState('2026');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      if (
        window.location.hash.startsWith('#/notes') ||
        window.location.hash.startsWith('#/admin') ||
        window.location.hash.startsWith('#/practice')
      ) {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Regular homepage: WelcomeModal once per session
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
    return (
      !isSchoolPage &&
      getPageFromHash() === 'home' &&
      !sessionStorage.getItem('pi_pixels_welcome_dismissed')
    );
  });

  // school.html ad landing page: Direct Enrollment Inquiry Modal immediately on load
  const [showEnrollModal, setShowEnrollModal] = useState(() => {
    return isSchoolPage && getPageFromHash() === 'home';
  });

  const dismissWelcomeModal = () => {
    sessionStorage.setItem('pi_pixels_welcome_dismissed', 'true');
    setShowWelcomeModal(false);
  };

  const handleModalGoToNotes = () => {
    dismissWelcomeModal();
    setShowEnrollModal(false);
    window.location.hash = '#/notes';
  };

  const handleModalGoToEnroll = () => {
    dismissWelcomeModal();
    setTimeout(() => {
      document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  // On-Page Enrollment Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    session: '',
    grade: '',
    board: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'submitting', 'success', 'error'

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    if (!db) {
      setTimeout(() => {
        setFormStatus('success');
        setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
      }, 1500);
      return;
    }

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        status: 'new',
        adminNote: '',
        source: isSchoolPage ? 'school-page-form' : 'website-form',
        submittedAt: new Date().toISOString(),
      });
      setFormStatus('success');
      setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
    } catch (error) {
      console.error('Error submitting inquiry: ', error);
      setFormStatus('error');
    }
  };

  const handleBackHome = () => {
    if (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('practice')) {
      window.location.href = '/';
      return;
    }
    window.location.hash = '';
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  if (currentPage === 'practice-results') {
    return <PracticeAnalyticsPage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'practice') {
    return <PracticePage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'notes') {
    return <NotesPage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'admin') {
    return <AdminPage onBackHome={handleBackHome} />;
  }

  const renderBatchCard = (batchKey, extraClass = '') => {
    const batch = BATCH_RESULTS[batchKey];
    const isBlue = batch.accent === 'blue';
    return (
      <div
        key={batchKey}
        className={`min-w-0 border-2 rounded-2xl p-5 sm:p-8 transition-colors shadow-sm backdrop-blur-sm ${
          isBlue
            ? 'border-blue-100 bg-blue-50/75 hover:bg-blue-50'
            : 'border-gray-200 bg-gray-50/90 hover:bg-gray-100/90'
        } ${extraClass}`}
      >
        <div className="flex flex-wrap justify-between items-center gap-2.5 mb-5 sm:mb-6">
          <div>
            <h3 className={`text-xl sm:text-2xl font-bold ${isBlue ? 'text-blue-900' : 'text-gray-900'}`}>
              {batch.title}
            </h3>
            <p className={`text-xs font-semibold mt-0.5 ${isBlue ? 'text-blue-700' : 'text-gray-600'}`}>
              {batch.subtitle}
            </p>
          </div>
          <div
            className={`text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center shadow-sm ${
              isBlue ? 'bg-blue-700' : 'bg-gray-900'
            }`}
          >
            <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" /> Avg: {batch.avg}
          </div>
        </div>

        <div
          className={`bg-white rounded-xl shadow-sm border overflow-hidden ${
            isBlue ? 'border-blue-100' : 'border-gray-200'
          }`}
        >
          <div
            className={`flex items-center justify-between text-white font-semibold py-2.5 sm:py-3 px-3.5 sm:px-4 text-xs sm:text-sm ${
              isBlue ? 'bg-blue-900' : 'bg-gray-900'
            }`}
          >
            <span>Top Scorer Name</span>
            <span>Marks</span>
          </div>
          <div className="divide-y divide-gray-100">
            {batch.students.map((student, i) => (
              <div
                key={student.name}
                className={`flex items-center justify-between gap-3 py-3 px-3.5 sm:px-4 transition-colors text-sm ${
                  isBlue ? 'hover:bg-blue-50/60' : 'hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-gray-800 flex items-center gap-2 min-w-0">
                  <span className="font-mono text-xs text-gray-400 shrink-0 w-4">{i + 1}.</span>
                  <span className="truncate">{student.name}</span>
                </div>
                <span
                  className={`shrink-0 inline-block px-2.5 py-0.5 rounded-full font-bold text-xs ${
                    student.marks === 100
                      ? isBlue
                        ? 'bg-blue-100 text-blue-800 border border-blue-200'
                        : 'bg-gray-900 text-white'
                      : isBlue
                      ? 'text-blue-700'
                      : 'text-gray-900'
                  }`}
                >
                  {student.marks}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-sm text-gray-500 mt-3.5 text-center italic">
          * Displaying top 5 performers
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen font-sans bg-white text-gray-900 selection:bg-blue-700 selection:text-white overflow-x-hidden">
      {/* Modals: EnrollModal on school.html, WelcomeModal on index.html */}
      {isSchoolPage ? (
        <EnrollModal
          isOpen={showEnrollModal}
          onClose={() => setShowEnrollModal(false)}
          onGoToNotes={handleModalGoToNotes}
        />
      ) : (
        <WelcomeModal
          isOpen={showWelcomeModal}
          onClose={dismissWelcomeModal}
          onGoToNotes={handleModalGoToNotes}
          onGoToEnroll={handleModalGoToEnroll}
        />
      )}

      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 sm:h-20 items-center gap-2">
            {/* Logo area */}
            <a href="#home" onClick={closeMenu} className="flex items-center space-x-2 sm:space-x-2.5 group min-w-0">
              <div className="bg-blue-700 group-hover:bg-blue-800 p-1.5 sm:p-2 rounded-lg transition-colors shadow-sm shrink-0">
                <Code className="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-lg sm:text-2xl font-bold text-blue-900 tracking-tight leading-none whitespace-nowrap">
                  Pi <span className="text-black">&amp;</span> Pixels
                </span>
                <span className="text-[9px] sm:text-[11px] font-semibold text-gray-600 tracking-wider sm:tracking-widest uppercase mt-0.5 sm:mt-1 truncate">
                  Academy of Computer Science
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-5 lg:space-x-6">
              <a href="#programs" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
                Courses
              </a>
              <a
                href="#/notes"
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold hover:bg-blue-100 hover:border-blue-300 shadow-sm transition-all"
              >
                <BookOpen className="h-4 w-4 text-blue-600" />
                <span>Study Material</span>
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              </a>
              <a
                href="#/practice"
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 text-blue-800 hover:text-blue-600 font-semibold transition-colors"
              >
                <Target className="h-4 w-4 text-blue-600" />
                <span>ICSE MCQs</span>
              </a>
              <a href="#results" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
                Results
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
                Contact
              </a>
              <a
                href="#enroll"
                onClick={(e) => {
                  if (isSchoolPage) {
                    e.preventDefault();
                    setShowEnrollModal(true);
                  }
                }}
                className="px-5 py-2.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors shadow-md"
              >
                Enroll
              </a>
            </div>

            {/* Mobile quick Notes pill + menu button */}
            <div className="md:hidden flex items-center gap-1.5 shrink-0">
              <a
                href="#/notes"
                onClick={closeMenu}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold active:bg-blue-100"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Notes</span>
              </a>
              <button
                onClick={toggleMenu}
                className="p-2 rounded-lg text-gray-700 hover:text-blue-700 hover:bg-gray-100 focus:outline-none"
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMenuOpen && (
          <>
            <div
              onClick={closeMenu}
              className="fixed inset-0 top-16 bg-black/30 backdrop-blur-[1px] md:hidden z-40"
              aria-hidden="true"
            />
            <div className="relative z-50 md:hidden bg-white border-t border-gray-100 shadow-xl px-4 pt-3 pb-5 space-y-1.5">
              <a
                href="#/notes"
                onClick={closeMenu}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-700" />
                  Study Material Hub
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-700 text-white">
                  Free
                </span>
              </a>
              <a
                href="#/practice"
                onClick={closeMenu}
                className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-blue-900 bg-gray-50 border border-gray-200 hover:bg-blue-50 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-700" />
                  ICSE Java MCQ Practice
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  240 Qs
                </span>
              </a>
              <a href="#method" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Methodology
              </a>
              <a href="#programs" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Courses
              </a>
              <a href="#results" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Results
              </a>
              <a href="#contact" onClick={closeMenu} className="block px-3.5 py-2.5 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-lg">
                Contact &amp; Location
              </a>
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <a
                  href="#enroll"
                  onClick={(e) => {
                    closeMenu();
                    if (isSchoolPage) {
                      e.preventDefault();
                      setShowEnrollModal(true);
                    }
                  }}
                  className="py-3 bg-blue-700 text-white text-center text-sm font-bold rounded-xl shadow-sm active:bg-blue-800"
                >
                  Enroll Now
                </a>
                <a
                  href="tel:+917449858122"
                  onClick={closeMenu}
                  className="py-3 bg-gray-100 text-gray-900 text-center text-sm font-bold rounded-xl border border-gray-200 inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-4 w-4 text-blue-700" /> Call Us
                </a>
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-gray-950 via-slate-900 to-blue-950"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(56,189,248,0.18),transparent_70%)] z-0" />
        <div className="absolute inset-0 z-0">
          <HeroMathTexture />
        </div>
        <div className="sm:hidden absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_30%,rgba(15,23,42,0.55),transparent_80%)] z-0 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="min-w-0 w-full lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-900/70 border border-blue-500/40 text-blue-200 font-semibold text-[11px] sm:text-sm uppercase tracking-wider mb-5 sm:mb-6 shadow-[0_0_20px_rgba(29,78,216,0.4)]">
                <span className="w-2 h-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
                Admissions Open • 2026 &amp; 2027
              </div>

              <h1 className="text-[1.75rem] leading-[1.18] sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight mb-4 sm:mb-6 break-words">
                Beyond Computer Science.
                <span className="block mt-1.5 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">
                  Into the Science of Tomorrow.
                </span>
              </h1>

              <p className="max-w-2xl mx-auto lg:mx-0 text-sm sm:text-xl font-medium text-blue-100/95 leading-relaxed mb-4">
                Where Mathematics, Computing, Logic and Emerging Technologies converge — from ICSE &amp; ISC foundations to University Computer Science, AI, and Data Science.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-base sm:text-lg font-bold tracking-wide text-white mb-7 sm:mb-8">
                <span>Explore. Understand. Create.</span>
                <span className="hidden sm:inline text-blue-500">•</span>
                <span className="text-sm sm:text-base font-medium italic text-blue-300">
                  By Subhasis Sir.
                </span>
              </div>

              {/* Dual Primary CTAs */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4">
                <a
                  href="#enroll"
                  onClick={(e) => {
                    if (isSchoolPage) {
                      e.preventDefault();
                      setShowEnrollModal(true);
                    }
                  }}
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-base sm:text-lg transition-all transform hover:-translate-y-0.5 shadow-[0_8px_25px_rgba(37,99,235,0.4)] flex items-center justify-center"
                >
                  Enroll Now <ChevronRight className="ml-2 h-5 w-5" />
                </a>
                <a
                  href="#/notes"
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 bg-white/10 hover:bg-white/15 active:bg-white/20 text-white border border-blue-400/35 rounded-xl font-bold text-base sm:text-lg backdrop-blur-sm transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="h-5 w-5 text-blue-300" />
                  <span>Explore Study Hub</span>
                  <ArrowUpRight className="h-4 w-4 text-blue-300" />
                </a>
              </div>
            </div>

            {/* Right Interactive Academic Blueprint Card */}
            <div className="min-w-0 w-full lg:col-span-5">
              <div className="rounded-2xl bg-gray-950/90 border border-blue-500/30 shadow-2xl backdrop-blur-md overflow-hidden">
                <div className="px-4 sm:px-5 py-3 bg-gray-900/90 border-b border-gray-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-gray-600"></span>
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-blue-500"></span>
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-blue-300"></span>
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-blue-300 font-semibold tracking-wider truncate">
                    pi_and_pixels.blueprint
                  </span>
                </div>

                <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
                  <div className="font-mono text-[11px] sm:text-sm bg-gray-900/90 rounded-xl p-3.5 sm:p-4 border border-gray-800 leading-relaxed text-blue-100 overflow-x-auto max-w-full">
                    <p className="text-gray-400">// First-Principles CS Curriculum</p>
                    <p>
                      <span className="text-blue-400">const</span> focus = [
                    </p>
                    <p className="pl-3.5 sm:pl-5">
                      <span className="text-blue-200">&quot;Logic &amp; K-Maps&quot;</span>,{' '}
                      <span className="text-blue-200">&quot;Java &amp; Python&quot;</span>,
                    </p>
                    <p className="pl-3.5 sm:pl-5">
                      <span className="text-blue-200">&quot;DSA &amp; Big-O&quot;</span>,{' '}
                      <span className="text-blue-200">&quot;AI &amp; Data Science&quot;</span>
                    </p>
                    <p>];</p>
                    <p className="mt-1.5">
                      <span className="text-blue-400">while</span> (curious) &#123;{' '}
                      <span className="text-white font-semibold">masterFundamentals()</span>; &#125;
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div className="min-w-0 rounded-xl bg-blue-950/70 border border-blue-800/50 p-3 sm:p-3.5">
                      <p className="font-mono text-[10px] sm:text-[11px] text-blue-300 uppercase tracking-wider">
                        Board Excellence
                      </p>
                      <p className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 leading-tight">
                        Many Centums
                      </p>
                      <p className="text-[11px] sm:text-xs text-blue-200/80 mt-0.5">
                        Perfect 100/100 Scores
                      </p>
                    </div>
                    <div className="min-w-0 rounded-xl bg-blue-950/70 border border-blue-800/50 p-3 sm:p-3.5">
                      <p className="font-mono text-[10px] sm:text-[11px] text-blue-300 uppercase tracking-wider">
                        Batch Average
                      </p>
                      <p className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 leading-tight">
                        91.5+
                      </p>
                      <p className="text-[11px] sm:text-xs text-blue-200/80 mt-0.5">
                        Consistent Distinction
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
                    {['ICSE / ISC (VI–XII)', 'CBSE (IX–XII)', 'B.Tech / BCA / MCA', 'AI & Data Science'].map((tag) => (
                      <span
                        key={tag}
                        className="text-[10.5px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-md bg-gray-800 text-blue-200 border border-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Stats Strip */}
          <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-left">
            {[
              { value: '100 / 100', label: 'Many Perfect Board Centums' },
              { value: '92.26%', label: 'Peak ICSE Batch Average' },
              { value: 'Class VI → MCA', label: 'School Boards to Degree CS' },
              { value: 'Free Study Hub', label: 'Notes, Diagrams & Mocks' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-xl bg-white/[0.04] border border-blue-500/20 p-3.5 sm:bg-transparent sm:border-0 sm:p-0 sm:px-2"
              >
                <p className="text-base sm:text-2xl font-extrabold text-white">{stat.value}</p>
                <p className="text-[11px] sm:text-sm text-blue-200/80 mt-1 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Philosophy / The Pi & Pixels Method */}
      <section id="method" className="relative py-14 sm:py-20 bg-white overflow-hidden border-b border-gray-100">
        <LightMathBackdrop id="method-math-bg" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="inline-block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
              π (Logic) + Pixels (Computation)
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              The Pi &amp; Pixels Approach
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-blue-700 mx-auto rounded-full mb-4 sm:mb-5"></div>
            <p className="text-base sm:text-lg text-gray-600">
              We don&apos;t teach students to memorize syntax for a single exam — we train mathematical reasoning, algorithmic clarity, and clean engineering habits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: Target,
                badge: '01 • First Principles',
                title: 'Mathematical Rigor',
                desc: 'Boolean algebra, K-Maps, number systems, summations, and Big-O complexity derived step-by-step from first principles.',
              },
              {
                icon: Terminal,
                badge: '02 • Dry-Run Mastery',
                title: 'Board-Ready Coding',
                desc: 'Line-by-line memory tracing, recursion call-stack tables, and clean Java & Python code aligned strictly to CISCE & CBSE standards.',
              },
              {
                icon: Layers,
                badge: '03 • Visual Learning',
                title: 'Structured Study Hub',
                desc: 'Custom SVG logic circuits, K-Map groupings, data-structure diagrams, LaTeX formulas, and full-length solved mock papers.',
              },
              {
                icon: Cpu,
                badge: '04 • Future Track',
                title: 'Beyond Textbooks',
                desc: 'Seamless bridge from school fundamentals to Data Structures, Algorithms, Artificial Intelligence, and Data Science.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="min-w-0 bg-white/95 rounded-2xl p-5 sm:p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <span className="font-mono text-[10.5px] sm:text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5 sm:mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="relative py-14 sm:py-20 bg-gray-50 overflow-hidden">
        <LightMathBackdrop id="programs-math-bg" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="inline-block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-white border border-blue-200 px-3 py-1 rounded-full mb-3">
              Structured Pathways
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Our Programs</h2>
            <div className="w-20 sm:w-24 h-1 bg-blue-700 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Comprehensive curricula designed to build an unshakeable foundation and advance your technical expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            {/* Board Curriculum Card */}
            <div className="min-w-0 bg-white rounded-2xl shadow-lg sm:shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="bg-blue-900 px-5 py-4 sm:px-8 sm:py-6 flex items-center justify-between gap-3">
                <div className="flex items-center min-w-0">
                  <BookOpen className="h-7 w-7 sm:h-8 sm:w-8 text-blue-300 mr-3 sm:mr-4 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">Board Curriculum</h3>
                    <p className="text-xs text-blue-200 mt-0.5 truncate">School Foundation &amp; Board Excellence</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-md bg-blue-800 text-blue-100 border border-blue-700">
                  VI – XII
                </span>
              </div>
              <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between">
                <ul className="space-y-5 sm:space-y-6">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-blue-700"></div>
                      </div>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <h4 className="text-lg sm:text-xl font-bold text-gray-900">ICSE &amp; ISC Curriculum</h4>
                      <p className="text-blue-700 font-semibold text-xs sm:text-sm mb-1.5">
                        Class VI to XII (Computer Applications &amp; Computer Science)
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Structured coverage of Java (BlueJ), Python foundations, Boolean Algebra &amp; K-Maps, Combinational Circuits, Recursion, 2D Matrices, Data Structures, and 70/100-mark board papers.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-blue-700"></div>
                      </div>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <h4 className="text-lg sm:text-xl font-bold text-gray-900">CBSE Curriculum</h4>
                      <p className="text-blue-700 font-semibold text-xs sm:text-sm mb-1.5">
                        Class IX to XII (Computer Science &amp; IP)
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Python programming, data handling, SQL &amp; relational databases, computer networks, and practical project guidance tailored for top board performance.
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <a href="#/notes" className="text-sm font-bold text-blue-700 hover:text-blue-900 inline-flex items-center">
                    Browse Free Notes <ChevronRight className="h-4 w-4 ml-1" />
                  </a>
                  <a
                    href="#enroll"
                    onClick={(e) => {
                      if (isSchoolPage) {
                        e.preventDefault();
                        setShowEnrollModal(true);
                      }
                    }}
                    className="text-sm font-bold text-gray-800 hover:text-blue-700 inline-flex items-center"
                  >
                    Request Batch Details <ArrowUpRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Specialized Programs Card */}
            <div className="min-w-0 bg-white rounded-2xl shadow-lg sm:shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="bg-blue-700 px-5 py-4 sm:px-8 sm:py-6 flex items-center justify-between gap-3">
                <div className="flex items-center min-w-0">
                  <Award className="h-7 w-7 sm:h-8 sm:w-8 text-blue-200 mr-3 sm:mr-4 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">Degree &amp; Specialized</h3>
                    <p className="text-xs text-blue-100 mt-0.5 truncate">University CS &amp; Emerging Tech Tracks</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-md bg-blue-800 text-blue-100 border border-blue-600">
                  UG / PG
                </span>
              </div>
              <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between">
                <ul className="space-y-4 sm:space-y-5">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                        <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-700" />
                      </div>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <h4 className="text-base sm:text-lg font-bold text-gray-900">B.Tech, BCA, MCA, BSc CS</h4>
                      <p className="text-sm text-gray-600">
                        Core university subjects: C/C++/Java/Python, Data Structures &amp; Algorithms, DBMS, Operating Systems, Digital Logic &amp; Computer Architecture.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                        <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-700" />
                      </div>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <h4 className="text-base sm:text-lg font-bold text-gray-900">Artificial Intelligence</h4>
                      <p className="text-sm text-gray-600">
                        Machine Learning fundamentals, Neural Networks, mathematical foundations, and modern AI workflows.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                        <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-700" />
                      </div>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <h4 className="text-base sm:text-lg font-bold text-gray-900">Data Science</h4>
                      <p className="text-sm text-gray-600">
                        Statistical thinking, Python data analysis, visualization, and real-world analytical problem solving.
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-gray-100 flex items-center justify-end">
                  <a
                    href="#enroll"
                    onClick={(e) => {
                      if (isSchoolPage) {
                        e.preventDefault();
                        setShowEnrollModal(true);
                      }
                    }}
                    className="text-sm font-bold text-blue-700 hover:text-blue-900 inline-flex items-center"
                  >
                    Inquire for Mentorship <ArrowUpRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Study Hub Showcase Banner */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white relative overflow-hidden">
        <BannerMathTexture />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/90 border border-blue-500/60 text-blue-100 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3.5">
                <Zap className="h-3.5 w-3.5 text-sky-300" />
                Open Digital Resource
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2.5 sm:mb-3">
                Explore the Pi &amp; Pixels Study Hub
              </h2>
              <p className="text-blue-100 text-sm sm:text-lg leading-relaxed max-w-2xl">
                Access chapter-wise ICSE &amp; ISC Computer Science notes complete with interactive Q&amp;A toggles, visual SVG logic gates &amp; K-Maps, LaTeX mathematical proofs, Java/Python programs, and 240 interactive ICSE Java practice MCQs.
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <a
                href="#/notes"
                className="w-full sm:w-auto px-6 py-3.5 sm:py-4 bg-white text-blue-900 hover:bg-blue-50 active:bg-blue-100 rounded-xl font-extrabold text-base shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <BookOpen className="h-5 w-5 text-blue-700" />
                Open Study Hub
                <ChevronRight className="h-5 w-5" />
              </a>
              <a
                href="#/practice"
                className="w-full sm:w-auto px-6 py-3.5 sm:py-4 bg-blue-800/80 hover:bg-blue-700 text-white border border-blue-400/50 rounded-xl font-extrabold text-base shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Target className="h-5 w-5 text-sky-300" />
                ICSE Java MCQs
              </a>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {[
              { cls: 'Class 8', desc: 'OS, GUI, Java & Python' },
              { cls: 'Class 9', desc: 'OOP Java, Loops & Patterns' },
              { cls: 'Class 10', desc: 'Arrays, Strings & ICSE Mocks' },
              { cls: 'Class 11', desc: 'Numbers, Logic & Recursion' },
              { cls: 'Class 12', desc: 'K-Maps, DSA, Trees & ISC Mocks' },
            ].map((item, idx) => (
              <a
                key={item.cls}
                href="#/notes"
                className={`min-w-0 rounded-xl bg-blue-950/65 hover:bg-blue-800/80 border border-blue-600/60 p-3 sm:p-3.5 transition-colors group backdrop-blur-sm ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{item.cls}</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="text-xs text-blue-200 mt-1">{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Outstanding Results Section */}
      <section id="results" className="relative py-14 sm:py-20 bg-white overflow-hidden">
        <LightMathBackdrop id="results-math-bg" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
            <span className="inline-block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
              Proven Track Record
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center justify-center">
              <Trophy className="mr-2.5 sm:mr-3 h-7 w-7 sm:h-8 sm:w-8 text-blue-600" /> Outstanding Results
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-black mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Consistently achieving top scores and perfect centums in ICSE Computer Applications under the guidance of Subhasis Das.
            </p>
          </div>

          {/* Mobile-Only Batch Switcher Tabs */}
          <div className="md:hidden grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-gray-100 border border-gray-200 mb-5">
            {['2026', '2025'].map((year) => {
              const active = activeResultBatch === year;
              const batch = BATCH_RESULTS[year];
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setActiveResultBatch(year)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? 'bg-blue-700 text-white shadow-sm'
                      : 'text-gray-700 hover:bg-white/70'
                  }`}
                >
                  ICSE {year}
                  <span className={`block text-[10px] font-semibold mt-0.5 ${active ? 'text-blue-100' : 'text-gray-500'}`}>
                    Avg: {batch.avg}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile: Active Selected Batch Card */}
          <div className="md:hidden">
            {renderBatchCard(activeResultBatch)}
          </div>

          {/* Desktop: Both Batches Side-by-Side */}
          <div className="hidden md:grid md:grid-cols-2 gap-8">
            {renderBatchCard('2026')}
            {renderBatchCard('2025')}
          </div>
        </div>
      </section>

      {/* Enrollment Inquiry Section */}
      <section id="enroll" className="relative py-14 sm:py-20 bg-blue-50 overflow-hidden">
        <LightMathBackdrop id="enroll-math-bg" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-white border border-blue-200 px-3 py-1 rounded-full mb-3">
              <GraduationCap className="h-3.5 w-3.5" /> Admission Inquiry
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Start Your Journey
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-blue-700 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Fill out the inquiry form below, and we will reach out with batch schedules and enrollment guidance.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8 md:p-12 border border-blue-100">
            {formStatus === 'success' ? (
              <div className="text-center py-10 sm:py-12">
                <CheckCircle className="h-14 w-14 sm:h-16 sm:w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  Inquiry Submitted Successfully!
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6">
                  Thank you for your interest. We will contact you shortly.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="px-6 py-2.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full px-3.5 sm:px-4 py-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="w-full px-3.5 sm:px-4 py-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                      placeholder="e.g. +91 9876543210"
                    />
                  </div>

                  <div>
                    <label htmlFor="session" className="block text-sm font-semibold text-gray-700 mb-1">
                      Session *
                    </label>
                    <select
                      id="session"
                      name="session"
                      required
                      value={formData.session}
                      onChange={handleFormChange}
                      className="w-full px-3.5 sm:px-4 py-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select Session</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="board" className="block text-sm font-semibold text-gray-700 mb-1">
                      Board / University *
                    </label>
                    <select
                      id="board"
                      name="board"
                      required
                      value={formData.board}
                      onChange={handleFormChange}
                      className="w-full px-3.5 sm:px-4 py-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select Board</option>
                      <option value="ICSE">ICSE</option>
                      <option value="ISC">ISC</option>
                      <option value="CBSE">CBSE</option>
                      <option value="WBCHSE">WBCHSE</option>
                      <option value="College/Degree">College / Degree Program</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="grade" className="block text-sm font-semibold text-gray-700 mb-1">
                    Class / Grade / Program *
                  </label>
                  <input
                    type="text"
                    id="grade"
                    name="grade"
                    required
                    value={formData.grade}
                    onChange={handleFormChange}
                    className="w-full px-3.5 sm:px-4 py-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                    placeholder="e.g. Class 10, Class 12 ISC, BCA 1st Year, B.Tech CSE"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                    Brief Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleFormChange}
                    className="w-full px-3.5 sm:px-4 py-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all resize-none"
                    placeholder="Any specific questions or course interests?"
                  ></textarea>
                </div>

                {formStatus === 'error' && (
                  <div className="p-3.5 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
                    There was an error submitting your inquiry. Please check your connection or contact us directly via WhatsApp.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-3.5 sm:py-4 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white rounded-xl font-bold text-base sm:text-lg transition-all shadow-md flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === 'submitting' ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Submit Inquiry <Send className="ml-2 h-5 w-5" />
                    </span>
                  )}
                </button>
                <p className="text-xs text-center text-gray-500 mt-3">
                  By submitting this form, you agree to allow Pi &amp; Pixels to contact you regarding enrollment.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-14 sm:py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Contact &amp; Location
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-blue-700 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600">
              Ready to begin? Reach out directly, follow our updates, or visit our academy in Shyamnagar.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-2">
            {/* Contact Info Panel */}
            <div className="min-w-0 p-4 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-5 sm:mb-7">Get In Touch</h3>

                <ul className="space-y-4 sm:space-y-6">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <Phone className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Phone</h4>
                      <a href="tel:+917449858122" className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold">
                        +91 7449858122
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <MessageCircle className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">WhatsApp</h4>
                      <a
                        href="https://wa.me/917449858122"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold"
                      >
                        +91 7449858122
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <Mail className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Email</h4>
                      <a href="mailto:piandpixels@gmail.com" className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold break-all">
                        piandpixels@gmail.com
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <Globe className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Website</h4>
                      <a
                        href="https://piandpixels.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-900 text-base sm:text-lg font-semibold break-all"
                      >
                        https://piandpixels.in/
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 p-2.5 sm:p-3 rounded-xl">
                      <MapPin className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="ml-3.5 sm:ml-4 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Location</h4>
                      <p className="text-gray-700 text-sm sm:text-lg font-medium leading-snug">
                        Indradeep, Pincol, Shyamnagar, West Bengal
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social Media Handles */}
              <div className="mt-7 pt-5 border-t border-gray-100">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                  Follow Pi &amp; Pixels
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                  <a
                    href="https://www.instagram.com/piandpixelscs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-700 text-blue-800 hover:text-white border border-blue-200 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">@piandpixelscs</span>
                  </a>
                  <a
                    href="https://www.facebook.com/piandpixels"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-700 text-blue-800 hover:text-white border border-blue-200 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <FacebookIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">/piandpixels</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Map Panel */}
            <div className="min-w-0 h-[280px] sm:h-[380px] lg:h-full lg:min-h-[420px] bg-gray-100 rounded-xl overflow-hidden p-1.5 sm:p-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1004.7515706930296!2d88.37474207361875!3d22.820671493656896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f891d334990c4f%3A0x5b9f5ce5fa945c6f!2sPi%20and%20Pixels%20-%20Subhasis%20Das!5e1!3m2!1sen!2sin!4v1793807622514!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-lg shadow-inner"
                title="Pi and Pixels Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 pt-12 pb-24 sm:py-14 border-t border-gray-800 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-start pb-8 sm:pb-10 border-b border-gray-800">
            <div>
              <div className="flex items-center space-x-2.5 mb-3.5">
                <div className="bg-blue-700 p-2 rounded-lg">
                  <Code className="text-white h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white tracking-tight leading-none">
                    Pi <span className="text-blue-400">&amp;</span> Pixels
                  </span>
                  <span className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase mt-1">
                    Academy of Computer Science
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                Where Mathematics, Computing, Logic and Emerging Technologies converge. Explore. Understand. Create.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3.5">
                Quick Navigation
              </h4>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                <li><a href="#method" className="hover:text-white transition-colors">Methodology</a></li>
                <li><a href="#programs" className="hover:text-white transition-colors">Courses</a></li>
                <li><a href="#/notes" className="text-blue-300 hover:text-white font-semibold transition-colors">Study Material</a></li>
                <li><a href="#/practice" className="text-blue-300 hover:text-white font-semibold transition-colors">ICSE MCQs</a></li>
                <li><a href="#results" className="hover:text-white transition-colors">Results</a></li>
                <li>
                  <a
                    href="#enroll"
                    onClick={(e) => {
                      if (isSchoolPage) {
                        e.preventDefault();
                        setShowEnrollModal(true);
                      }
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Enroll
                  </a>
                </li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3.5">
                Connect With Us
              </h4>
              <div className="flex items-center gap-3 mb-3.5">
                <a
                  href="https://www.instagram.com/piandpixelscs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pi and Pixels Instagram"
                  className="p-2.5 rounded-lg bg-gray-800 hover:bg-blue-700 text-gray-300 hover:text-white border border-gray-700 transition-colors"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://www.facebook.com/piandpixels"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pi and Pixels Facebook"
                  className="p-2.5 rounded-lg bg-gray-800 hover:bg-blue-700 text-gray-300 hover:text-white border border-gray-700 transition-colors"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://wa.me/917449858122"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pi and Pixels WhatsApp"
                  className="p-2.5 rounded-lg bg-gray-800 hover:bg-blue-700 text-gray-300 hover:text-white border border-gray-700 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a
                  href="mailto:piandpixels@gmail.com"
                  aria-label="Email Pi and Pixels"
                  className="p-2.5 rounded-lg bg-gray-800 hover:bg-blue-700 text-gray-300 hover:text-white border border-gray-700 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
              <p className="text-xs text-gray-400">
                Indradeep, Pincol, Shyamnagar, West Bengal
              </p>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} Pi &amp; Pixels - Academy of Computer Science. Founded by Subhasis Das. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#/practice-results"
                className="text-gray-500 hover:text-blue-400 transition-colors"
              >
                Practice Data
              </a>
              <a
                href="#/admin"
                className="text-gray-500 hover:text-blue-400 transition-colors"
              >
                Admin Portal
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917449858122"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#25D366] text-white p-3.5 sm:p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:bg-[#128C7E] hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] transition-all duration-300 z-50 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          fill="currentColor"
          viewBox="0 0 16 16"
          className="w-6 h-6 sm:w-7 sm:h-7"
        >
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.056 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
        </svg>
      </a>
    </div>
  );
};

export default App;