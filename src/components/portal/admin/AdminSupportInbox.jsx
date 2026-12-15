import React, { useState } from 'react';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../../../firebase';
import { Send, CheckCircle2 } from 'lucide-react';

const AdminSupportInbox = ({ tickets, onTicketsChange }) => {
  const [replyDrafts, setReplyDrafts] = useState({});
  const [ticketFilter, setTicketFilter] = useState('all');

  const handleUpdateTicket = async (ticket, nextStatus) => {
    const replyText =
      replyDrafts[ticket.id] !== undefined ? replyDrafts[ticket.id] : ticket.adminReply || '';
    const updatedAt = new Date().toISOString();
    await updateDoc(doc(db, 'support_tickets', ticket.id), {
      status: nextStatus,
      adminReply: replyText,
      updatedAt,
    });
    onTicketsChange((prev) =>
      prev.map((t) =>
        t.id === ticket.id
          ? { ...t, status: nextStatus, adminReply: replyText, updatedAt }
          : t
      )
    );
  };

  const filtered = tickets.filter((t) => ticketFilter === 'all' || t.status === ticketFilter);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-gray-900">
          Student Complaints, Question Flags &amp; Requests ({tickets.length})
        </h3>
        <select
          value={ticketFilter}
          onChange={(e) => setTicketFilter(e.target.value)}
          className="px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-bold bg-white"
        >
          <option value="all">All Tickets</option>
          <option value="open">Open Only</option>
          <option value="in_review">In Review</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="p-4 rounded-2xl border border-gray-200 bg-gray-50 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold uppercase text-blue-700">
                  {t.category?.replace('_', ' ')} • {t.studentName} ({t.classLabel})
                </span>
                <p className="text-sm font-extrabold text-gray-900">{t.subject}</p>
              </div>
              <span
                className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                  t.status === 'resolved'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {(t.status || 'open').replace('_', ' ')}
              </span>
            </div>

            <p className="text-xs text-gray-700 whitespace-pre-wrap">{t.message}</p>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="text"
                value={
                  replyDrafts[t.id] !== undefined ? replyDrafts[t.id] : t.adminReply || ''
                }
                onChange={(e) =>
                  setReplyDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))
                }
                placeholder="Write a reply to the student..."
                className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
              />
              <button
                type="button"
                onClick={() => handleUpdateTicket(t, 'in_review')}
                className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center justify-center gap-1"
              >
                <Send className="h-3.5 w-3.5" /> Reply / Review
              </button>
              <button
                type="button"
                onClick={() => handleUpdateTicket(t, 'resolved')}
                className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Mark Resolved
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-gray-500 text-center py-8">No support tickets found.</p>
        )}
      </div>
    </div>
  );
};

export default AdminSupportInbox;