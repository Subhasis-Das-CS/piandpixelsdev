import React, { useState, useMemo, useEffect } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  PORTAL_CLASSES,
  getAvatarById,
  getTopicsForClass,
  computeStudentMetrics,
} from '../../../data/portalConfig';
import { mergeStaticAndCloudTopics } from '../../../utils/practiceMcqSync';
import {
  BarChart3,
  Video,
  Users,
  Trophy,
  Target,
  AlertTriangle,
  Search,
  Download,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Bookmark,
  Clock,
  Flame,
  PlayCircle,
  BookOpen,
} from 'lucide-react';

const ZONE_COLORS = {
  strong: '#10b981',
  moderate: '#f59e0b',
  weak: '#f43f5e',
};

const getZoneBadgeStyle = (zone) => {
  if (zone === 'strong') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (zone === 'moderate') return 'bg-amber-50 text-amber-800 border-amber-200';
  if (zone === 'weak') return 'bg-rose-50 text-rose-700 border-rose-200';
  return 'bg-gray-100 text-gray-500 border-gray-200';
};

const formatDateTime = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(iso);
  }
};

const AdminPracticeAnalytics = ({
  students,
  progressMap,
  cloudPracticeTopics = [],
  videoViews = [],
  contents = [],
  focusedStudentId = null,
  onClearFocus,
}) => {
  const [viewMode, setViewMode] = useState('practice'); // 'practice' | 'videos'

  // Pick a sensible default class (class-10 if students exist there, else first class with students)
  const defaultClass = useMemo(() => {
    if (students.some((s) => s.classId === 'class-10')) return 'class-10';
    const firstWithStudents = PORTAL_CLASSES.find((c) =>
      students.some((s) => s.classId === c.id)
    );
    return firstWithStudents ? firstWithStudents.id : 'all';
  }, [students]);

  const [classFilter, setClassFilter] = useState(defaultClass);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'completed' | 'has-weak' | 'inactive'
  const [weakTopicFilter, setWeakTopicFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent'); // 'recent' | 'first-try-desc' | 'first-try-asc' | 'solved-desc' | 'name-asc'

  const [expandedIds, setExpandedIds] = useState({});
  const [studentDetailTab, setStudentDetailTab] = useState({}); // { [uid]: 'topics' | 'questions' | 'activity' }
  const [questionFilterByStudent, setQuestionFilterByStudent] = useState({}); // { [uid]: 'wrong' | 'first-miss' | 'bookmarked' | 'all' }

  // Sync when admin clicks "Inspect Analytics" from Student Directory
  useEffect(() => {
    if (!focusedStudentId) return;
    const target = students.find((s) => s.id === focusedStudentId);
    if (target) {
      setViewMode('practice');
      setClassFilter(target.classId || 'all');
      setSearchQuery(target.name || '');
      setStatusFilter('all');
      setWeakTopicFilter('all');
      setExpandedIds((prev) => ({ ...prev, [target.id]: true }));
      if (onClearFocus) onClearFocus();
    }
  }, [focusedStudentId, students, onClearFocus]);

  const getClassLabel = (cid) =>
    cid === 'all'
      ? 'All Classes'
      : PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  // Enrich every student with live computed topic metrics (static + cloud MCQ banks)
  const enrichedStudents = useMemo(() => {
    return students.map((s) => {
      const prog = progressMap[s.id] || {};
      const answersMap = prog.answers || prog.answersMap || {};
      const bookmarksMap = prog.bookmarks || {};
      const activityLog = Array.isArray(prog.activityLog) ? prog.activityLog : [];

      const staticTopics = getTopicsForClass(s.classId);
      const boardTopics = mergeStaticAndCloudTopics(
        staticTopics,
        cloudPracticeTopics,
        s.classId,
        s.board || '',
        { ignoreBoardFilter: !s.board }
      );
      const allClassTopics = mergeStaticAndCloudTopics(
        staticTopics,
        cloudPracticeTopics,
        s.classId,
        s.board || '',
        { ignoreBoardFilter: true }
      );

      // Keep student's board chapters + any other chapter in their class they have already attempted
      const includedIds = new Set(boardTopics.map((t) => t.id));
      const extraAttemptedTopics = allClassTopics.filter(
        (t) =>
          !includedIds.has(t.id) &&
          (t.questions || []).some((q) => {
            const ans = answersMap[q.id];
            return ans && ans.selected !== null && ans.selected !== undefined;
          })
      );
      const topics = [...boardTopics, ...extraAttemptedTopics];

      const metrics = computeStudentMetrics(topics, answersMap, s.streak || 1);

      const allCompleted =
        metrics.totalQuestions > 0 && metrics.totalAnswered === metrics.totalQuestions;

      const lastActiveAt =
        prog.lastUpdatedAt ||
        prog.updatedAt ||
        activityLog[0]?.at ||
        activityLog[0]?.timestamp ||
        activityLog[0]?.date ||
        s.lastActiveAt ||
        s.createdAt ||
        '';

      return {
        ...s,
        topics,
        answersMap,
        bookmarksMap,
        activityLog,
        metrics,
        allCompleted,
        lastActiveAt,
      };
    });
  }, [students, progressMap, cloudPracticeTopics]);

  // Students inside currently selected class filter
  const classStudents = useMemo(() => {
    if (classFilter === 'all') return enrichedStudents;
    return enrichedStudents.filter((s) => s.classId === classFilter);
  }, [enrichedStudents, classFilter]);

  const selectedClassTopics = useMemo(() => {
    if (classFilter === 'all') return [];
    return mergeStaticAndCloudTopics(
      getTopicsForClass(classFilter),
      cloudPracticeTopics,
      classFilter,
      '',
      { ignoreBoardFilter: true }
    );
  }, [classFilter, cloudPracticeTopics]);

  // Batch-wide KPI & chart insights
  const batchInsights = useMemo(() => {
    const totalStudents = classStudents.length;
    const activeStudents = classStudents.filter((s) => s.metrics.totalAnswered > 0);
    const completedCount = classStudents.filter((s) => s.allCompleted).length;

    const avgAccuracy =
      activeStudents.length > 0
        ? Math.round(
            activeStudents.reduce((sum, s) => sum + s.metrics.overallPercent, 0) /
              activeStudents.length
          )
        : 0;

    const avgFirstTry =
      activeStudents.length > 0
        ? Math.round(
            activeStudents.reduce((sum, s) => sum + s.metrics.firstTryPercent, 0) /
              activeStudents.length
          )
        : 0;

    // Zone counts across all attempted student-topic pairs
    let totalStrong = 0;
    let totalModerate = 0;
    let totalWeak = 0;
    classStudents.forEach((s) => {
      totalStrong += s.metrics.strongZones.length;
      totalModerate += s.metrics.moderateZones.length;
      totalWeak += s.metrics.weakZones.length;
    });

    const zonePieData = [
      { name: 'Strong (80%+)', value: totalStrong, key: 'strong' },
      { name: 'Moderate (60–79%)', value: totalModerate, key: 'moderate' },
      { name: 'Weak (<60%)', value: totalWeak, key: 'weak' },
    ].filter((d) => d.value > 0);

    // Per-topic aggregates (when a specific class is selected)
    const topicAggregates = selectedClassTopics.map((topic) => {
      let attemptedBy = 0;
      let accSum = 0;
      let firstTrySum = 0;
      let weakCount = 0;
      let strongCount = 0;
      let solvedSum = 0;

      classStudents.forEach((s) => {
        const ts = s.metrics.topicStats.find((t) => t.id === topic.id);
        if (ts && ts.answered > 0) {
          attemptedBy++;
          accSum += ts.accuracy;
          firstTrySum += ts.firstTryAccuracy;
          solvedSum += ts.answered;
          if (ts.zone === 'weak') weakCount++;
          if (ts.zone === 'strong') strongCount++;
        }
      });

      return {
        id: topic.id,
        title: topic.title,
        shortTitle:
          (topic.shortTitle || topic.title).length > 16
            ? `${(topic.shortTitle || topic.title).slice(0, 15)}…`
            : topic.shortTitle || topic.title,
        totalQuestions: (topic.questions || []).length,
        attemptedBy,
        avgAccuracy: attemptedBy > 0 ? Math.round(accSum / attemptedBy) : 0,
        avgFirstTry: attemptedBy > 0 ? Math.round(firstTrySum / attemptedBy) : 0,
        avgSolved: attemptedBy > 0 ? Math.round(solvedSum / attemptedBy) : 0,
        weakCount,
        strongCount,
      };
    });

    // Class-by-class comparison (when "All Classes" is selected)
    const classComparisonData = PORTAL_CLASSES.map((cls) => {
      const list = enrichedStudents.filter(
        (s) => s.classId === cls.id && s.metrics.totalAnswered > 0
      );
      return {
        shortTitle: cls.label,
        avgAccuracy:
          list.length > 0
            ? Math.round(
                list.reduce((sum, s) => sum + s.metrics.overallPercent, 0) / list.length
              )
            : 0,
        avgFirstTry:
          list.length > 0
            ? Math.round(
                list.reduce((sum, s) => sum + s.metrics.firstTryPercent, 0) / list.length
              )
            : 0,
        students: list.length,
      };
    }).filter((c) => c.students > 0);

    const attemptedTopics = topicAggregates.filter((t) => t.attemptedBy > 0);
    const toughestTopic =
      attemptedTopics.length > 0
        ? [...attemptedTopics].sort((a, b) => {
            if (b.weakCount !== a.weakCount) return b.weakCount - a.weakCount;
            return a.avgFirstTry - b.avgFirstTry;
          })[0]
        : null;

    return {
      totalStudents,
      activeCount: activeStudents.length,
      completedCount,
      avgAccuracy,
      avgFirstTry,
      zonePieData,
      topicAggregates,
      classComparisonData,
      toughestTopic,
    };
  }, [classStudents, selectedClassTopics, enrichedStudents]);

  // Filtered & sorted student list
  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = classStudents.filter((s) => {
      if (
        q &&
        !(s.name || '').toLowerCase().includes(q) &&
        !(s.email || '').toLowerCase().includes(q) &&
        !(s.phone || '').includes(q)
      ) {
        return false;
      }
      if (statusFilter === 'active' && s.metrics.totalAnswered === 0) return false;
      if (statusFilter === 'inactive' && s.metrics.totalAnswered > 0) return false;
      if (statusFilter === 'completed' && !s.allCompleted) return false;
      if (statusFilter === 'has-weak' && s.metrics.weakZones.length === 0) return false;
      if (weakTopicFilter !== 'all') {
        const ts = s.metrics.topicStats.find((t) => t.id === weakTopicFilter);
        if (!ts || ts.zone !== 'weak') return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'first-try-desc') {
        return b.metrics.firstTryPercent - a.metrics.firstTryPercent;
      }
      if (sortBy === 'first-try-asc') {
        return a.metrics.firstTryPercent - b.metrics.firstTryPercent;
      }
      if (sortBy === 'solved-desc') {
        return b.metrics.totalAnswered - a.metrics.totalAnswered;
      }
      if (sortBy === 'name-asc') {
        return (a.name || '').localeCompare(b.name || '');
      }
      return (b.lastActiveAt || '').localeCompare(a.lastActiveAt || '');
    });
  }, [classStudents, searchQuery, statusFilter, weakTopicFilter, sortBy]);

  const toggleExpand = (uid) => {
    setExpandedIds((prev) => ({ ...prev, [uid]: !prev[uid] }));
  };

  // Detailed CSV Export (includes every static + cloud topic's accuracy & 1st-try %)
  const exportPracticeCsv = () => {
    const baseHeaders = [
      'Student Name',
      'Class',
      'Board',
      'Phone',
      'Solved',
      'Total Qs',
      'Current Accuracy%',
      '1st-Try Accuracy%',
      'Strong Topics',
      'Weak Topics',
      'Last Active',
    ];
    const topicHeaders = selectedClassTopics.flatMap((t) => [
      `${t.shortTitle || t.title} (Solved)`,
      `${t.shortTitle || t.title} (1st-Try%)`,
      `${t.shortTitle || t.title} (Zone)`,
    ]);
    const headers = [...baseHeaders, ...topicHeaders];

    const rows = filteredStudents.map((s) => {
      const base = [
        `"${(s.name || '').replace(/"/g, '""')}"`,
        getClassLabel(s.classId),
        s.board || '',
        `"${s.phone || ''}"`,
        s.metrics.totalAnswered,
        s.metrics.totalQuestions,
        s.metrics.overallPercent,
        s.metrics.firstTryPercent,
        `"${s.metrics.strongZones.map((z) => z.shortTitle).join('; ')}"`,
        `"${s.metrics.weakZones.map((z) => z.shortTitle).join('; ')}"`,
        `"${formatDateTime(s.lastActiveAt)}"`,
      ];
      const topicCols = selectedClassTopics.flatMap((t) => {
        const ts = s.metrics.topicStats.find((x) => x.id === t.id);
        return [ts?.answered || 0, ts?.firstTryAccuracy || 0, ts?.zone || 'unattempted'];
      });
      return [...base, ...topicCols];
    });

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pi-pixels-practice-analytics-${classFilter}-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Build per-question records for a student ("Who Solved What")
  const getStudentQuestionRecords = (student, filter) => {
    const records = [];
    student.topics.forEach((topic) => {
      (topic.questions || []).forEach((q, idx) => {
        const ans = student.answersMap[q.id];
        if (!ans || ans.selected === null || ans.selected === undefined) return;
        const isWrong = ans.isCorrect === false;
        const missedFirst = ans.attempts > 0 && ans.firstCorrect === false;
        const isBookmarked = Boolean(ans.bookmarked || student.bookmarksMap?.[q.id]);

        if (filter === 'wrong' && !isWrong) return;
        if (filter === 'first-miss' && !missedFirst) return;
        if (filter === 'bookmarked' && !isBookmarked) return;

        records.push({
          qId: q.id,
          qNum: q.number || idx + 1,
          topicTitle: topic.shortTitle || topic.title,
          question: q.question,
          options: q.options || [],
          correctIndex: q.correctIndex,
          selected: ans.selected,
          isCorrect: ans.isCorrect,
          firstCorrect: ans.firstCorrect,
          attempts: ans.attempts || 1,
          bookmarked: isBookmarked,
        });
      });
    });
    return records;
  };

  // Video watch analytics aggregation
  const videoAnalytics = useMemo(() => {
    const videoContents = contents.filter((c) => c.type === 'video' || c.youtubeUrl);
    const studentById = {};
    students.forEach((s) => {
      studentById[s.id] = s;
    });

    const perVideo = videoContents.map((v) => {
      const views = videoViews.filter((vw) => vw.contentId === v.id);
      const uniqueViewers = views.length;
      const totalPlays = views.reduce((sum, vw) => sum + (vw.watchCount || 1), 0);
      const completedCount = views.filter((vw) => vw.completed).length;
      return {
        ...v,
        views: views.map((vw) => ({
          ...vw,
          studentName: studentById[vw.uid]?.name || vw.studentName || 'Student',
          studentClass: studentById[vw.uid]?.classId || vw.classId || '',
        })),
        uniqueViewers,
        totalPlays,
        completedCount,
      };
    });

    return {
      totalVideos: videoContents.length,
      totalPlays: videoViews.reduce((sum, vw) => sum + (vw.watchCount || 1), 0),
      uniqueViewers: new Set(videoViews.map((vw) => vw.uid)).size,
      perVideo,
    };
  }, [contents, videoViews, students]);

  return (
    <div className="space-y-6">
      {/* Sub-mode Toggle + Class Selector Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-gray-100 p-1 border border-gray-200 self-start">
          <button
            type="button"
            onClick={() => setViewMode('practice')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
              viewMode === 'practice'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" /> Practice MCQ Analytics
          </button>
          <button
            type="button"
            onClick={() => setViewMode('videos')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
              viewMode === 'videos'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Video className="h-3.5 w-3.5" /> Video Watch Analytics ({videoAnalytics.totalPlays})
          </button>
        </div>

        {viewMode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-500">Batch / Class:</span>
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setWeakTopicFilter('all');
              }}
              className="px-3 py-2 rounded-xl border border-blue-200 bg-blue-50/50 text-xs font-extrabold text-blue-950 outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Classes ({students.length} students)</option>
              {PORTAL_CLASSES.map((c) => {
                const count = students.filter((s) => s.classId === c.id).length;
                return (
                  <option key={c.id} value={c.id}>
                    {c.label} ({count} students)
                  </option>
                );
              })}
            </select>
            <button
              type="button"
              onClick={exportPracticeCsv}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5" /> Export Detailed CSV
            </button>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* VIEW A: PRACTICE MCQ DEEP ANALYTICS                                   */}
      {/* ===================================================================== */}
      {viewMode === 'practice' && (
        <>
          {/* 5-Card KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-gray-500 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-blue-600" /> Active Students
              </p>
              <p className="text-2xl font-extrabold text-gray-900 mt-1">
                {batchInsights.activeCount}
                <span className="text-xs font-bold text-gray-400">
                  {' '}
                  / {batchInsights.totalStudents}
                </span>
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5">
                {batchInsights.completedCount} completed 100%
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-gray-500 flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-emerald-600" /> Avg Current Mastery
              </p>
              <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                {batchInsights.avgAccuracy}%
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5">Includes retries</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-gray-500 flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-indigo-600" /> Avg 1st-Try Correct
              </p>
              <p className="text-2xl font-extrabold text-indigo-700 mt-1">
                {batchInsights.avgFirstTry}%
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5">True exam readiness</p>
            </div>

            <div className="col-span-2 bg-rose-50/70 rounded-2xl border border-rose-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-rose-700 flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5" /> #1 Batch Revision Priority
              </p>
              {batchInsights.toughestTopic ? (
                <>
                  <p className="text-base sm:text-lg font-extrabold text-rose-950 mt-1 truncate">
                    {batchInsights.toughestTopic.title}
                  </p>
                  <p className="text-xs font-semibold text-rose-700 mt-0.5">
                    {batchInsights.toughestTopic.weakCount} student(s) in Weak Zone • Avg 1st-Try:{' '}
                    {batchInsights.toughestTopic.avgFirstTry}%
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold text-rose-800 mt-1.5">
                  {classFilter === 'all'
                    ? 'Select a specific class above to pinpoint its #1 weakest chapter.'
                    : 'Not enough attempts yet for this class.'}
                </p>
              )}
            </div>
          </div>

          {/* Visual Charts Row: Topic Mastery vs 1st-Try + Zone Donut */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                    {classFilter === 'all'
                      ? 'Class-by-Class Accuracy vs. First-Try Mastery'
                      : `${getClassLabel(classFilter)} — Topic Mastery vs. First-Try Accuracy`}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Wide gaps between blue (current) and indigo (1st-try) reveal topics where students need multiple retries.
                  </p>
                </div>
              </div>

              {(classFilter === 'all'
                ? batchInsights.classComparisonData
                : batchInsights.topicAggregates
              ).length === 0 ? (
                <div className="h-64 flex items-center justify-center text-xs font-semibold text-gray-400">
                  No MCQ data available for this selection yet.
                </div>
              ) : (
                <div className="h-68 w-full">
                  <ResponsiveContainer width="100%" height={270}>
                    <BarChart
                      data={
                        classFilter === 'all'
                          ? batchInsights.classComparisonData
                          : batchInsights.topicAggregates
                      }
                      margin={{ top: 8, right: 12, left: -16, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="shortTitle"
                        tick={{ fontSize: 11, fill: '#4b5563' }}
                        angle={-18}
                        textAnchor="end"
                        interval={0}
                        height={54}
                      />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#4b5563' }} unit="%" />
                      <Tooltip
                        formatter={(val) => `${val}%`}
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #e5e7eb',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Bar
                        dataKey="avgAccuracy"
                        name="Current Mastery %"
                        fill="#2563eb"
                        radius={[6, 6, 0, 0]}
                      />
                      <Bar
                        dataKey="avgFirstTry"
                        name="1st-Try Accuracy %"
                        fill="#4f46e5"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                  Batch Zone Distribution
                </h3>
                <p className="text-xs text-gray-500">
                  All attempted chapter scores grouped by mastery tier.
                </p>
              </div>

              {batchInsights.zonePieData.length === 0 ? (
                <div className="h-56 flex items-center justify-center text-xs font-semibold text-gray-400">
                  No chapter zones recorded yet.
                </div>
              ) : (
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={batchInsights.zonePieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={82}
                        paddingAngle={3}
                      >
                        {batchInsights.zonePieData.map((entry) => (
                          <Cell key={entry.key} fill={ZONE_COLORS[entry.key]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}

              {classFilter !== 'all' && batchInsights.topicAggregates.length > 0 && (
                <p className="text-[11px] text-gray-500 text-center pt-2 border-t border-gray-100">
                  Click any chapter pill below to filter students struggling in it.
                </p>
              )}
            </div>
          </div>

          {/* Interactive Class-Wide Chapter Health Grid (when a single class is selected) */}
          {classFilter !== 'all' && batchInsights.topicAggregates.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                  Chapter-Wise Mastery Heatmap ({getClassLabel(classFilter)})
                </h3>
                {weakTopicFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setWeakTopicFilter('all')}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    Clear Chapter Filter ×
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {batchInsights.topicAggregates.map((t) => {
                  const isSelected = weakTopicFilter === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        setWeakTopicFilter((prev) => (prev === t.id ? 'all' : t.id))
                      }
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'border-rose-500 bg-rose-50/70 ring-2 ring-rose-200'
                          : 'border-gray-200 bg-gray-50/60 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-extrabold text-gray-900 line-clamp-1">
                          {t.title}
                        </p>
                        <span className="text-[10px] font-bold text-gray-500 shrink-0">
                          {t.attemptedBy} solved
                        </span>
                      </div>

                      <div className="mt-2 h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            t.avgFirstTry >= 80
                              ? 'bg-emerald-500'
                              : t.avgFirstTry >= 60
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${t.avgFirstTry}%` }}
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] font-bold">
                        <span className="text-indigo-700">1st-Try: {t.avgFirstTry}%</span>
                        <span className="text-emerald-700">Strong: {t.strongCount}</span>
                        <span className="text-rose-700">Weak: {t.weakCount}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Student Drill-Down Search / Filter / Sort Bar */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                Individual Student Practice Diagnostics ({filteredStudents.length})
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search student..."
                    className="pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active (1+ Solved)</option>
                  <option value="has-weak">Has Weak Zones</option>
                  <option value="completed">100% Completed</option>
                  <option value="inactive">Not Started (0 Solved)</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
                >
                  <option value="recent">Sort: Most Recent</option>
                  <option value="first-try-desc">Sort: Highest 1st-Try %</option>
                  <option value="first-try-asc">Sort: Lowest 1st-Try %</option>
                  <option value="solved-desc">Sort: Most Solved</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Expandable Student Cards */}
            {filteredStudents.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-500">
                No students match the current filters.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredStudents.map((s) => {
                  const av = getAvatarById(s.avatarId);
                  const isOpen = Boolean(expandedIds[s.id]);
                  const activeInnerTab = studentDetailTab[s.id] || 'topics';
                  const qFilter = questionFilterByStudent[s.id] || 'wrong';
                  const solvedRecords = isOpen
                    ? getStudentQuestionRecords(s, qFilter)
                    : [];

                  return (
                    <div
                      key={s.id}
                      className="rounded-2xl border border-gray-200 bg-gray-50/70 overflow-hidden"
                    >
                      {/* Summary Row */}
                      <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          <span
                            className={`h-10 w-10 rounded-xl bg-gradient-to-br ${av.bg} flex items-center justify-center text-lg shrink-0 shadow-xs`}
                          >
                            {av.emoji}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-extrabold text-gray-900 truncate">
                                {s.name}
                              </p>
                              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold">
                                {getClassLabel(s.classId)}
                              </span>
                              <span className="text-[11px] font-bold text-amber-600 inline-flex items-center gap-0.5">
                                <Flame className="h-3 w-3" /> {s.streak || 1}d
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-500 flex flex-wrap items-center gap-2 mt-0.5">
                              <span>
                                Solved{' '}
                                <strong className="text-gray-800">
                                  {s.metrics.totalAnswered}/{s.metrics.totalQuestions}
                                </strong>
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {formatDateTime(s.lastActiveAt)}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                          <div className="flex items-center gap-1.5 text-xs">
                            <span className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 font-bold text-gray-700">
                              Mastery: <strong className="text-blue-700">{s.metrics.overallPercent}%</strong>
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 font-bold text-indigo-800">
                              1st-Try: <strong>{s.metrics.firstTryPercent}%</strong>
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-[10px] font-extrabold">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {s.metrics.strongZones.length} Strong
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                              {s.metrics.weakZones.length} Weak
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleExpand(s.id)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-1"
                          >
                            {isOpen ? (
                              <>
                                Hide <ChevronUp className="h-3.5 w-3.5" />
                              </>
                            ) : (
                              <>
                                Deep Inspect <ChevronDown className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Expanded 3-Tab Drill-Down */}
                      {isOpen && (
                        <div className="border-t border-gray-200 bg-white p-4 space-y-4">
                          <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 pb-3">
                            {[
                              { id: 'topics', label: `Chapter Breakdown (${s.metrics.topicStats.length})` },
                              {
                                id: 'questions',
                                label: `Who Solved What / Mistakes (${s.metrics.totalAnswered})`,
                              },
                              { id: 'activity', label: `Activity Log (${s.activityLog.length})` },
                            ].map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() =>
                                  setStudentDetailTab((prev) => ({ ...prev, [s.id]: tab.id }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                                  activeInnerTab === tab.id
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          {/* INNER TAB 1: TOPIC BREAKDOWN */}
                          {activeInnerTab === 'topics' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                              {s.metrics.topicStats.length === 0 ? (
                                <p className="text-xs text-gray-500">
                                  No MCQ bank registered for {getClassLabel(s.classId)} yet.
                                </p>
                              ) : (
                                s.metrics.topicStats.map((ts) => (
                                  <div
                                    key={ts.id}
                                    className="p-3 rounded-xl border border-gray-200 bg-gray-50/70 space-y-1.5"
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <p className="text-xs font-extrabold text-gray-900 leading-snug">
                                        {ts.title}
                                      </p>
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border shrink-0 ${getZoneBadgeStyle(
                                          ts.zone
                                        )}`}
                                      >
                                        {ts.zone}
                                      </span>
                                    </div>
                                    <div className="flex items-center justify-between text-[11px] text-gray-600 font-semibold">
                                      <span>
                                        Solved: {ts.answered}/{ts.total}
                                      </span>
                                      <span className="text-emerald-700">✓ {ts.correct}</span>
                                      <span className="text-rose-600">✗ {ts.wrong}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-[11px] font-bold">
                                      <span className="text-blue-700">Mastery: {ts.accuracy}%</span>
                                      <span className="text-indigo-700">
                                        1st-Try: {ts.firstTryAccuracy}%
                                      </span>
                                    </div>
                                    <div className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
                                      <div
                                        className="h-full bg-blue-600 rounded-full"
                                        style={{
                                          width: `${
                                            ts.total > 0
                                              ? Math.round((ts.answered / ts.total) * 100)
                                              : 0
                                          }%`,
                                        }}
                                      />
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          )}

                          {/* INNER TAB 2: EXACT QUESTIONS SOLVED & MISTAKE BANK */}
                          {activeInnerTab === 'questions' && (
                            <div className="space-y-3">
                              <div className="flex flex-wrap items-center gap-2">
                                {[
                                  { id: 'wrong', label: 'Currently Wrong (Mistake Bank)' },
                                  { id: 'first-miss', label: 'Missed on 1st Try' },
                                  { id: 'bookmarked', label: 'Bookmarked' },
                                  { id: 'all', label: 'All Solved Questions' },
                                ].map((f) => (
                                  <button
                                    key={f.id}
                                    type="button"
                                    onClick={() =>
                                      setQuestionFilterByStudent((prev) => ({
                                        ...prev,
                                        [s.id]: f.id,
                                      }))
                                    }
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                                      qFilter === f.id
                                        ? 'bg-blue-700 text-white border-blue-700'
                                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                                    }`}
                                  >
                                    {f.label}
                                  </button>
                                ))}
                              </div>

                              {solvedRecords.length === 0 ? (
                                <p className="text-xs text-gray-500 py-4 text-center bg-gray-50 rounded-xl border border-gray-100">
                                  No questions found in this filter for {s.name}.
                                </p>
                              ) : (
                                <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                                  {solvedRecords.map((rec) => (
                                    <div
                                      key={rec.qId}
                                      className="p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs space-y-1"
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="font-extrabold text-blue-900">
                                          [{rec.qId}] {rec.topicTitle} • Q{rec.qNum}
                                        </span>
                                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold">
                                          {rec.bookmarked && (
                                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 inline-flex items-center gap-0.5">
                                              <Bookmark className="h-2.5 w-2.5" /> Saved
                                            </span>
                                          )}
                                          <span
                                            className={`px-2 py-0.5 rounded-full ${
                                              rec.firstCorrect
                                                ? 'bg-emerald-100 text-emerald-800'
                                                : 'bg-amber-100 text-amber-900'
                                            }`}
                                          >
                                            1st Try: {rec.firstCorrect ? 'Right' : 'Missed'} ({rec.attempts}x)
                                          </span>
                                          {rec.isCorrect ? (
                                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                          ) : (
                                            <XCircle className="h-4 w-4 text-rose-600" />
                                          )}
                                        </div>
                                      </div>
                                      <p className="text-gray-800 font-medium line-clamp-2 whitespace-pre-line">
                                        {rec.question}
                                      </p>
                                      <div className="flex flex-wrap gap-3 text-[11px] pt-1">
                                        <span
                                          className={
                                            rec.isCorrect
                                              ? 'text-emerald-700 font-bold'
                                              : 'text-rose-700 font-bold'
                                          }
                                        >
                                          Picked: {rec.options[rec.selected] || `Option ${rec.selected + 1}`}
                                        </span>
                                        {!rec.isCorrect && (
                                          <span className="text-emerald-700 font-bold">
                                            Correct: {rec.options[rec.correctIndex]}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* INNER TAB 3: ACTIVITY LOG */}
                          {activeInnerTab === 'activity' && (
                            <div>
                              {s.activityLog.length === 0 ? (
                                <p className="text-xs text-gray-500 py-4 text-center bg-gray-50 rounded-xl">
                                  No recent activity logs recorded yet.
                                </p>
                              ) : (
                                <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 border border-gray-200 rounded-xl">
                                  {s.activityLog.slice(0, 30).map((log, idx) => (
                                    <div
                                      key={idx}
                                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs bg-white"
                                    >
                                      <span className="text-gray-800 font-medium">
                                        {log.text || log.action || log.topic || 'Practiced MCQs'}
                                      </span>
                                      <span className="text-[11px] text-gray-400 shrink-0">
                                        {formatDateTime(log.at || log.timestamp || log.date)}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* ===================================================================== */}
      {/* VIEW B: VIDEO WATCH ANALYTICS (READY FOR PHASE 3 TRACKING)            */}
      {/* ===================================================================== */}
      {viewMode === 'videos' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-gray-500">Published Videos</p>
              <p className="text-2xl font-extrabold text-gray-900 mt-1">
                {videoAnalytics.totalVideos}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-gray-500">Total Watch Sessions</p>
              <p className="text-2xl font-extrabold text-blue-700 mt-1">
                {videoAnalytics.totalPlays}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase text-gray-500">Unique Student Viewers</p>
              <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                {videoAnalytics.uniqueViewers}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-gray-900 flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-rose-600" /> Lesson-by-Lesson Watch Activity
            </h3>

            {videoAnalytics.perVideo.length === 0 ? (
              <div className="py-10 text-center space-y-1.5">
                <BookOpen className="h-10 w-10 text-gray-300 mx-auto" />
                <p className="text-sm font-bold text-gray-700">No video lessons published yet</p>
                <p className="text-xs text-gray-500">
                  Publish YouTube lessons in the Content &amp; Videos tab — student watch counts and viewer logs will populate here automatically once Phase 3 watch tracking is live.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {videoAnalytics.perVideo.map((v) => (
                  <div
                    key={v.id}
                    className="p-4 rounded-xl border border-gray-200 bg-gray-50 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold text-gray-900">{v.title}</p>
                        <p className="text-xs text-gray-500">
                          {getClassLabel(v.classId)} {v.topicTag ? `• ${v.topicTag}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                          {v.uniqueViewers} viewer(s)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {v.totalPlays} play(s)
                        </span>
                      </div>
                    </div>

                    {v.views.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {v.views.map((vw, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-[11px] font-semibold text-gray-700"
                          >
                            {vw.studentName} ({vw.watchCount || 1}x)
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-gray-400">No student views logged yet.</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPracticeAnalytics;