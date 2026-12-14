import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import {
  Video,
  FileText,
  Megaphone,
  ExternalLink,
  PlayCircle,
  X,
  FolderOpen,
} from 'lucide-react';

// Convert YouTube / Google Drive URLs into clean inline embed URLs
const getEmbedUrl = (url = '') => {
  const clean = url.trim();
  if (!clean) return null;

  // YouTube standard or shortened URL
  const ytMatch = clean.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  }

  // Google Drive file link
  const driveMatch = clean.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }

  return clean;
};

const TYPE_META = {
  video: { label: 'Video Lesson', icon: Video, badge: 'bg-rose-50 text-rose-700 border-rose-200' },
  pdf: { label: 'PDF / Worksheet', icon: FileText, badge: 'bg-blue-50 text-blue-700 border-blue-200' },
  announcement: { label: 'Announcement', icon: Megaphone, badge: 'bg-amber-50 text-amber-800 border-amber-200' },
};

const PortalContentHub = ({ classId, classLabel }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [activeMedia, setActiveMedia] = useState(null);

  useEffect(() => {
    const loadContent = async () => {
      if (!db) return;
      setLoading(true);
      try {
        const snap = await getDocs(collection(db, 'portal_content'));
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((item) => item.classId === classId || item.classId === 'all')
          .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        setItems(list);
      } catch (err) {
        console.error('Error loading portal content:', err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, [classId]);

  const filtered =
    filterType === 'all' ? items : items.filter((i) => i.type === filterType);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            {classLabel} Content, Videos &amp; Resources
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Recorded lectures, downloadable worksheets, and class announcements curated by Subhasis Sir.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-gray-100 p-1 border border-gray-200 self-start">
          {[
            { id: 'all', label: 'All' },
            { id: 'video', label: 'Videos' },
            { id: 'pdf', label: 'PDFs' },
            { id: 'announcement', label: 'Notices' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === tab.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm font-bold text-blue-900">
          Loading class resources...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2 shadow-sm">
          <FolderOpen className="h-12 w-12 text-blue-500 mx-auto" />
          <h3 className="text-lg font-extrabold text-gray-900">No Content Uploaded Here Yet</h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            New video lessons, practice PDFs, and announcements for {classLabel} will show up automatically as soon as Subhasis Sir publishes them.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const meta = TYPE_META[item.type] || TYPE_META.announcement;
            const Icon = meta.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${meta.badge}`}
                    >
                      <Icon className="h-3 w-3" /> {meta.label}
                    </span>
                    {item.topicTag && (
                      <span className="text-[11px] font-semibold text-gray-500 truncate">
                        {item.topicTag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-gray-900 leading-snug">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString('en-IN') : ''}
                  </span>
                  {item.url && item.type === 'video' && (
                    <button
                      type="button"
                      onClick={() => setActiveMedia(item)}
                      className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <PlayCircle className="h-3.5 w-3.5" /> Watch Video
                    </button>
                  )}
                  {item.url && item.type !== 'video' && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      Open Resource <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inline Video Player Modal */}
      {activeMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveMedia(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-4xl bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-extrabold truncate">{activeMedia.title}</p>
                {activeMedia.topicTag && (
                  <p className="text-[11px] text-sky-300">{activeMedia.topicTag}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveMedia(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={getEmbedUrl(activeMedia.url)}
                title={activeMedia.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalContentHub;