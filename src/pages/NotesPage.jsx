import React, { useState, useMemo, useEffect } from 'react';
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
  LayoutDashboard,
  CheckSquare,
  Cpu,
  Home,
} from 'lucide-react';
import { SYLLABUS } from '../data/syllabusData';
import PiLogoMark from '../components/PiLogoMark';
import MathBlock from '../components/MathBlock';
import MathText from '../components/MathText';
import DiagramBlock from '../components/DiagramBlock';
import KMapBlock from '../components/KMapBlock';

const slugify = (text = '') =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getSubSlug = (sub) => sub?.seo?.slug || slugify(sub?.id || sub?.title || '');

const resolveSelection = ({ embeddedInPortal, initialClassId }) => {
  const fallbackClass = SYLLABUS.find((c) => c.topics.length > 0) || SYLLABUS[0];

  // When embedded inside Student Portal, prefer the student's enrolled classId
  if (embeddedInPortal) {
    const matched =
      (initialClassId &&
        SYLLABUS.find((c) => c.id === initialClassId && c.topics.length > 0)) ||
      (initialClassId && SYLLABUS.find((c) => c.id === initialClassId)) ||
      fallbackClass;
    const firstTopic = matched?.topics?.[0] || null;
    return {
      cls: matched,
      topic: firstTopic,
      sub: firstTopic?.subtopics?.[0] || null,
    };
  }

  // Standalone SEO URL mode: /notes/<classId>/<subtopicSlug>/
  if (typeof window !== 'undefined') {
    const parts = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/');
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
          sub: firstTopic?.subtopics?.[0] || null,
        };
      }
    }
  }

  const firstTopic = fallbackClass?.topics?.[0] || null;
  return {
    cls: fallbackClass,
    topic: firstTopic,
    sub: firstTopic?.subtopics?.[0] || null,
  };
};

const NotesPage = ({
  onBackHome,
  embeddedInPortal = false,
  initialClassId = null,
  onNavigatePortalTab = null,
}) => {
  const initial = useMemo(
    () => resolveSelection({ embeddedInPortal, initialClassId }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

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

  // If Admin switches "Preview Class" in PortalPage while Notes tab is open, sync class smoothly
  useEffect(() => {
    if (!embeddedInPortal || !initialClassId) return;
    const targetCls = SYLLABUS.find((c) => c.id === initialClassId);
    if (!targetCls) return;
    setSelectedClassId(targetCls.id);
    const firstTopic = targetCls.topics?.[0] || null;
    setSelectedTopicId(firstTopic?.id || null);
    setSelectedSubtopicId(firstTopic?.subtopics?.[0]?.id || null);
    setExpandedTopics(firstTopic ? { [firstTopic.id]: true } : {});
    setTopicFilter('');
    setRevealedAnswers({});
  }, [embeddedInPortal, initialClassId]);

  const currentClass = SYLLABUS.find((c) => c.id === selectedClassId) || SYLLABUS[0];
  const activeTopic = currentClass.topics.find((t) => t.id === selectedTopicId) || null;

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
    (item) => item.topicId === selectedTopicId && item.subtopic.id === selectedSubtopicId
  );

  const activeEntry = currentFlatIndex >= 0 ? flatSubtopics[currentFlatIndex] : null;
  const prevEntry = currentFlatIndex > 0 ? flatSubtopics[currentFlatIndex - 1] : null;
  const nextEntry =
    currentFlatIndex >= 0 && currentFlatIndex < flatSubtopics.length - 1
      ? flatSubtopics[currentFlatIndex + 1]
      : null;

  // Standalone SEO URL & meta sync ONLY when NOT embedded in Student Portal.
  // Uses replaceState so clicking through multiple notes never traps the browser Back button!
  useEffect(() => {
    if (embeddedInPortal || !activeEntry || typeof window === 'undefined') return;
    const sub = activeEntry.subtopic;
    const targetPath = `/notes/${selectedClassId}/${getSubSlug(sub)}/`;
    if (window.location.pathname !== targetPath) {
      window.history.replaceState({}, '', targetPath);
    }
    const nextTitle =
      sub.seo?.title ||
      `${sub.title} — ${currentClass.label} (${currentClass.board}) | Pi & Pixels`;
    document.title = nextTitle;

    if (sub.seo?.description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', sub.seo.description);
    }
  }, [embeddedInPortal, selectedClassId, activeEntry, currentClass]);

  const handleClassChange = (cls) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;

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

    if (isMobile && cls.topics.length > 0) {
      setSidebarOpen(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleGoToPortalStandalone = () => {
    if (onNavigatePortalTab) {
      onNavigatePortalTab('dashboard');
      return;
    }
    window.history.pushState({}, '', '/#/portal');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-3.5 border-b border-gray-200 bg-gray-50/80 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
              {currentClass.label} Syllabus
            </p>
            <p className="text-[11px] font-semibold text-gray-500">
              {currentClass.board} • {currentClass.topics.length} Chapters
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-gray-900"
            aria-label="Close chapters drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="h-3.5 w-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            placeholder="Filter chapters or topics..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
        {filteredTopics.length === 0 ? (
          <p className="text-xs text-gray-500 text-center py-6">
            No matching topics in {currentClass.label}.
          </p>
        ) : (
          filteredTopics.map((topic) => {
            const isExpanded = Boolean(expandedTopics[topic.id] || topicFilter.trim());
            const isTopicSelected = topic.id === selectedTopicId;

            return (
              <div
                key={topic.id}
                className={`rounded-xl border transition-colors ${
                  isTopicSelected
                    ? 'border-blue-200 bg-blue-50/40'
                    : 'border-gray-100 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left"
                >
                  <span className="text-xs font-extrabold text-gray-800 leading-snug">
                    {topic.title}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-2 pb-2 space-y-1">
                    {topic.subtopics.map((sub) => {
                      const active =
                        topic.id === selectedTopicId && sub.id === selectedSubtopicId;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleSelectSubtopic(topic.id, sub.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-blue-700 text-white shadow-xs'
                              : 'text-gray-600 hover:bg-blue-50 hover:text-blue-900'
                          }`}
                        >
                          {sub.title}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div
      className={
        embeddedInPortal
          ? 'w-full text-gray-900 font-sans space-y-4'
          : 'min-h-screen bg-slate-50 text-gray-900 font-sans flex flex-col'
      }
    >
      {/* Standalone Top Header (hidden when embedded inside PortalPage) */}
      {!embeddedInPortal && (
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-2.5 text-left min-w-0"
            >
              <div className="bg-blue-700 p-1.5 rounded-lg shrink-0">
                <PiLogoMark className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-extrabold text-sm sm:text-base text-blue-950 leading-none truncate">
                  Pi &amp; Pixels <span className="text-blue-600">Study Hub</span>
                </p>
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mt-0.5 hidden sm:block">
                  Structured Computer Science Notes
                </p>
              </div>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleGoToPortalStandalone}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-sky-300" />
                <span>Student Portal</span>
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs sm:text-sm font-bold transition-colors"
              >
                <Home className="h-3.5 w-3.5 text-blue-700" />
                <span className="hidden sm:inline">Website</span>
              </button>
            </div>
          </div>

          {/* Standalone Class Switcher Bar */}
          <div className="border-t border-gray-100 bg-slate-50/90">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-1.5">
                {SYLLABUS.map((cls) => {
                  const active = cls.id === selectedClassId;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => handleClassChange(cls)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-blue-700 text-white shadow-xs'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-800'
                      }`}
                    >
                      {cls.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-xs font-extrabold"
              >
                <List className="h-3.5 w-3.5" />
                Chapters ({currentClass.topics.length})
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Embedded Portal Navigation & Class Bar */}
      {embeddedInPortal && (
        <div className="bg-white rounded-2xl border border-gray-200 p-3.5 sm:p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onNavigatePortalTab ? onNavigatePortalTab('dashboard') : onBackHome?.()
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-sky-300" />
                <LayoutDashboard className="h-3.5 w-3.5 text-sky-300" />
                <span>Back to Dashboard</span>
              </button>

              {onNavigatePortalTab && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigatePortalTab('practice')}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-bold transition-colors"
                  >
                    <CheckSquare className="h-3.5 w-3.5" /> Practice MCQs
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePortalTab('logic-lab')}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold transition-colors"
                  >
                    <Cpu className="h-3.5 w-3.5" /> Logic Gate Lab
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-extrabold"
            >
              <List className="h-3.5 w-3.5" />
              Chapters ({currentClass.topics.length})
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-gray-100">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mr-1 shrink-0">
              Class:
            </span>
            {SYLLABUS.map((cls) => {
              const active = cls.id === selectedClassId;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => handleClassChange(cls)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'bg-gray-50 border border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-800'
                  }`}
                >
                  {cls.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Syllabus Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <div className="relative z-10 w-80 max-w-[86vw] bg-white h-full shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Layout: Sidebar + Content Reader */}
      <div
        className={
          embeddedInPortal
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start'
            : 'max-w-7xl w-full mx-auto flex-1 px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        {/* Desktop Left Syllabus Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden max-h-[calc(100vh-6.5rem)]">
          {sidebarContent}
        </aside>

        {/* Main Reader Column */}
        <main className="lg:col-span-9 min-w-0 space-y-4">
          {/* Mobile Quick Subtopic Pills ("In This Chapter") */}
          {activeTopic && activeTopic.subtopics.length > 1 && (
            <div className="lg:hidden bg-white rounded-2xl border border-gray-200 p-3 shadow-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-800 truncate">
                  In This Chapter: {activeTopic.title}
                </p>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="text-[11px] font-bold text-blue-700 shrink-0"
                >
                  All Chapters ▾
                </button>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {activeTopic.subtopics.map((sub) => {
                  const active = sub.id === selectedSubtopicId;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelectSubtopic(activeTopic.id, sub.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-blue-700 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-blue-50'
                      }`}
                    >
                      {sub.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!activeEntry ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center space-y-2 shadow-sm">
              <BookOpen className="h-10 w-10 text-blue-300 mx-auto" />
              <h2 className="text-lg font-extrabold text-gray-900">
                {currentClass.label} Notes Coming Soon
              </h2>
              <p className="text-sm text-gray-500">
                Select another class tab above to explore published chapters and study materials.
              </p>
            </div>
          ) : (
            <article className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Subtopic Header */}
              <div className="px-5 sm:px-8 py-6 bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 text-white space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-sky-200">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15">
                    {currentClass.label} ({currentClass.board})
                  </span>
                  <span>•</span>
                  <span className="truncate">{activeEntry.topicTitle}</span>
                  {activeEntry.subtopic.readTime && (
                    <>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {activeEntry.subtopic.readTime}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                  <MathText text={activeEntry.subtopic.seo?.h1 || activeEntry.subtopic.title} />
                </h1>
              </div>

              {/* Content Blocks */}
              <div className="p-5 sm:p-8 space-y-7">
                {(activeEntry.subtopic.blocks || []).map((block, bIdx) => {
                  const codeText =
                    typeof block.code === 'string'
                      ? block.code
                      : block.code && typeof block.code === 'object'
                      ? block.code.content || block.code.code || ''
                      : '';
                  const codeTitle =
                    block.codeTitle ||
                    (block.code && typeof block.code === 'object' ? block.code.title : null);
                  const codeOutput =
                    block.output ||
                    (block.code && typeof block.code === 'object' ? block.code.output : null);

                  return (
                    <section key={bIdx} className="space-y-3.5">
                      {block.heading && (
                        <h2 className="text-lg sm:text-xl font-extrabold text-blue-950 border-l-4 border-blue-600 pl-3">
                          <MathText text={block.heading} />
                        </h2>
                      )}

                      {block.paragraphs?.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-base text-gray-700 leading-relaxed"
                        >
                          <MathText text={para} />
                        </p>
                      ))}

                      {block.bullets?.length > 0 && (
                        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-gray-700 leading-relaxed">
                          {block.bullets.map((item, i) => (
                            <li key={i}>
                              <MathText text={item} />
                            </li>
                          ))}
                        </ul>
                      )}

                      {block.steps?.length > 0 && (
                        <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-gray-700 leading-relaxed">
                          {block.steps.map((step, i) => (
                            <li key={i}>
                              <MathText text={step} />
                            </li>
                          ))}
                        </ol>
                      )}

                      {block.table && (
                        <div className="overflow-x-auto rounded-xl border border-gray-200 my-3">
                          <table className="min-w-full divide-y divide-gray-200 text-xs sm:text-sm">
                            <thead className="bg-blue-50 text-blue-950">
                              <tr>
                                {(block.table.headers || []).map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3.5 py-2.5 text-left font-extrabold"
                                  >
                                    <MathText text={h} />
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                              {(block.table.rows || []).map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-50/70">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="px-3.5 py-2.5 text-gray-700 align-top"
                                    >
                                      <MathText text={cell} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {block.mathBlocks?.map((m, mIdx) => (
                        <MathBlock key={mIdx} label={m.label} latex={m.latex} />
                      ))}

                      {block.diagram && <DiagramBlock diagram={block.diagram} />}

                      {block.diagrams?.map((diag, dIdx) => (
                        <DiagramBlock key={dIdx} diagram={diag} />
                      ))}

                      {block.kmaps?.map((kmap, kIdx) => (
                        <KMapBlock key={kIdx} kmap={kmap} />
                      ))}

                      {codeText && (
                        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-sm">
                          <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-sky-300 truncate">
                              {codeTitle || 'Code Example'}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(codeText, `code-${bIdx}`)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold"
                            >
                              {copiedKey === `code-${bIdx}` ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" /> Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" /> Copy
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 text-xs sm:text-sm font-mono text-blue-100 overflow-x-auto leading-relaxed">
                            <code>{codeText}</code>
                          </pre>
                          {codeOutput && (
                            <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800">
                              <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1">
                                Output
                              </p>
                              <pre className="text-xs font-mono text-emerald-200 whitespace-pre-wrap">
                                {codeOutput}
                              </pre>
                            </div>
                          )}
                        </div>
                      )}

                      {block.callout && (
                        <div
                          className={`rounded-xl border p-4 text-xs sm:text-sm leading-relaxed flex items-start gap-3 ${
                            block.callout.type === 'warning'
                              ? 'bg-amber-50 border-amber-200 text-amber-950'
                              : 'bg-blue-50 border-blue-200 text-blue-950'
                          }`}
                        >
                          {block.callout.type === 'warning' ? (
                            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                          ) : (
                            <Lightbulb className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                          )}
                          <div>
                            {block.callout.title && (
                              <p className="font-extrabold mb-1">
                                <MathText text={block.callout.title} />
                              </p>
                            )}
                            <p>
                              <MathText text={block.callout.text} />
                            </p>
                          </div>
                        </div>
                      )}

                      {block.qa?.length > 0 && (
                        <div className="space-y-3 pt-1">
                          {block.qa.map((item, qIdx) => {
                            const qaKey = `qa-${bIdx}-${qIdx}`;
                            const isOpen = Boolean(revealedAnswers[qaKey]);
                            return (
                              <div
                                key={qaKey}
                                className="rounded-xl border border-gray-200 bg-slate-50/70 overflow-hidden"
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleAnswer(qaKey)}
                                  className="w-full px-4 py-3.5 text-left flex items-start justify-between gap-3 hover:bg-blue-50/50 transition-colors"
                                >
                                  <span className="text-xs sm:text-sm font-bold text-gray-900 flex items-start gap-2">
                                    <HelpCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                                    <span>
                                      <MathText text={item.question} />
                                    </span>
                                  </span>
                                  <span className="shrink-0 text-[11px] font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg">
                                    {isOpen ? 'Hide Answer' : 'Show Answer'}
                                  </span>
                                </button>

                                {isOpen && (
                                  <div className="px-4 pb-4 pt-3 border-t border-gray-200 bg-white space-y-3">
                                    {item.answer && (
                                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        <MathText text={item.answer} />
                                      </p>
                                    )}
                                    {item.math && (
                                      <MathBlock
                                        label={item.mathLabel || 'Formula / Derivation'}
                                        latex={item.math}
                                      />
                                    )}
                                    {item.diagram && <DiagramBlock diagram={item.diagram} />}
                                    {item.kmap && <KMapBlock kmap={item.kmap} />}
                                    {item.code && (
                                      <pre className="p-3.5 rounded-xl bg-slate-950 text-blue-100 font-mono text-xs overflow-x-auto leading-relaxed">
                                        <code>{item.code}</code>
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
                  );
                })}
              </div>

              {/* Footer Prev / Next & Return to Portal Bar */}
              <div className="px-5 sm:px-8 py-4 bg-slate-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={!prevEntry}
                  onClick={() =>
                    prevEntry &&
                    handleSelectSubtopic(prevEntry.topicId, prevEntry.subtopic.id)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-blue-50 hover:border-blue-300 text-xs sm:text-sm font-bold text-gray-800 disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="truncate max-w-[160px] sm:max-w-xs">
                    {prevEntry ? prevEntry.subtopic.title : 'Start of Syllabus'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!nextEntry}
                  onClick={() =>
                    nextEntry &&
                    handleSelectSubtopic(nextEntry.topicId, nextEntry.subtopic.id)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold disabled:opacity-40"
                >
                  <span className="truncate max-w-[160px] sm:max-w-xs">
                    {nextEntry ? nextEntry.subtopic.title : 'End of Syllabus'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          )}
        </main>
      </div>
    </div>
  );
};

export default NotesPage;
