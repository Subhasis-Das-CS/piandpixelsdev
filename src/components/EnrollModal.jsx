import React, { useState, useEffect } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import {
  X,
  Send,
  CheckCircle,
  GraduationCap,
  Code,
  BookOpen,
  MessageCircle,
} from 'lucide-react';

const EnrollModal = ({ isOpen, onClose, onGoToNotes }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    session: '',
    grade: '',
    board: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  // Lock background page scroll & close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    if (!db) {
      setTimeout(() => {
        setFormStatus('success');
        setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
      }, 1200);
      return;
    }

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        status: 'new',
        adminNote: '',
        source: 'school-ad-modal',
        submittedAt: new Date().toISOString(),
      });
      setFormStatus('success');
      setFormData({ name: '', phone: '', session: '', grade: '', board: '', message: '' });
    } catch (error) {
      console.error('Error submitting modal inquiry: ', error);
      setFormStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 bg-gray-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-blue-200 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 px-5 py-4 sm:px-6 sm:py-5 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment form"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-600 p-1.5 rounded-md">
              <Code className="h-4 w-4 text-white" />
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-300">
              Pi &amp; Pixels • Admissions Open
            </span>
          </div>

          <h2 id="enroll-modal-title" className="text-xl sm:text-2xl font-extrabold leading-tight pr-8">
            Admission &amp; Batch Inquiry
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 mt-1">
            ICSE &amp; ISC (VI–XII) • CBSE (IX–XII) • Degree CS, AI &amp; Data Science
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6">
          {formStatus === 'success' ? (
            <div className="text-center py-6 sm:py-8">
              <CheckCircle className="h-14 w-14 text-green-500 mx-auto mb-3.5" />
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                Inquiry Received!
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
                Thank you for reaching out to Pi &amp; Pixels. Subhasis Sir&apos;s team will contact you shortly with batch timings and enrollment details.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm"
                >
                  Explore Website
                </button>
                {onGoToNotes && (
                  <button
                    type="button"
                    onClick={onGoToNotes}
                    className="px-5 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-xl font-semibold text-sm transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="h-4 w-4" /> Free Study Material
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    inputMode="tel"
                    id="modal-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              {/* Session & Board */}
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-session" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
                    Session *
                  </label>
                  <select
                    id="modal-session"
                    name="session"
                    required
                    value={formData.session}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                  >
                    <option value="" disabled>Select</option>
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-board" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
                    Board *
                  </label>
                  <select
                    id="modal-board"
                    name="board"
                    required
                    value={formData.board}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all bg-white"
                  >
                    <option value="" disabled>Select</option>
                    <option value="ICSE">ICSE</option>
                    <option value="ISC">ISC</option>
                    <option value="CBSE">CBSE</option>
                    <option value="WBCHSE">WBCHSE</option>
                    <option value="College/Degree">College / Degree</option>
                  </select>
                </div>
              </div>

              {/* Class / Grade */}
              <div>
                <label htmlFor="modal-grade" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
                  Class / Grade / Program *
                </label>
                <input
                  type="text"
                  id="modal-grade"
                  name="grade"
                  required
                  value={formData.grade}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
                  placeholder="e.g. Class 8, Class 10 ICSE, Class 12 ISC"
                />
              </div>

              {/* Optional Message */}
              <div>
                <label htmlFor="modal-message" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
                  Brief Message (Optional)
                </label>
                <textarea
                  id="modal-message"
                  name="message"
                  rows="2"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all resize-none"
                  placeholder="School name, preferred mode (Offline/Online), or questions..."
                ></textarea>
              </div>

              {formStatus === 'error' && (
                <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs sm:text-sm border border-red-200">
                  Unable to submit right now. Please try again or message us directly on WhatsApp.
                </div>
              )}

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white rounded-xl font-bold text-base transition-all shadow-md flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formStatus === 'submitting' ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2.5 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <GraduationCap className="mr-2 h-5 w-5" />
                    Submit Inquiry
                    <Send className="ml-2 h-4 w-4" />
                  </span>
                )}
              </button>

              {/* Quick Secondary Footer Row */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 border-t border-gray-100">
                <a
                  href="https://wa.me/917449858122"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-900"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-semibold text-gray-500 hover:text-gray-800"
                >
                  Continue to Website →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrollModal;