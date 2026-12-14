import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import {
  Flag,
  Bug,
  Lightbulb,
  HelpCircle,
  Send,
  CheckCircle2,
  Clock,
  MessageCircle,
  X,
  AlertCircle,
} from 'lucide-react';

const TICKET_CATEGORIES = [
  { id: 'question_error', label: 'Question / Answer Error', icon: Flag, color: 'text-rose-600 bg-rose-50 border-rose-200' },
  { id: 'bug_issue', label: 'System Bug / Technical Issue', icon: Bug, color: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'topic_request', label: 'Request Topic / Video / MCQs', icon: Lightbulb, color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'doubt_feedback', label: 'Doubt / General Feedback', icon: HelpCircle, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
];

const STATUS_BADGE = {
  open: 'bg-amber-50 text-amber-800 border-amber-200',
  in_review: 'bg-blue-50 text-blue-800 border-blue-200',
  resolved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

const PortalSupportDesk = ({
  user,
  profile,
  classLabel,
  prefillQuestion,
  onClearPrefill,
}) => {
  const [category, setCategory] = useState(prefillQuestion ? 'question_error' : 'topic_request');
  const [subject, setSubject] = useState(
    prefillQuestion ? `Issue in Question ${prefillQuestion.questionId} (${prefillQuestion.topicTitle})` : ''
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [tickets, setTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);

  useEffect(() => {
    if (prefillQuestion) {
      setCategory('question_error');
      setSubject(`Issue in Question ${prefillQuestion.questionId} (${prefillQuestion.topicTitle})`);
    }
  }, [prefillQuestion]);

  const loadMyTickets = async () => {
    if (!db || !user?.uid) return;
    setLoadingTickets(true);
    try {
      const q = query(collection(db, 'support_tickets'), where('uid', '==', user.uid));
      const snap = await getDocs(q);
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      setTickets(list);
    } catch (err) {
      console.error('Error loading support tickets:', err);
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    loadMyTickets();
  }, [user?.uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', text: '' });

    if (subject.trim().length < 3 || message.trim().length < 8) {
      setFeedback({
        type: 'error',
        text: 'Please provide a brief subject and describe the issue or request clearly.',
      });
      return;
    }

    setSubmitting(true);
    const nowIso = new Date().toISOString();
    const ticketData = {
      uid: user.uid,
      studentName: profile.name,
      studentEmail: user.email || '',
      classId: profile.classId,
      classLabel,
      board: profile.board,
      category,
      subject: subject.trim(),
      message: message.trim(),
      questionId: prefillQuestion?.questionId || '',
      topicTitle: prefillQuestion?.topicTitle || '',
      status: 'open',
      adminReply: '',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    try {
      const ref = await addDoc(collection(db, 'support_tickets'), ticketData);
      setTickets((prev) => [{ id: ref.id, ...ticketData }, ...prev]);
      setSubject('');
      setMessage('');
      if (onClearPrefill) onClearPrefill();
      setFeedback({
        type: 'success',
        text: 'Your ticket has been sent directly to Subhasis Sir. You can track the reply below.',
      });
    } catch (err) {
      console.error('Ticket submit failed:', err);
      setFeedback({
        type: 'error',
        text: 'Could not submit your request. Please check your connection and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: New Complaint / Request Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-5"
      >
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            Help, Complaints &amp; Requests Desk
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Report a wrong MCQ answer, flag a system bug, or request new topics &amp; video lessons.
          </p>
        </div>

        {/* Pre-filled Question Banner (when clicked from Practice Arena) */}
        {prefillQuestion && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-rose-800 flex items-center gap-1.5">
                <Flag className="h-3.5 w-3.5" /> Reporting Question {prefillQuestion.questionId}
              </p>
              <p className="text-xs text-rose-900/90 mt-1 line-clamp-2">
                {prefillQuestion.questionText}
              </p>
            </div>
            <button
              type="button"
              onClick={onClearPrefill}
              className="p-1 rounded-lg hover:bg-rose-100 text-rose-600 shrink-0"
              title="Detach question"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Category Selector */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
            Select Category
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TICKET_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`p-3 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-200'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <span className={`p-2 rounded-lg border ${cat.color}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-gray-900">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Please add Class 8 Flowcharts MCQs / Typo in Q14"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Details *
          </label>
          <textarea
            rows="4"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe the issue, expected answer, or what topic/video you want added..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-blue-600 resize-none"
          />
        </div>

        {feedback.text && (
          <div
            className={`p-3 rounded-xl text-xs font-bold border flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Submitting...' : 'Submit Ticket'}
        </button>
      </form>

      {/* Right: Student's Past Tickets & Admin Replies */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              My Tickets ({tickets.length})
            </h3>
            <p className="text-xs text-gray-500">Live status &amp; replies from Subhasis Sir</p>
          </div>
          <Clock className="h-4 w-4 text-gray-400" />
        </div>

        {loadingTickets ? (
          <p className="text-xs text-gray-500 py-6 text-center">Loading your tickets...</p>
        ) : tickets.length === 0 ? (
          <div className="py-10 text-center text-gray-500 space-y-1">
            <p className="text-sm font-semibold">No tickets submitted yet.</p>
            <p className="text-xs">Any bugs, question errors, or requests you send will appear here.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            {tickets.map((t) => {
              const catLabel =
                TICKET_CATEGORIES.find((c) => c.id === t.category)?.label || t.category;
              return (
                <div
                  key={t.id}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      {catLabel}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                        STATUS_BADGE[t.status] || STATUS_BADGE.open
                      }`}
                    >
                      {(t.status || 'open').replace('_', ' ')}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-gray-900">{t.subject}</p>
                  <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">
                    {t.message}
                  </p>

                  {t.adminReply && (
                    <div className="mt-2 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-950">
                      <p className="font-extrabold text-blue-800 flex items-center gap-1 mb-0.5">
                        <MessageCircle className="h-3.5 w-3.5" /> Subhasis Sir replied:
                      </p>
                      <p className="leading-relaxed">{t.adminReply}</p>
                    </div>
                  )}

                  <p className="text-[10px] text-gray-400">
                    {t.createdAt ? new Date(t.createdAt).toLocaleString('en-IN') : ''}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortalSupportDesk;