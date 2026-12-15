import React, { useState, useEffect, useMemo } from 'react';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  setDoc,
  increment,
} from 'firebase/firestore';
import { db } from '../../firebase';
import { getAvatarById } from '../../data/portalConfig';
import {
  CONTENT_SECTIONS,
  getSectionMeta,
  resolveContentSection,
  getMediaEmbedInfo,
  formatContentDate,
} from './admin/contentHelpers';
import {
  Video,
  FileText,
  Megaphone,
  ExternalLink,
  PlayCircle,
  X,
  FolderOpen,
  Pin,
  Search,
  MessageSquare,
  Send,
  Trash2,
  ShieldCheck,
  BookOpen,
  Code2,
  Sparkles,
} from 'lucide-react';

const SECTION_ICONS = {
  lectures: Video,
  revision: Sparkles,
  worksheets: FileText,
  practicals: Code2,
  announcements: Megaphone,
};

const PortalContentHub = ({
  classId,
  classLabel,
  user = null,
  profile = null,
  isAdmin = false,
  isPreviewMode = false,
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sectionFilter, setSectionFilter] = useState('all');
  const [chapterFilter, setChapterFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Active Lesson / Video Player + Comments Modal
  const [activePost, setActivePost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [postingComment, setPostingComment] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      if (!db) return;
      setLoading(true);
      try {
        const snap = await getDocs(collection(db, 'portal_content'));
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((item) => item.published !== false)
          .filter((item) => item.classId === classId || item.classId === 'all')
          .sort((a, b) => {
            if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
            return (b.createdAt || '').localeCompare(a.createdAt || '');
          });
        setItems(list);
      } catch (err) {
        console.error('Error loading portal content:', err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, [classId]);

  // Distinct chapter tags for quick filtering
  const availableChapters = useMemo(() => {
    const set = new Set();
    items.forEach((i) => {
      if (i.topicTag && i.topicTag.trim()) set.add(i.topicTag.trim());
    });
    return Array.from(set).sort();
  }, [items]);

  // Filtered items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (sectionFilter !== 'all' && resolveContentSection(item) !== sectionFilter) {
        return false;
      }
      if (chapterFilter !== 'all' && (item.topicTag || '').trim() !== chapterFilter) {
        return false;
      }
      if (
        q &&
        !(item.title || '').toLowerCase().includes(q) &&
        !(item.description || '').toLowerCase().includes(q) &&
        !(item.topicTag || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, sectionFilter, chapterFilter, searchQuery]);

  const pinnedItems = useMemo(
    () =>
      sectionFilter === 'all' && chapterFilter === 'all' && !searchQuery.trim()
        ? filteredItems.filter((i) => i.pinned)
        : [],
    [filteredItems, sectionFilter, chapterFilter, searchQuery]
  );

  // Organize into section shelves when viewing All
  const groupedShelves = useMemo(() => {
    const regularItems =
      pinnedItems.length > 0 ? filteredItems.filter((i) => !i.pinned) : filteredItems;

    return CONTENT_SECTIONS.map((sec) => ({
      ...sec,
      items: regularItems.filter((item) => resolveContentSection(item) === sec.id),
    })).filter((shelf) => shelf.items.length > 0);
  }, [filteredItems, pinnedItems]);

  // Log video view to video_views/{uid}_{contentId} (feeds Admin Video Watch Analytics)
  const recordVideoWatch = async (item) => {
    if (!db || !user?.uid || isPreviewMode) return;
    const media = getMediaEmbedInfo(item.youtubeUrl || item.url);
    if (media.kind !== 'youtube' && media.kind !== 'drive' && item.type !== 'video') return;
    try {
      const viewDocId = `${user.uid}_${item.id}`;
      await setDoc(
        doc(db, 'video_views', viewDocId),
        {
          uid: user.uid,
          studentName: profile?.name || user.displayName || 'Student',
          contentId: item.id,
          contentTitle: item.title || '',
          classId: profile?.classId || classId,
          watchCount: increment(1),
          lastWatchedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch {
      // Silently ignore if video_views rule hasn't been added yet
    }
  };

  const loadComments = async (contentId) => {
    if (!db || !contentId) return;
    setLoadingComments(true);
    try {
      const snap = await getDocs(collection(db, 'portal_content', contentId, 'comments'));
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
          return (a.createdAt || '').localeCompare(b.createdAt || '');
        });
      setComments(list);
    } catch {
      setComments([]);
    } finally {
      setLoadingComments(false);
    }
  };

  const handleOpenPost = (item) => {
    setActivePost(item);
    setComments([]);
    setCommentText('');
    recordVideoWatch(item);
    if (item.allowComments !== false) {
      loadComments(item.id);
    }
  };

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || !activePost || !user?.uid) return;
    setPostingComment(true);
    const payload = {
      uid: user.uid,
      authorName: isAdmin && !isPreviewMode ? 'Subhasis Sir' : profile?.name || 'Student',
      avatarId: profile?.avatarId || 'coder-blue',
      isAdmin: Boolean(isAdmin && !isPreviewMode),
      text: commentText.trim(),
      pinned: false,
      createdAt: new Date().toISOString(),
    };
    try {
      const ref = await addDoc(
        collection(db, 'portal_content', activePost.id, 'comments'),
        payload
      );
      setComments((prev) => [...prev, { id: ref.id, ...payload }]);
      setCommentText('');
    } catch (err) {
      console.error('Post comment error:', err);
      alert('Could not post comment right now.');
    } finally {
      setPostingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!activePost || !window.confirm('Delete your comment?')) return;
    await deleteDoc(doc(db, 'portal_content', activePost.id, 'comments', commentId));
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const renderCard = (item) => {
    const secId = resolveContentSection(item);
    const secMeta = getSectionMeta(secId);
    const Icon = SECTION_ICONS[secId] || Video;
    const videoUrl = item.youtubeUrl || (item.type === 'video' ? item.url : '');
    const media = getMediaEmbedInfo(videoUrl);
    const attachmentUrl = item.resourceUrl || (item.type !== 'video' ? item.url : '');
    const hasVideo = media.kind === 'youtube' || media.kind === 'drive';

    return (
      <div
        key={item.id}
        className={`bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-all ${
          item.pinned ? 'border-amber-300 ring-1 ring-amber-200/70' : 'border-gray-200'
        }`}
      >
        <div>
          {/* YouTube Direct Thumbnail Banner */}
          {media.thumbnail && (
            <button
              type="button"
              onClick={() => handleOpenPost(item)}
              className="relative w-full aspect-video bg-slate-900 overflow-hidden group block text-left"
            >
              <img
                src={media.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center">
                <span className="h-12 w-12 rounded-full bg-blue-600/95 group-hover:bg-blue-700 text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <PlayCircle className="h-7 w-7" />
                </span>
              </div>
              {item.pinned && (
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold inline-flex items-center gap-1 shadow-xs">
                  <Pin className="h-2.5 w-2.5" /> Pinned
                </span>
              )}
            </button>
          )}

          <div className="p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${secMeta.badge}`}
              >
                <Icon className="h-3 w-3" /> {secMeta.shortLabel}
              </span>
              {item.topicTag && (
                <span className="text-[11px] font-semibold text-gray-500 truncate max-w-[160px]">
                  {item.topicTag}
                </span>
              )}
            </div>

            <h3 className="text-base font-extrabold text-gray-900 leading-snug">
              {item.title}
            </h3>

            {item.description && (
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-3 whitespace-pre-wrap">
                {item.description}
              </p>
            )}
          </div>
        </div>

        <div className="px-4 sm:px-5 py-3 border-t border-gray-100 bg-gray-50/50 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-gray-400 font-medium">
            {formatContentDate(item.createdAt)}
          </span>

          <div className="flex items-center gap-2">
            {attachmentUrl && (
              <a
                href={attachmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-1"
              >
                PDF <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <button
              type="button"
              onClick={() => handleOpenPost(item)}
              className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              {hasVideo ? (
                <>
                  <PlayCircle className="h-3.5 w-3.5" /> Play &amp; Notes
                </>
              ) : (
                <>
                  <BookOpen className="h-3.5 w-3.5" /> Open Post
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const activeMedia = activePost
    ? getMediaEmbedInfo(
        activePost.youtubeUrl || (activePost.type === 'video' ? activePost.url : '')
      )
    : null;
  const activeAttachment = activePost
    ? activePost.resourceUrl || (activePost.type !== 'video' ? activePost.url : '')
    : '';

  return (
    <div className="space-y-6">
      {/* Header + Search + Section Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              {classLabel} Learning Hub &amp; Videos
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Organized lectures, revision videos, code demos, worksheets, and live Q&amp;A curated by Subhasis Sir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lessons..."
                className="pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {availableChapters.length > 0 && (
              <select
                value={chapterFilter}
                onChange={(e) => setChapterFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
              >
                <option value="all">All Chapters</option>
                {availableChapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Section Shelf Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSectionFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              sectionFilter === 'all'
                ? 'bg-blue-700 text-white border-blue-700 shadow-xs'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            }`}
          >
            All ({items.length})
          </button>
          {CONTENT_SECTIONS.map((sec) => {
            const count = items.filter((i) => resolveContentSection(i) === sec.id).length;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSectionFilter(sec.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  sectionFilter === sec.id
                    ? 'bg-blue-700 text-white border-blue-700 shadow-xs'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {sec.shortLabel} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Shelves */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm font-bold text-blue-900">
          Loading organized class resources...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2 shadow-sm">
          <FolderOpen className="h-12 w-12 text-blue-500 mx-auto" />
          <h3 className="text-lg font-extrabold text-gray-900">No Resources Found Here</h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            New lectures, worksheets, and announcements for {classLabel} will automatically appear in their chapter shelves as soon as Subhasis Sir posts them.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Pinned Spotlight */}
          {pinnedItems.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                <Pin className="h-4 w-4" /> Pinned by Subhasis Sir
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pinnedItems.map(renderCard)}
              </div>
            </section>
          )}

          {/* Organized Section Shelves */}
          {groupedShelves.map((shelf) => {
            const ShelfIcon = SECTION_ICONS[shelf.id] || Video;
            return (
              <section key={shelf.id} className="space-y-3">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                    <ShelfIcon className={`h-4 w-4 ${shelf.accent}`} />
                    {shelf.label}
                    <span className="text-xs font-bold text-gray-400">({shelf.items.length})</span>
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {shelf.items.map(renderCard)}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ===================================================================== */}
      {/* FULL LESSON VIEWER MODAL (DIRECT YOUTUBE PLAY + NOTES + COMMENTS)     */}
      {/* ===================================================================== */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          <div
            onClick={() => setActivePost(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-slate-950 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-extrabold truncate">{activePost.title}</p>
                <p className="text-[11px] text-sky-300">
                  {getSectionMeta(resolveContentSection(activePost)).label}
                  {activePost.topicTag ? ` • ${activePost.topicTag}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body: Player + Notes + Comments */}
            <div className="flex-1 overflow-y-auto">
              {/* Direct Inline Video Player */}
              {activeMedia &&
                (activeMedia.kind === 'youtube' || activeMedia.kind === 'drive') && (
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      src={activeMedia.embedUrl}
                      title={activePost.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

              <div className="p-5 sm:p-6 space-y-5">
                {/* Summary, Full Lesson Text & Worksheet Link */}
                <div className="space-y-3">
                  {activeAttachment && (
                    <a
                      href={activeAttachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-extrabold"
                    >
                      <FileText className="h-4 w-4" /> Open Attached Worksheet / Resource{' '}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {activePost.description && (
                    <p className="text-sm font-semibold text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {activePost.description}
                    </p>
                  )}

                  {activePost.bodyText && (
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {activePost.bodyText}
                    </div>
                  )}
                </div>

                {/* Live Comment & Doubt Area */}
                {activePost.allowComments !== false && (
                  <div className="pt-4 border-t border-gray-200 space-y-3.5">
                    <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-1.5">
                      <MessageSquare className="h-4 w-4 text-blue-700" />
                      Doubts &amp; Discussion ({comments.length})
                    </h4>

                    {user ? (
                      <form onSubmit={handlePostComment} className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder="Ask a doubt or leave a note on this lesson..."
                          className="flex-1 px-3.5 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <button
                          type="submit"
                          disabled={postingComment || !commentText.trim()}
                          className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" /> Post
                        </button>
                      </form>
                    ) : (
                      <p className="text-xs text-gray-500">
                        Sign in to ask doubts or join the lesson discussion.
                      </p>
                    )}

                    {loadingComments ? (
                      <p className="text-xs text-gray-400">Loading discussion...</p>
                    ) : comments.length === 0 ? (
                      <p className="text-xs text-gray-500 bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                        No doubts asked yet — be the first to post a question!
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {comments.map((c) => {
                          const av = getAvatarById(c.avatarId);
                          const canDelete = isAdmin || (user && c.uid === user.uid);
                          return (
                            <div
                              key={c.id}
                              className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                                c.isAdmin
                                  ? 'bg-blue-50/70 border-blue-200'
                                  : c.pinned
                                  ? 'bg-amber-50/60 border-amber-200'
                                  : 'bg-gray-50 border-gray-200'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`h-6 w-6 rounded-md bg-gradient-to-br ${av.bg} flex items-center justify-center text-xs`}
                                  >
                                    {av.emoji}
                                  </span>
                                  <span className="font-extrabold text-gray-900">
                                    {c.authorName}
                                  </span>
                                  {c.isAdmin && (
                                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-blue-700 text-white text-[10px] font-extrabold">
                                      <ShieldCheck className="h-3 w-3" /> Mentor
                                    </span>
                                  )}
                                  {c.pinned && (
                                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                                      <Pin className="h-2.5 w-2.5" /> Pinned
                                    </span>
                                  )}
                                  <span className="text-[10px] text-gray-400">
                                    {formatContentDate(c.createdAt)}
                                  </span>
                                </div>
                                {canDelete && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteComment(c.id)}
                                    className="p-1 text-gray-400 hover:text-rose-600"
                                    title="Delete comment"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                              <p className="text-gray-800 whitespace-pre-wrap leading-relaxed pl-8">
                                {c.text}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalContentHub;