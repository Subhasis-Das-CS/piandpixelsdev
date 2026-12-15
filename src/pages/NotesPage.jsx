import React, { useState, useMemo, useEffect } from 'react';
import PiLogoMark from '../components/PiLogoMark';
import {
  BookOpen,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  List,
  X,
  Search,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  Clock,
} from 'lucide-react';
import { SYLLABUS } from '../data/syllabusData';
import MathBlock from '../components/MathBlock';
import MathText from '../components/MathText';
import DiagramBlock from '../components/DiagramBlock';
import KMapBlock from '../components/KMapBlock';

const slugify = (text = '') =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getSubSlug = (sub) => sub?.seo?.slug || slugify(sub?.id || sub?.title || 'lesson');

const resolveSelectionFromUrl = () => {
  const fallbackClass = SYLLABUS.find((c) => c.topics.length > 0) || SYLLABUS[0];
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const parts = pathname.replace(/^\/+|\/+$/g, '').split('/');

  // Expected clean URLs: /notes/<classId>/<subtopicSlug>/
  if (parts[0] === 'notes' && parts[1]) {
    const matchedClass = SYLLABUS.find((c) => c.id === parts[1]);
    if (matchedClass) {
      if (parts[2]) {
        for (const t of matchedClass.topics) {
          const matchedSub = t.subtopics.find(
            (s) => getSubSlug(s) === parts[2] || s.id === parts[2]
          );
          if (matchedSub) {
            return { cls: matchedClass, topic: t, sub: matchedSub };
          }
        }
      }
      const firstTopic = matchedClass.topics[0] || null;
      return {
        cls: matchedClass,
        topic: firstTopic,
        sub: firstTopic?.subtopics[0] || null,
      };
    }
  }

  const firstTopic = fallbackClass?.topics[0] || null;
  return {
    cls: fallbackClass,
    topic: firstTopic,
    sub: firstTopic?.subtopics[0] || null,
  };
};

const NotesPage = ({ onBackHome }) => {
  const initial = useMemo(() => resolveSelectionFromUrl(), []);

  const [selectedClassId, setSelectedClassId] = useState(initial.cls.id);
  const [expandedTopics, setExpandedTopics] = useState(
    initial.topic ? { [initial.topic.id]: true } : {}
  );
  const [selectedTopicId, setSelectedTopicId] = useState(initial.topic?.id || null);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState(initial.sub?.id || null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [topicFilter, setTopicFilter] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const [revealedAnswers, setRevealedAnswers] = useState({});

  const currentClass = SYLLABUS.find((c) => c.id === selectedClassId) || SYLLABUS[0];
  const activeTopic =
    currentClass.topics.find((t) => t.id === selectedTopicId) || null;

  // Filter topics/subtopics by search input in sidebar
  const filteredTopics = useMemo(() => {
    const q = topicFilter.trim().toLowerCase();
    if (!q) return currentClass.topics;

    return currentClass.topics
      .map((topic) => {
        const topicMatch = topic.title.toLowerCase().includes(q);
        const matchedSubs = topic.subtopics.filter((s) =>
          s.title.toLowerCase().includes(q)
        );
        if (topicMatch) return topic;
        if (matchedSubs.length > 0) return { ...topic, subtopics: matchedSubs };
        return null;
      })
      .filter(Boolean);
  }, [currentClass, topicFilter]);

  // Flat list of all subtopics in current class for Prev / Next navigation
  const flatSubtopics = useMemo(() => {
    const list = [];
    currentClass.topics.forEach((t) => {
      t.subtopics.forEach((s) => {
        list.push({ topicId: t.id, topicTitle: t.title, subtopic: s });
      });
    });
    return list;
  }, [currentClass]);

  const currentFlatIndex = flatSubtopics.findIndex(
    (item) =>
      item.topicId === selectedTopicId && item.subtopic.id === selectedSubtopicId
  );

  const activeEntry = currentFlatIndex >= 0 ? flatSubtopics[currentFlatIndex] : null;
  const prevEntry = currentFlatIndex > 0 ? flatSubtopics[currentFlatIndex - 1] : null;
  const nextEntry =
    currentFlatIndex >= 0 && currentFlatIndex < flatSubtopics.length - 1
      ? flatSubtopics[currentFlatIndex + 1]
      : null;

  // Headings inside the active subtopic for the widescreen right-hand "On This Page" outline
  const pageHeadings = useMemo(() => {
    if (!activeEntry?.subtopic?.blocks) return [];
    return activeEntry.subtopic.blocks
      .map((b, idx) => ({ idx, heading: b.heading }))
      .filter((item) => Boolean(item.heading));
  }, [activeEntry]);

  // Sync browser URL + <title> + <meta name="description"> for live SEO & shareable links
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const targetPath = activeEntry
      ? `/notes/${selectedClassId}/${getSubSlug(activeEntry.subtopic)}/`
      : `/notes/${selectedClassId}/`;

    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.replaceState({}, '', targetPath);
    }

    const pageTitle = activeEntry
      ? activeEntry.subtopic.seo?.title ||
        `${activeEntry.subtopic.title} — ${currentClass.label} (${currentClass.board}) | Pi & Pixels`
      : `${currentClass.label} (${currentClass.board}) Computer Notes | Pi & Pixels`;

    document.title = pageTitle;

    const pageDesc = activeEntry
      ? activeEntry.subtopic.seo?.description ||
        `Study ${activeEntry.subtopic.title} under ${activeEntry.topicTitle} for ${currentClass.board} ${currentClass.label} with notes and solved exam questions by Subhasis Das.`
      : `Complete ${currentClass.board} ${currentClass.label} Computer Science study notes by Subhasis Das at Pi & Pixels.`;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', pageDesc);
  }, [selectedClassId, activeEntry, currentClass]);

  // Support browser Back / Forward buttons while navigating between notes
  useEffect(() => {
    const handlePopState = () => {
      if (!window.location.pathname.startsWith('/notes')) return;
      const next = resolveSelectionFromUrl();
      setSelectedClassId(next.cls.id);
      setSelectedTopicId(next.topic?.id || null);
      setSelectedSubtopicId(next.sub?.id || null);
      setExpandedTopics(next.topic ? { [next.topic.id]: true } : {});
      setRevealedAnswers({});
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleClassChange = (cls) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;

    // On mobile, tapping the already-active class opens the syllabus drawer directly
    if (cls.id === selectedClassId) {
      if (isMobile && cls.topics.length > 0) {
        setSidebarOpen(true);
      }
      return;
    }

    setSelectedClassId(cls.id);
    setTopicFilter('');
    setRevealedAnswers({});
    const firstTopic = cls.topics[0] || null;
    const firstSub = firstTopic?.subtopics[0] || null;
    setSelectedTopicId(firstTopic?.id || null);
    setSelectedSubtopicId(firstSub?.id || null);
    setExpandedTopics(firstTopic ? { [firstTopic.id]: true } : {});

    const nextPath = firstSub
      ? `/notes/${cls.id}/${getSubSlug(firstSub)}/`
      : `/notes/${cls.id}/`;
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }

    // On mobile, auto-open the Chapters Drawer so all topics & subtopics are immediately visible
    if (isMobile && cls.topics.length > 0) {
      setSidebarOpen(true);
    }
    window.scrollTo(0, 0);
  };

  const toggleTopic = (topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const handleSelectSubtopic = (topicId, subtopicId) => {
    setSelectedTopicId(topicId);
    setSelectedSubtopicId(subtopicId);
    setExpandedTopics((prev) => ({ ...prev, [topicId]: true }));
    setRevealedAnswers({});
    setSidebarOpen(false);

    const matchedTopic = currentClass.topics.find((t) => t.id === topicId);
    const matchedSub = matchedTopic?.subtopics.find((s) => s.id === subtopicId);
    if (matchedSub && typeof window !== 'undefined') {
      const nextPath = `/notes/${selectedClassId}/${getSubSlug(matchedSub)}/`;
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopy = (code, key) => {
    navigator.clipboard.writeText(code);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const toggleAnswer = (key) => {
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollToBlock = (idx) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(`note-section-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            onClick={onBackHome}
            className="flex items-center space-x-2.5 text-left focus:outline-none"
          >
            <div className="bg-blue-700 p-1.5 rounded-lg shadow-sm">
              <PiLogoMark className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-blue-900 leading-none">
                Pi <span className="text-black">&amp;</span> Pixels
              </span>
              <span className="text-[10px] font-semibold text-gray-500 tracking-widest uppercase mt-0.5">
                Study Hub
              </span>
            </div>
          </button>

          <button
            onClick={onBackHome}
            className="inline-flex items-center px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
          </button>
        </div>

        {/* Class Selector Bar */}
        <div className="bg-blue-900 text-white">
          <div className="max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2.5">
            {SYLLABUS.map((cls) => {
              const active = cls.id === selectedClassId;
              return (
                <button
                  key={cls.id}
                  onClick={() => handleClassChange(cls)}
                  className={`shrink-0 px-3.5 sm:px-4 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-white text-blue-900 shadow'
                      : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                  }`}
                >
                  {cls.label}{' '}
                  <span className={`text-[11px] sm:text-xs ${active ? 'text-blue-600' : 'text-blue-300'}`}>
                    ({cls.board})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile-Only Prominent Chapters & Topic Switcher Bar */}
        {currentClass.topics.length > 0 && (
          <div className="lg:hidden bg-blue-50 border-t border-blue-200 px-3 py-2 flex items-center justify-between gap-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-bold shadow-sm active:bg-blue-800"
            >
              <List className="h-4 w-4" />
              <span>Chapters ({currentClass.topics.length})</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => setSidebarOpen(true)}
              className="flex-1 min-w-0 text-left px-2 py-1 rounded-md hover:bg-blue-100/70 transition-colors"
              title="Tap to browse all chapters and subtopics"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 leading-none">
                Current Chapter
              </p>
              <p className="text-xs font-semibold text-gray-900 truncate mt-0.5">
                {activeEntry ? activeEntry.topicTitle : 'Select a chapter'}
              </p>
            </button>

            {/* Quick Mobile Prev / Next */}
            <div className="shrink-0 flex items-center gap-1">
              <button
                onClick={() =>
                  prevEntry && handleSelectSubtopic(prevEntry.topicId, prevEntry.subtopic.id)
                }
                disabled={!prevEntry}
                aria-label="Previous subtopic"
                className="p-1.5 rounded-md border border-blue-200 bg-white text-blue-800 disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() =>
                  nextEntry && handleSelectSubtopic(nextEntry.topicId, nextEntry.subtopic.id)
                }
                disabled={!nextEntry}
                aria-label="Next subtopic"
                className="p-1.5 rounded-md border border-blue-200 bg-white text-blue-800 disabled:opacity-40"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Widescreen Workspace */}
      <div className="max-w-[1780px] w-full mx-auto flex-1 flex relative">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px] z-40 lg:hidden"
          />
        )}

        {/* Left Sidebar (Full-Height Slide-Over Drawer on Mobile, Sticky Sidebar on Desktop) */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-[86vw] max-w-sm lg:sticky lg:top-28 lg:z-20 lg:h-[calc(100vh-7rem)] lg:w-72 xl:w-80 shrink-0 bg-white border-r border-gray-200 flex flex-col shadow-2xl lg:shadow-none transform transition-transform duration-200 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Mobile Drawer Header */}
          <div className="lg:hidden bg-blue-900 text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-blue-200 uppercase tracking-wider">
                Browse Syllabus
              </p>
              <p className="text-base font-bold leading-tight">
                {currentClass.label} ({currentClass.board}) — {currentClass.topics.length} Chapters
              </p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg bg-blue-800 hover:bg-blue-700 text-white"
              aria-label="Close chapters menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4 border-b border-gray-100">
            <p className="hidden lg:block text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
              {currentClass.label} • {currentClass.board}
            </p>
            <div className="relative">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                placeholder="Filter chapters or subtopics..."
                className="w-full pl-9 pr-3 py-1.5 text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
              />
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-2">
            {filteredTopics.length === 0 ? (
              <p className="text-sm text-gray-500 p-3">
                No topics added yet for {currentClass.label}.
              </p>
            ) : (
              filteredTopics.map((topic, tIdx) => {
                const isOpen = !!expandedTopics[topic.id] || topicFilter.trim().length > 0;
                return (
                  <div key={topic.id} className="rounded-lg border border-gray-200/80 bg-gray-50/70">
                    {/* Topic Header */}
                    <button
                      onClick={() => toggleTopic(topic.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-left font-bold text-sm text-gray-900 hover:text-blue-700"
                    >
                      <span className="pr-2">
                        {tIdx + 1}. {topic.title}
                      </span>
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-500 shrink-0" />
                      )}
                    </button>

                    {/* Subtopics List */}
                    {isOpen && (
                      <ul className="pb-2 px-2 space-y-1">
                        {topic.subtopics.map((sub) => {
                          const isSelected =
                            selectedTopicId === topic.id &&
                            selectedSubtopicId === sub.id;
                          return (
                            <li key={sub.id}>
                              <button
                                onClick={() => handleSelectSubtopic(topic.id, sub.id)}
                                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                                  isSelected
                                    ? 'bg-blue-700 text-white font-semibold shadow-sm'
                                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-800'
                                }`}
                              >
                                {sub.title}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })
            )}
          </nav>
        </aside>

        {/* Center Content Area + Right Widescreen Outline */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 xl:px-10 flex items-start gap-6 xl:gap-8">
          <main className="flex-1 min-w-0">
            {!activeEntry ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
                <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {currentClass.label} ({currentClass.board}) Notes Coming Soon
                </h1>
                <p className="text-gray-600 max-w-md mx-auto">
                  Select another class from the top bar or check back as Subhasis Sir adds new topics and subtopics.
                </p>
              </div>
            ) : (
              <>
                {/* Mobile-Only Inline Subtopic Quick-Jump Strip */}
                {activeTopic && activeTopic.subtopics.length > 1 && (
                  <div className="lg:hidden mb-4 bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                        In This Chapter ({activeTopic.subtopics.length} Subtopics)
                      </span>
                      <button
                        onClick={() => setSidebarOpen(true)}
                        className="text-xs font-bold text-blue-700 hover:text-blue-900"
                      >
                        All Chapters →
                      </button>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {activeTopic.subtopics.map((sub) => {
                        const isSelected = sub.id === selectedSubtopicId;
                        return (
                          <button
                            key={sub.id}
                            onClick={() => handleSelectSubtopic(activeTopic.id, sub.id)}
                            className={`shrink-0 max-w-[230px] truncate px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                              isSelected
                                ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-blue-50 hover:text-blue-800'
                            }`}
                          >
                            {sub.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <article className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  {/* Breadcrumb & Subtopic Title Header */}
                  <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-5 py-6 sm:px-10 sm:py-7">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-blue-200 font-medium mb-3">
                      <span>{currentClass.label}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                      <span>{activeEntry.topicTitle}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                      <span className="text-white font-semibold">{activeEntry.subtopic.title}</span>
                    </div>

                    <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight">
                      {activeEntry.subtopic.title}
                    </h1>

                    {activeEntry.subtopic.readTime && (
                      <p className="inline-flex items-center text-xs text-blue-200 mt-3">
                        <Clock className="h-3.5 w-3.5 mr-1.5" />
                        {activeEntry.subtopic.readTime} • Pi &amp; Pixels Notes by Subhasis Das
                      </p>
                    )}
                  </div>

                  {/* Content Blocks */}
                  <div className="p-5 sm:p-10 space-y-10">
                    {activeEntry.subtopic.blocks.map((block, bIdx) => (
                      <section
                        key={bIdx}
                        id={`note-section-${bIdx}`}
                        className="space-y-4 scroll-mt-32"
                      >
                        {block.heading && (
                          <h2 className="text-xl sm:text-2xl font-bold text-blue-900 border-b border-gray-200 pb-2">
                            <MathText text={block.heading} />
                          </h2>
                        )}

                        {/* Paragraphs */}
                        {block.paragraphs?.map((para, pIdx) => (
                          <p key={pIdx} className="text-gray-700 leading-relaxed text-base">
                            <MathText text={para} />
                          </p>
                        ))}

                        {/* Bullet List */}
                        {block.bullets && (
                          <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
                            {block.bullets.map((item, i) => (
                              <li key={i}>
                                <MathText text={item} />
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Numbered Steps */}
                        {block.steps && (
                          <ol className="list-decimal pl-6 space-y-2 text-gray-700 leading-relaxed">
                            {block.steps.map((step, i) => (
                              <li key={i}>
                                <MathText text={step} />
                              </li>
                            ))}
                          </ol>
                        )}

                        {/* Table */}
                        {block.table && (
                          <div className="overflow-x-auto rounded-xl border border-gray-200">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                              <thead className="bg-blue-50">
                                <tr>
                                  {block.table.headers.map((h, i) => (
                                    <th
                                      key={i}
                                      className="px-4 py-3 text-left font-bold text-blue-900"
                                    >
                                      <MathText text={h} />
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100 bg-white">
                                {block.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-gray-50">
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="px-4 py-3 text-gray-700">
                                        <MathText text={cell} />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* Math / Recurrence Relation Blocks */}
                        {block.mathBlocks?.map((m, mIdx) => (
                          <MathBlock key={mIdx} label={m.label} latex={m.latex} />
                        ))}

                        {/* Visual SVG Diagram(s) */}
                        {block.diagram && <DiagramBlock diagram={block.diagram} />}
                        {block.diagrams?.map((diag, dIdx) => (
                          <DiagramBlock key={dIdx} diagram={diag} />
                        ))}

                        {/* Visual SVG K-Map Diagrams */}
                        {block.kmaps?.map((kmap, kIdx) => (
                          <KMapBlock key={kIdx} kmap={kmap} />
                        ))}

                        {/* Code Block + Optional Console Output */}
                        {block.code && (() => {
                          const codeText =
                            typeof block.code === 'string'
                              ? block.code
                              : block.code.content || '';
                          const codeHeading =
                            typeof block.code === 'object' && block.code.title
                              ? block.code.title
                              : block.codeTitle || 'Java Code';

                          return (
                            <div className="rounded-xl overflow-hidden border border-gray-800 bg-gray-900 text-gray-100">
                              <div className="flex items-center justify-between px-4 py-2 bg-gray-800 text-xs text-gray-300">
                                <span className="font-semibold">{codeHeading}</span>
                                <button
                                  onClick={() => handleCopy(codeText, `code-${bIdx}`)}
                                  className="inline-flex items-center hover:text-white transition-colors"
                                >
                                  {copiedKey === `code-${bIdx}` ? (
                                    <>
                                      <Check className="h-3.5 w-3.5 mr-1 text-green-400" /> Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3.5 w-3.5 mr-1" /> Copy
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
                                <code>{codeText}</code>
                              </pre>
                              {block.output && (
                                <div className="border-t border-gray-800 bg-black/50 px-4 py-3">
                                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">
                                    Output
                                  </p>
                                  <pre className="text-sm font-mono text-green-400 whitespace-pre-wrap">
                                    {block.output}
                                  </pre>
                                </div>
                              )}
                            </div>
                          );
                        })()}

                        {/* Callout Box (Exam Tip / Warning / Note) */}
                        {block.callout && (
                          <div
                            className={`rounded-xl p-4 border flex items-start gap-3 ${
                              block.callout.type === 'warning'
                                ? 'bg-amber-50 border-amber-200 text-amber-900'
                                : 'bg-blue-50 border-blue-200 text-blue-900'
                            }`}
                          >
                            {block.callout.type === 'warning' ? (
                              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                            ) : (
                              <Lightbulb className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                            )}
                            <div className="text-sm leading-relaxed">
                              <p className="font-bold mb-1">
                                <MathText text={block.callout.title} />
                              </p>
                              <p>
                                <MathText text={block.callout.text} />
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Interactive Practice Q&A */}
                        {block.qa && (
                          <div className="space-y-3">
                            {block.qa.map((item, qIdx) => {
                              const key = `${bIdx}-${qIdx}`;
                              const isShown = !!revealedAnswers[key];
                              const qaCode =
                                item.code && typeof item.code === 'object'
                                  ? item.code.content || ''
                                  : item.code;

                              return (
                                <div
                                  key={key}
                                  className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <p className="font-semibold text-gray-900 text-sm flex items-start gap-2">
                                      <HelpCircle className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
                                      <span>
                                        <MathText text={item.question} />
                                      </span>
                                    </p>
                                    <button
                                      onClick={() => toggleAnswer(key)}
                                      className="shrink-0 text-xs font-bold text-blue-700 hover:text-blue-900"
                                    >
                                      {isShown ? 'Hide Answer' : 'Show Answer'}
                                    </button>
                                  </div>
                                  {isShown && (
                                    <div className="mt-3 pt-3 border-t border-gray-200 text-sm text-gray-700 space-y-2">
                                      <p>
                                        <MathText text={item.answer} />
                                      </p>
                                      {item.math && (
                                        <MathBlock
                                          label={item.mathLabel || 'Formula / Derivation'}
                                          latex={item.math}
                                        />
                                      )}
                                      {item.kmap && <KMapBlock kmap={item.kmap} />}
                                      {item.diagram && <DiagramBlock diagram={item.diagram} />}
                                      {qaCode && (
                                        <pre className="p-3 rounded-lg bg-gray-900 text-gray-100 text-xs font-mono overflow-x-auto">
                                          <code>{qaCode}</code>
                                        </pre>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </section>
                    ))}

                    {/* Previous / Next Subtopic Bar */}
                    <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between gap-4">
                      {prevEntry ? (
                        <button
                          onClick={() =>
                            handleSelectSubtopic(prevEntry.topicId, prevEntry.subtopic.id)
                          }
                          className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50/50 text-left transition-colors"
                        >
                          <ArrowLeft className="h-4 w-4 text-blue-700 shrink-0" />
                          <div>
                            <p className="text-xs text-gray-500">Previous</p>
                            <p className="text-sm font-bold text-gray-900">
                              {prevEntry.subtopic.title}
                            </p>
                          </div>
                        </button>
                      ) : (
                        <div />
                      )}

                      {nextEntry && (
                        <button
                          onClick={() =>
                            handleSelectSubtopic(nextEntry.topicId, nextEntry.subtopic.id)
                          }
                          className="flex items-center justify-end gap-2 px-4 py-3 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50/50 text-right transition-colors"
                        >
                          <div>
                            <p className="text-xs text-gray-500">Next</p>
                            <p className="text-sm font-bold text-gray-900">
                              {nextEntry.subtopic.title}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-blue-700 shrink-0" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </>
            )}
          </main>

          {/* Right Widescreen "On This Page" Sticky Navigator (1280px+ screens) */}
          {activeEntry && pageHeadings.length > 0 && (
            <aside className="hidden xl:block w-64 shrink-0 sticky top-32 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3 max-h-[calc(100vh-9rem)] overflow-y-auto">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-800">
                On This Page
              </p>
              <nav className="space-y-1.5 border-l-2 border-blue-100 pl-3">
                {pageHeadings.map((item) => (
                  <button
                    key={item.idx}
                    type="button"
                    onClick={() => scrollToBlock(item.idx)}
                    className="block text-left text-xs font-semibold text-gray-600 hover:text-blue-700 leading-snug transition-colors"
                  >
                    <MathText text={item.heading} />
                  </button>
                ))}
              </nav>

              {(prevEntry || nextEntry) && (
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      prevEntry && handleSelectSubtopic(prevEntry.topicId, prevEntry.subtopic.id)
                    }
                    disabled={!prevEntry}
                    className="flex-1 py-1.5 px-2 rounded-lg border border-gray-200 text-[11px] font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-800 disabled:opacity-40 inline-flex items-center justify-center gap-1"
                  >
                    <ArrowLeft className="h-3 w-3" /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      nextEntry && handleSelectSubtopic(nextEntry.topicId, nextEntry.subtopic.id)
                    }
                    disabled={!nextEntry}
                    className="flex-1 py-1.5 px-2 rounded-lg border border-gray-200 text-[11px] font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-800 disabled:opacity-40 inline-flex items-center justify-center gap-1"
                  >
                    Next <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesPage;