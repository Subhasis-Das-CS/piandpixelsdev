import React, { useEffect } from 'react';
import { BookOpen, ClipboardList, X, ChevronRight, Code } from 'lucide-react';

const WelcomeModal = ({ isOpen, onClose, onGoToNotes, onGoToEnroll }) => {
  // Close on Escape key & prevent background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden"
      >
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-6 py-6 text-white relative">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/15 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center space-x-2.5 mb-3">
            <div className="bg-white/15 p-2 rounded-lg">
              <Code className="h-5 w-5 text-white" />
            </div>
            <span className="text-sm font-bold tracking-wider uppercase text-blue-200">
              Pi & Pixels • Study Hub
            </span>
          </div>

          <h2 id="welcome-modal-title" className="text-2xl font-extrabold tracking-tight">
            Welcome! Where would you like to go?
          </h2>
          <p className="text-sm text-blue-100 mt-1">
            Jump straight to free syllabus notes or submit an admission inquiry.
          </p>
        </div>

        {/* Action Cards */}
        <div className="p-6 space-y-3.5">
          {/* Option 1: Study Materials */}
          <button
            onClick={onGoToNotes}
            className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-blue-100 bg-blue-50/60 hover:bg-blue-50 hover:border-blue-500 text-left transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-700 text-white p-3 rounded-xl shrink-0 shadow-sm">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-base font-bold text-blue-950 group-hover:text-blue-700 transition-colors">
                  Visit Study Materials
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  ICSE & ISC chapter-wise notes, Java code & mock papers
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Option 2: Enrollment Form */}
          <button
            onClick={onGoToEnroll}
            className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 hover:border-blue-500 text-left transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-gray-900 text-white p-3 rounded-xl shrink-0 shadow-sm">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div>
                <p className="text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                  Open Enrollment Form
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Admissions open for ICSE, ISC, CBSE & Degree batches
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Subtle Skip / Close Link */}
          <div className="pt-2 text-center">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors"
            >
              Continue to Main Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;