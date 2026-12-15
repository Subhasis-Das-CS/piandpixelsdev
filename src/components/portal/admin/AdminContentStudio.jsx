import React, { useState, useMemo, useEffect } from 'react';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../../../firebase';
import { PORTAL_CLASSES, getTopicsForClass } from '../../../data/portalConfig';
import {
  CONTENT_SECTIONS,
  getSectionMeta,
  resolveContentSection,
  getMediaEmbedInfo,
  formatContentDate,
} from './contentHelpers';
import {
  Video,
  MessageSquare,
  Plus,
  Edit3,
  Trash2,
  Pin,
  Eye,
  EyeOff,
  Send,
  ExternalLink,
  CheckCircle2,
  X,
  ShieldCheck,
  Search,
  PlayCircle,
  FileText,
} from 'lucide-react';

const EMPTY_FORM = {
  title: '',
  classId: 'class-10',
  section: 'lectures',
  topicId: '',
  topicTag: '',
  youtubeUrl: '',
  resourceUrl: '',
  description: '',
  bodyText: '',
  allowComments: true,
  pinned: false,
  published: true,
};

const AdminContentStudio = ({ contents, onContentsChange, adminUser }) => {
  const [innerTab, setInnerTab] = useState('studio'); // 'studio' | 'comments'
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Content Library filters
  const [libClassFilter, setLibClassFilter] = useState('all');
  const [libSectionFilter, setLibSectionFilter] = useState('all');
  const [libSearch, setLibSearch] = useState('');

  // Comment moderation state
  const [selectedContentId, setSelectedContentId] = useState(contents[0]?.id || '');
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [postingReply, setPostingReply] = useState(false);
  const [commentsError, setCommentsError] = useState('');

  const getClassLabel = (cid) =>
    cid === 'all'
      ? 'All Classes'
      : PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  const classTopics = useMemo(
    () => (form.classId === 'all' ? [] : getTopicsForClass(form.classId)),
    [form.classId]
  );

  const liveVideoPreview = useMemo(
    () => getMediaEmbedInfo(form.youtubeUrl),
    [form.youtubeUrl]
  );

  // Filtered published content list
  const filteredContents = useMemo(() => {
    const q = libSearch.trim().toLowerCase();
    return contents
      .filter((item) => {
        if (libClassFilter !== 'all' && item.classId !== libClassFilter) return false;
        if (libSectionFilter !== 'all' && resolveContentSection(item) !== libSectionFilter) {
          return false;
        }
        if (
          q &&
          !(item.title || '').toLowerCase().includes(q) &&
          !(item.topicTag || '').toLowerCase().includes(q) &&
          !(item.description || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });
  }, [contents, libClassFilter, libSectionFilter, libSearch]);

  // Keep comment moderation content selection valid
  useEffect(() => {
    if (!selectedContentId && contents.length > 0) {
      setSelectedContentId(contents[0].id);
    }
  }, [contents, selectedContentId]);

  // Load comments for selected post when moderation tab is open
  const loadCommentsForPost = async (contentId) => {
    if (!db || !contentId) {
      setComments([]);
      return;
    }
    setLoadingComments(true);
    setCommentsError('');
    try {
      const snap = await getDocs(collection(db, 'portal_content', contentId, 'comments'));
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
          return (b.createdAt || '').localeCompare(a.createdAt || '');
        });
      setComments(list);
    } catch (err) {
      console.error('Load comments error:', err);
      setCommentsError(
        'Could not load comments. Make sure the portal_content/{itemId}/comments Firestore rule is published.'
      );
      setComments([]);
    } finally {
      setLoadingComments(false);
    }
  };

  useEffect(() => {
    if (innerTab === 'comments' && selectedContentId) {
      loadCommentsForPost(selectedContentId);
    }
  }, [innerTab, selectedContentId]);

  const handleTopicSelect = (topicId) => {
    if (!topicId) {
      setForm((prev) => ({ ...prev, topicId: '' }));
      return;
    }
    const matched = classTopics.find((t) => t.id === topicId);
    setForm((prev) => ({
      ...prev,
      topicId,
      topicTag: matched ? matched.shortTitle || matched.title : prev.topicTag,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);

    const sectionMeta = getSectionMeta(form.section);
    const media = getMediaEmbedInfo(form.youtubeUrl);
    const primaryUrl = form.youtubeUrl.trim() || form.resourceUrl.trim();
    const derivedType = form.youtubeUrl.trim()
      ? 'video'
      : form.resourceUrl.trim()
      ? 'pdf'
      : sectionMeta.defaultType;

    const payload = {
      title: form.title.trim(),
      classId: form.classId,
      section: form.section,
      type: derivedType, // kept for backward compatibility
      topicId: form.topicId || '',
      topicTag: form.topicTag.trim(),
      youtubeUrl: form.youtubeUrl.trim(),
      youtubeId: media.youtubeId || '',
      resourceUrl: form.resourceUrl.trim(),
      url: primaryUrl, // kept for backward compatibility
      description: form.description.trim(),
      bodyText: form.bodyText.trim(),
      allowComments: Boolean(form.allowComments),
      pinned: Boolean(form.pinned),
      published: Boolean(form.published),
      updatedAt: new Date().toISOString(),
    };

    try {
      if (editingId) {
        await updateDoc(doc(db, 'portal_content', editingId), payload);
        onContentsChange((prev) =>
          prev.map((c) => (c.id === editingId ? { ...c, ...payload } : c))
        );
        setEditingId(null);
      } else {
        const createdPayload = { ...payload, createdAt: new Date().toISOString() };
        const ref = await addDoc(collection(db, 'portal_content'), createdPayload);
        onContentsChange((prev) => [{ id: ref.id, ...createdPayload }, ...prev]);
      }
      setForm(EMPTY_FORM);
    } catch (err) {
      console.error('Save content error:', err);
      alert('Failed to save content. Check console/Firestore rules.');
    } finally {
      setSaving(false);
    }
  };

  const handleEditStart = (item) => {
    const resolvedSection = resolveContentSection(item);
    const ytUrl =
      item.youtubeUrl ||
      (item.type === 'video' && item.url ? item.url : '');
    const resUrl =
      item.resourceUrl ||
      (item.type !== 'video' && item.url ? item.url : '');

    setEditingId(item.id);
    setForm({
      title: item.title || '',
      classId: item.classId || 'class-10',
      section: resolvedSection,
      topicId: item.topicId || '',
      topicTag: item.topicTag || '',
      youtubeUrl: ytUrl,
      resourceUrl: resUrl,
      description: item.description || '',
      bodyText: item.bodyText || '',
      allowComments: item.allowComments !== false,
      pinned: Boolean(item.pinned),
      published: item.published !== false,
    });
    setInnerTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleField = async (item, field) => {
    const current = field === 'published' ? item.published !== false : Boolean(item[field]);
    const next = !current;
    await updateDoc(doc(db, 'portal_content', item.id), {
      [field]: next,
      updatedAt: new Date().toISOString(),
    });
    onContentsChange((prev) =>
      prev.map((c) => (c.id === item.id ? { ...c, [field]: next } : c))
    );
  };

  const handleDeleteContent = async (id) => {
    if (!window.confirm('Delete this content post permanently?')) return;
    await deleteDoc(doc(db, 'portal_content', id));
    onContentsChange((prev) => prev.filter((c) => c.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
  };

  // Comment Moderation actions
  const handlePostAdminReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedContentId) return;
    setPostingReply(true);
    const payload = {
      uid: adminUser?.uid || 'admin',
      authorName: 'Subhasis Sir',
      avatarId: 'wizard',
      isAdmin: true,
      text: replyText.trim(),
      pinned: false,
      createdAt: new Date().toISOString(),
    };
    try {
      const ref = await addDoc(
        collection(db, 'portal_content', selectedContentId, 'comments'),
        payload
      );
      setComments((prev) => [{ id: ref.id, ...payload }, ...prev]);
      setReplyText('');
    } catch (err) {
      console.error('Admin reply error:', err);
      alert('Failed to post reply. Check Firestore rules for portal_content comments.');
    } finally {
      setPostingReply(false);
    }
  };

  const handleTogglePinComment = async (c) => {
    const next = !c.pinned;
    await updateDoc(doc(db, 'portal_content', selectedContentId, 'comments', c.id), {
      pinned: next,
    });
    setComments((prev) =>
      prev
        .map((item) => (item.id === c.id ? { ...item, pinned: next } : item))
        .sort((a, b) => {
          if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
          return (b.createdAt || '').localeCompare(a.createdAt || '');
        })
    );
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    await deleteDoc(doc(db, 'portal_content', selectedContentId, 'comments', commentId));
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const activeModeratedPost = contents.find((c) => c.id === selectedContentId) || null;

  return (
    <div className="space-y-5">
      {/* Top Studio Mode Switcher */}
      <div className="bg-white rounded-2xl border border-gray-200 p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-gray-100 p-1 border border-gray-200">
          <button
            type="button"
            onClick={() => setInnerTab('studio')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
              innerTab === 'studio'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Video className="h-3.5 w-3.5" /> Publish &amp; Organize Content ({contents.length})
          </button>
          <button
            type="button"
            onClick={() => setInnerTab('comments')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
              innerTab === 'comments'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" /> Comment Moderation &amp; Replies
          </button>
        </div>

        <p className="text-[11px] font-semibold text-gray-500">
          Posts automatically land in the matching Class → Section → Chapter shelf on the Student Hub.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* VIEW A: ORGANIZED CONTENT PUBLISHER & LIBRARY                         */}
      {/* ===================================================================== */}
      {innerTab === 'studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form: Create / Edit Post */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                {editingId ? (
                  <>
                    <Edit3 className="h-4 w-4 text-amber-600" /> Edit Published Post
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 text-blue-700" /> Publish Lesson, Video or Resource
                  </>
                )}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1"
                >
                  <X className="h-3.5 w-3.5" /> Cancel Edit
                </button>
              )}
            </div>

            {/* Title */}
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Post / Lesson Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Lecture 3: Bubble Sort Dry Run & Complexity"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Smart Placement Box: Class -> Section -> Chapter */}
            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase text-blue-900">
                Smart Placement (Where Students Will See This)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-blue-800 mb-1">
                    Target Class
                  </label>
                  <select
                    value={form.classId}
                    onChange={(e) =>
                      setForm({ ...form, classId: e.target.value, topicId: '' })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-blue-200 text-xs font-bold bg-white"
                  >
                    {PORTAL_CLASSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                    <option value="all">All Classes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-blue-800 mb-1">
                    Content Shelf / Section
                  </label>
                  <select
                    value={form.section}
                    onChange={(e) => setForm({ ...form, section: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-blue-200 text-xs font-bold bg-white"
                  >
                    {CONTENT_SECTIONS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                {classTopics.length > 0 && (
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-blue-800 mb-1">
                      Link to Syllabus Chapter (Optional)
                    </label>
                    <select
                      value={form.topicId}
                      onChange={(e) => handleTopicSelect(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-blue-200 text-xs font-bold bg-white"
                    >
                      <option value="">General / No Specific Chapter</option>
                      {classTopics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <input
                    type="text"
                    value={form.topicTag}
                    onChange={(e) => setForm({ ...form, topicTag: e.target.value })}
                    placeholder="Chapter / Tag label (auto-filled when chapter chosen, or type custom)"
                    className="w-full px-3 py-2 rounded-lg border border-blue-200 text-xs bg-white"
                  />
                </div>
              </div>
            </div>

            {/* YouTube / Video Link + Live Direct-Play Preview */}
            <div className="space-y-2">
              <label className="block text-[11px] font-extrabold uppercase text-gray-500">
                YouTube / Google Drive Video Link (Direct Inline Play)
              </label>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                placeholder="https://youtu.be/... or https://www.youtube.com/watch?v=... or Shorts"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
              />

              {liveVideoPreview.embedUrl && liveVideoPreview.kind !== 'link' && (
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-black">
                  <div className="px-3 py-1.5 bg-slate-900 text-[11px] font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Direct-Play Ready ({liveVideoPreview.kind.toUpperCase()})
                  </div>
                  <div className="aspect-video w-full">
                    <iframe
                      src={liveVideoPreview.embedUrl}
                      title="Live Video Preview"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Optional Worksheet / PDF Link */}
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Optional PDF / Worksheet / Reference Link
              </label>
              <input
                type="url"
                value={form.resourceUrl}
                onChange={(e) => setForm({ ...form, resourceUrl: e.target.value })}
                placeholder="https://drive.google.com/... (attaches a Download/Open button to this post)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm"
              />
            </div>

            {/* Short Summary & Full Lesson Text */}
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Short Description (Shown on Card)
              </label>
              <textarea
                rows="2"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="1–2 sentence overview so students know what this lesson covers..."
                className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm resize-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-500 mb-1">
                Full Lesson Notes / Key Points / Homework Text (Shown Inside Lesson Player)
              </label>
              <textarea
                rows="5"
                value={form.bodyText}
                onChange={(e) => setForm({ ...form, bodyText: e.target.value })}
                placeholder="Paste detailed explanation, timestamps, formulas, Java/Python code snippets, or homework questions..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm font-sans"
              />
            </div>

            {/* Post Options Toggles */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700 pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.allowComments}
                  onChange={(e) => setForm({ ...form, allowComments: e.target.checked })}
                  className="rounded border-gray-300 text-blue-700"
                />
                Enable Student Comments
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.pinned}
                  onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
                  className="rounded border-gray-300 text-blue-700"
                />
                Pin to Top Spotlight
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  className="rounded border-gray-300 text-blue-700"
                />
                Published (Visible)
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold shadow-sm disabled:opacity-60"
            >
              {saving
                ? 'Saving...'
                : editingId
                ? 'Save Post Updates'
                : 'Publish to Student Content Hub'}
            </button>
          </form>

          {/* Right Panel: Organized Content Manager */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-gray-900">
                Organized Library ({filteredContents.length})
              </h3>
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                  placeholder="Search posts..."
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-gray-300 text-xs"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={libClassFilter}
                onChange={(e) => setLibClassFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
              >
                <option value="all">All Classes</option>
                {PORTAL_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>

              <select
                value={libSectionFilter}
                onChange={(e) => setLibSectionFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
              >
                <option value="all">All Shelves</option>
                {CONTENT_SECTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {filteredContents.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-10">
                No content matches this filter yet.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
                {filteredContents.map((item) => {
                  const sec = getSectionMeta(resolveContentSection(item));
                  const isHidden = item.published === false;
                  const media = getMediaEmbedInfo(item.youtubeUrl || item.url);
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-xl border space-y-2 ${
                        item.pinned
                          ? 'border-amber-300 bg-amber-50/40'
                          : isHidden
                          ? 'border-gray-200 bg-gray-100/70 opacity-75'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${sec.badge}`}
                            >
                              {sec.shortLabel}
                            </span>
                            <span className="text-[10px] font-extrabold text-blue-800 uppercase">
                              {getClassLabel(item.classId)}
                            </span>
                            {item.topicTag && (
                              <span className="text-[10px] font-semibold text-gray-500">
                                • {item.topicTag}
                              </span>
                            )}
                            {item.pinned && (
                              <span className="text-[10px] font-extrabold text-amber-700 inline-flex items-center gap-0.5">
                                <Pin className="h-2.5 w-2.5" /> Pinned
                              </span>
                            )}
                            {isHidden && (
                              <span className="text-[10px] font-extrabold text-gray-500">
                                • Hidden
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-extrabold text-gray-900 mt-1 leading-snug">
                            {item.title}
                          </p>
                          {item.description && (
                            <p className="text-[11px] text-gray-600 line-clamp-2 mt-0.5">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleEditStart(item)}
                            className="p-1.5 rounded-lg bg-white border border-gray-200 text-blue-700 hover:bg-blue-50"
                            title="Edit post"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleField(item, 'pinned')}
                            className={`p-1.5 rounded-lg bg-white border border-gray-200 ${
                              item.pinned ? 'text-amber-600' : 'text-gray-400 hover:text-amber-600'
                            }`}
                            title={item.pinned ? 'Unpin' : 'Pin to top'}
                          >
                            <Pin className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleField(item, 'published')}
                            className="p-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-blue-700"
                            title={isHidden ? 'Publish post' : 'Hide post'}
                          >
                            {isHidden ? (
                              <EyeOff className="h-3.5 w-3.5" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteContent(item.id)}
                            className="p-1.5 rounded-lg bg-white border border-gray-200 text-rose-600 hover:bg-rose-50"
                            title="Delete post"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-gray-200/70 text-[11px]">
                        <div className="flex items-center gap-2 text-gray-500">
                          <span>{formatContentDate(item.createdAt)}</span>
                          {media.kind === 'youtube' && (
                            <span className="inline-flex items-center gap-1 text-rose-600 font-bold">
                              <PlayCircle className="h-3 w-3" /> YouTube Direct
                            </span>
                          )}
                          {item.resourceUrl && (
                            <a
                              href={item.resourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-blue-700 font-bold hover:underline"
                            >
                              <FileText className="h-3 w-3" /> PDF <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedContentId(item.id);
                            setInnerTab('comments');
                          }}
                          className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline"
                        >
                          <MessageSquare className="h-3 w-3" /> Manage Comments →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW B: COMMENT MODERATION & ADMIN DOUBT REPLIES                      */}
      {/* ===================================================================== */}
      {innerTab === 'comments' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <h3 className="text-base font-extrabold text-gray-900">
                Lesson Discussion &amp; Doubt Moderation
              </h3>
              <p className="text-xs text-gray-500">
                Select any post to read student doubts, pin best answers, or reply as Subhasis Sir.
              </p>
            </div>

            <select
              value={selectedContentId}
              onChange={(e) => setSelectedContentId(e.target.value)}
              className="px-3 py-2 rounded-xl border border-blue-200 bg-blue-50/50 text-xs sm:text-sm font-extrabold text-blue-950 max-w-md"
            >
              {contents.length === 0 && <option value="">No content posts yet</option>}
              {contents.map((c) => (
                <option key={c.id} value={c.id}>
                  [{getClassLabel(c.classId)}] {c.title}
                </option>
              ))}
            </select>
          </div>

          {commentsError && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
              {commentsError}
            </div>
          )}

          {activeModeratedPost && (
            <>
              {/* Admin Reply Box */}
              <form onSubmit={handlePostAdminReply} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Post an official reply or clarification under "${activeModeratedPost.title}"...`}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="submit"
                  disabled={postingReply || !replyText.trim()}
                  className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" /> Reply as Subhasis Sir
                </button>
              </form>

              {/* Comments Thread */}
              {loadingComments ? (
                <p className="text-xs text-gray-500 py-8 text-center">Loading comments...</p>
              ) : comments.length === 0 ? (
                <p className="text-xs text-gray-500 py-8 text-center bg-gray-50 rounded-xl border border-gray-100">
                  No comments posted on this lesson yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                        c.isAdmin
                          ? 'bg-blue-50/70 border-blue-200'
                          : c.pinned
                          ? 'bg-amber-50/50 border-amber-200'
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-gray-900">{c.authorName}</span>
                          {c.isAdmin && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-blue-700 text-white text-[10px] font-extrabold">
                              <ShieldCheck className="h-3 w-3" /> Mentor
                            </span>
                          )}
                          {c.pinned && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                              <Pin className="h-2.5 w-2.5" /> Pinned
                            </span>
                          )}
                          <span className="text-[10px] text-gray-400">
                            {formatContentDate(c.createdAt)}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleTogglePinComment(c)}
                            className={`p-1 rounded-lg border bg-white ${
                              c.pinned ? 'text-amber-600 border-amber-300' : 'text-gray-400 border-gray-200 hover:text-amber-600'
                            }`}
                            title={c.pinned ? 'Unpin comment' : 'Pin comment'}
                          >
                            <Pin className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteComment(c.id)}
                            className="p-1 rounded-lg border border-gray-200 bg-white text-rose-600 hover:bg-rose-50"
                            title="Delete comment"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminContentStudio;