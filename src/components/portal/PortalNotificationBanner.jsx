import React from 'react';
import { AlertTriangle, Pin, ArrowRight, X } from 'lucide-react';

const PortalNotificationBanner = ({
  notice,
  onActionNavigate,
  onMarkRead,
  onDismiss,
}) => {
  if (!notice) return null;

  const isUrgent = notice.priority === 'urgent';

  return (
    <div
      className={`border-b px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs print:hidden ${
        isUrgent
          ? 'bg-rose-50 border-rose-200 text-rose-950'
          : 'bg-blue-50 border-blue-200 text-blue-950'
      }`}
    >
      <div className="flex items-start sm:items-center gap-2 min-w-0 flex-1">
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase shrink-0 ${
            isUrgent ? 'bg-rose-600 text-white' : 'bg-blue-700 text-white'
          }`}
        >
          {isUrgent ? (
            <>
              <AlertTriangle className="h-3 w-3" /> Urgent
            </>
          ) : (
            <>
              <Pin className="h-3 w-3" /> Notice
            </>
          )}
        </span>
        <p className="min-w-0 leading-snug">
          <strong className="font-extrabold">{notice.title}:</strong>{' '}
          <span className="opacity-90">{notice.message}</span>
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {notice.actionTab && (
          <button
            type="button"
            onClick={() => {
              onMarkRead(notice.id);
              onActionNavigate(notice.actionTab);
            }}
            className={`px-3 py-1 rounded-lg font-extrabold inline-flex items-center gap-1 text-[11px] text-white ${
              isUrgent
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-blue-700 hover:bg-blue-800'
            }`}
          >
            {notice.actionLabel || 'View'} <ArrowRight className="h-3 w-3" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onDismiss(notice.id)}
          className="p-1 rounded-lg hover:bg-black/5 opacity-70 hover:opacity-100"
          title="Dismiss banner (stays in notification bell)"
          aria-label="Dismiss notification banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default PortalNotificationBanner;