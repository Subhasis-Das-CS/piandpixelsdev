import React, { useState, useEffect } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';
import WelcomeModal from './components/WelcomeModal';
import NotesPage from './pages/NotesPage';
import AdminPage from './pages/AdminPage';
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
  CheckCircle
} from 'lucide-react';

const getPageFromHash = () => {
  if (window.location.hash.startsWith('#/notes')) return 'notes';
  if (window.location.hash.startsWith('#/admin')) return 'admin';
  return 'home';
};

const App = () => {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      if (
        window.location.hash.startsWith('#/notes') ||
        window.location.hash.startsWith('#/admin')
      ) {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Welcome modal shows once per browser session on the homepage
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
    return (
      getPageFromHash() === 'home' &&
      !sessionStorage.getItem('pi_pixels_welcome_dismissed')
    );
  });

  const dismissWelcomeModal = () => {
    sessionStorage.setItem('pi_pixels_welcome_dismissed', 'true');
    setShowWelcomeModal(false);
  };

  const handleModalGoToNotes = () => {
    dismissWelcomeModal();
    window.location.hash = '#/notes';
  };

  const handleModalGoToEnroll = () => {
    dismissWelcomeModal();
    setTimeout(() => {
      document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };
  // Enrollment Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    session: '',
    grade: '',
    board: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'submitting', 'success', 'error'

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    // If Firebase isn't configured yet, simulate a successful submission for UI testing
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
        submittedAt: new Date().toISOString()
      });
      setFormStatus('success');
      setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
    } catch (error) {
      console.error("Error submitting inquiry: ", error);
      setFormStatus('error');
    }
  };

  const handleBackHome = () => {
    window.location.hash = '';
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  if (currentPage === 'notes') {
    return <NotesPage onBackHome={handleBackHome} />;
  }

  if (currentPage === 'admin') {
    return <AdminPage onBackHome={handleBackHome} />;
  }

  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      <WelcomeModal
        isOpen={showWelcomeModal}
        onClose={dismissWelcomeModal}
        onGoToNotes={handleModalGoToNotes}
        onGoToEnroll={handleModalGoToEnroll}
      />
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo area */}
            <div className="flex items-center space-x-2">
              <div className="bg-blue-700 p-2 rounded-lg">
                <Code className="text-white h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-900 tracking-tight leading-none">
                  Pi <span className="text-black">&</span> Pixels
                </span>
                <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase mt-1">
                  Academy of Computer Science
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#programs" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">Courses</a>
              <a
                href="#/notes"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold hover:bg-blue-100 hover:border-blue-300 shadow-sm transition-all"
              >
                <BookOpen className="h-4 w-4 text-blue-600" />
                <span>Study Material</span>
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              </a>
              <a href="#results" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">Results</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">contact</a>
              <a href="#enroll" className="px-5 py-2.5 bg-blue-700 text-white rounded-md font-semibold hover:bg-blue-800 transition-colors shadow-md">
                Enroll
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-gray-700 hover:text-blue-700 focus:outline-none">
                {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#programs" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-md">Courses</a>
              <a
                href="#/notes"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 text-base font-semibold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-700" />
                  Study Material
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-700 text-white">
                  Free
                </span>
              </a>
              <a href="#results" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-md">Results</a>
              <a href="#enroll" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 rounded-md">Enroll</a>
              <a href="#contact" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-blue-700 hover:bg-blue-50 rounded-md">Contact Us</a>
            </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-20 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gray-900 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 font-semibold text-sm uppercase tracking-wide mb-8 animate-pulse shadow-[0_0_15px_rgba(29,78,216,0.5)]">
            <span className="w-2 h-2 rounded-full bg-blue-400 mr-2"></span>
            Admissions Open
          </div>

         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Beyond Computer Science.
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
              Into the Science of Tomorrow.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg sm:text-xl font-medium text-blue-100 mb-4">
            Where Mathematics, Computing, Logic and Emerging Technologies converge.
          </p>

          <p className="text-lg sm:text-xl font-bold tracking-wide text-white mb-2">
            Explore. Understand. Create.
          </p>

          <p className="text-sm sm:text-base italic text-blue-300 mb-10">
            By Subhasis Sir.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#enroll" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center">
              Enroll Now <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
            <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600">
              Comprehensive curricula designed to build a strong foundation and advance your technical expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Board Curriculum Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-blue-900 px-8 py-6 flex items-center">
                <BookOpen className="h-8 w-8 text-blue-300 mr-4" />
                <h3 className="text-2xl font-bold text-white">Board Curriculum</h3>
              </div>
              <div className="p-8">
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-blue-700"></div>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-xl font-bold text-gray-900">ICSE & ISC Curriculum</h4>
                      <p className="text-gray-600 font-medium">Class VI to XII</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-blue-700"></div>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-xl font-bold text-gray-900">CBSE Curriculum</h4>
                      <p className="text-gray-600 font-medium">Class IX to XII</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Specialized Programs Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-blue-700 px-8 py-6 flex items-center">
                <Award className="h-8 w-8 text-blue-200 mr-4" />
                <h3 className="text-2xl font-bold text-white">Degree & Specialized</h3>
              </div>
              <div className="p-8">
                <ul className="space-y-5">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                        <ChevronRight className="h-4 w-4 text-blue-700" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-gray-900">B.Tech, BCA, MCA, BSc CS</h4>
                      <p className="text-gray-600">Core academic degrees & mentorship.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                        <ChevronRight className="h-4 w-4 text-blue-700" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-gray-900">Artificial Intelligence</h4>
                      <p className="text-gray-600">Machine Learning, Neural Networks, & Modern AI.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                        <ChevronRight className="h-4 w-4 text-blue-700" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-gray-900">Data Science</h4>
                      <p className="text-gray-600">Data Analysis, Visualization, and Big Data concepts.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outstanding Results Section */}
      <section id="results" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center">
              <Trophy className="mr-3 h-8 w-8 text-blue-600" /> Outstanding Results
            </h2>
            <div className="w-24 h-1 bg-black mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600">
              Consistently achieving top scores in ICSE Computer Applications under the expert guidance of Subhasis Das.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* 2026 Batch Card */}
            <div className="border-2 border-blue-100 rounded-2xl p-8 bg-blue-50/50 hover:bg-blue-50 transition-colors shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-blue-900">ICSE 2026 Batch</h3>
                <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                  <Star className="w-4 h-4 mr-1" /> Avg: 91.08
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
                <div className="grid grid-cols-4 bg-blue-900 text-white font-semibold py-3 px-4 text-sm">
                  <div className="col-span-3">Top Scorer Name</div>
                  <div className="col-span-1 text-center">Marks</div>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    { name: "Ashmita Goswami", marks: 100 },
                    { name: "Aadi Karmakar", marks: 100 },
                    { name: "Subhradipto Acharjee", marks: 100 },
                    { name: "Bidisha Das", marks: 99 },
                    { name: "Urjita Paul", marks: 99 }
                  ].map((student, i) => (
                    <div key={i} className="grid grid-cols-4 py-3 px-4 hover:bg-blue-50 transition-colors text-sm">
                      <div className="col-span-3 font-medium text-gray-800">{student.name}</div>
                      <div className="col-span-1 text-center font-bold text-blue-700">{student.marks}</div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4 text-center italic">* Displaying top 5 performers</p>
            </div>

            {/* 2025 Batch Card */}
            <div className="border-2 border-gray-200 rounded-2xl p-8 bg-gray-50 hover:bg-gray-100 transition-colors shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">ICSE 2025 Batch</h3>
                <div className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                  <Star className="w-4 h-4 mr-1" /> Avg: 92.26
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="grid grid-cols-4 bg-gray-900 text-white font-semibold py-3 px-4 text-sm">
                  <div className="col-span-3">Top Scorer Name</div>
                  <div className="col-span-1 text-center">Marks</div>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    { name: "Trishan Bhattacharya", marks: 100 },
                    { name: "Sreeyut Jana", marks: 100 },
                    { name: "Arinjoy Chanda", marks: 99 },
                    { name: "Abhigyan Bhattacharya", marks: 99 },
                    { name: "Saptaparna Sarkar", marks: 99 }
                  ].map((student, i) => (
                    <div key={i} className="grid grid-cols-4 py-3 px-4 hover:bg-gray-50 transition-colors text-sm">
                      <div className="col-span-3 font-medium text-gray-800">{student.name}</div>
                      <div className="col-span-1 text-center font-bold text-gray-900">{student.marks}</div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4 text-center italic">* Displaying top 5 performers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Inquiry Section */}
      <section id="enroll" className="py-20 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Start Your Journey</h2>
            <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600">
              Fill out the inquiry form below, and we will get back to you with enrollment details.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100">
            {formStatus === 'success' ? (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Inquiry Submitted Successfully!</h3>
                <p className="text-gray-600 mb-6">Thank you for your interest. We will contact you shortly.</p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                      placeholder="Enter full name"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                      placeholder="e.g. +91 9876543210"
                    />
                  </div>

                  {/* Session */}
                  <div>
                    <label htmlFor="session" className="block text-sm font-medium text-gray-700 mb-1">Session *</label>
                    <select
                      id="session"
                      name="session"
                      required
                      value={formData.session}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select Session</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                    </select>
                  </div>

                  {/* Board */}
                  <div>
                    <label htmlFor="board" className="block text-sm font-medium text-gray-700 mb-1">Board / University *</label>
                    <select
                      id="board"
                      name="board"
                      required
                      value={formData.board}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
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

                {/* Class/Grade */}
                <div>
                  <label htmlFor="grade" className="block text-sm font-medium text-gray-700 mb-1">Class / Grade / Program *</label>
                  <input
                    type="text"
                    id="grade"
                    name="grade"
                    required
                    value={formData.grade}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                    placeholder="e.g. Class 10, BCA 1st Year, B.Tech CSE"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Brief Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all resize-none"
                    placeholder="Any specific questions or course interests?"
                  ></textarea>
                </div>

                {formStatus === 'error' && (
                  <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
                    There was an error submitting your inquiry. Please check your connection or contact us directly via WhatsApp.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-bold text-lg transition-all shadow-md flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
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
                <p className="text-xs text-center text-gray-500 mt-4">
                  By submitting this form, you agree to allow Pi & Pixels to contact you regarding enrollment.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact & Location</h2>
            <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600">
              Ready to start your journey? Reach out to us or visit our academy.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-2">

            {/* Contact Info Panel */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-8">Get In Touch</h3>

              <ul className="space-y-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-blue-700" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Phone</h4>
                    <a href="tel:+917449858122" className="text-blue-600 hover:text-blue-800 text-lg font-medium">+91 7449858122</a>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                    <MessageCircle className="h-6 w-6 text-blue-700" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">WhatsApp</h4>
                    <a href="https://wa.me/917449858122" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-lg font-medium">+91 7449858122</a>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-blue-700" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Email</h4>
                    <a href="mailto:piandpixels@gmail.com" className="text-blue-600 hover:text-blue-800 text-lg font-medium">piandpixels@gmail.com</a>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                    <Globe className="h-6 w-6 text-blue-700" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Website</h4>
                    <a href="https://piandpixels.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-lg font-medium">https://piandpixels.in/</a>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-blue-700" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Location</h4>
                    <p className="text-gray-600 text-lg">Indradeep, Pincol, Shyamnagar, West Bengal</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map Panel */}
            <div className="h-full min-h-[400px] bg-gray-100 rounded-xl overflow-hidden p-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1004.7515706930296!2d88.37474207361875!3d22.820671493656896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f891d334990c4f%3A0x5b9f5ce5fa945c6f!2sPi%20and%20Pixels%20-%20Subhasis%20Das!5e1!3m2!1sen!2sin!4v1793807622514!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg shadow-inner"
                title="Pi and Pixels Location Map"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 border-t border-gray-800 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center mb-6">
            <div className="bg-blue-700 p-2 rounded-lg mb-4 inline-block">
              <Code className="text-white h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight leading-none mb-2">
              Pi <span className="text-blue-500">&</span> Pixels
            </span>
            <span className="text-sm font-semibold text-gray-400 tracking-widest uppercase">
              Academy of Computer Science
            </span>
          </div>

          <div className="w-16 h-0.5 bg-gray-800 mx-auto mb-6"></div>

          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Pi & Pixels - Academy of Computer Science.
            <br className="sm:hidden" /> Founded by Subhasis Das. All rights reserved.
          </p>

          <div className="mt-4">
            <a
              href="#/admin"
              className="text-xs text-gray-600 hover:text-blue-400 transition-colors"
            >
              Admin Portal
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917449858122"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:bg-[#128C7E] hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] transition-all duration-300 z-50 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          fill="currentColor"
          viewBox="0 0 16 16"
          className="w-7 h-7"
        >
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.056 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
        </svg>
      </a>

    </div>
  );
};

export default App;