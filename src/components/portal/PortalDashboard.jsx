import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import {
  CheckCircle2,
  XCircle,
  Flame,
  Trophy,
  Target,
  BookOpen,
  AlertTriangle,
  ArrowRight,
  Clock,
  Sparkles,
  Printer,
  TrendingUp,
} from 'lucide-react';
import { getAvatarById, BADGE_DEFINITIONS } from '../../data/portalConfig';

const ZONE_COLORS = {
  Strong: '#10b981',
  Moderate: '#f59e0b',
  Weak: '#f43f5e',
  Unattempted: '#cbd5e1',
};

const formatRelativeTime = (iso) => {
  if (!iso) return '';
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

const PortalDashboard = ({
  profile,
  classLabel,
  metrics,
  activityLog,
  onOpenPractice,
  onOpenMistakes,
  onOpenNotes,
  onOpenProfile,
}) => {
  const avatar = getAvatarById(profile.avatarId);
  const remainingCount = Math.max(0, metrics.totalQuestions - metrics.totalAnswered);
  const completionPct =
    metrics.totalQuestions > 0
      ? Math.round((metrics.totalAnswered / metrics.totalQuestions) * 100)
      : 0;

  // 1. Topic Mastery Bar Chart Data
  const topicBarData = useMemo(
    () =>
      metrics.topicStats.map((t, idx) => ({
        name: t.shortTitle?.length > 14 ? `T${idx + 1}: ${t.shortTitle.slice(0, 12)}…` : t.shortTitle || `Topic ${idx + 1}`,
        fullTitle: t.title,
        Accuracy: t.accuracy,
        '1st-Try': t.firstTryAccuracy,
        solved: `${t.answered}/${t.total}`,
      })),
    [metrics.topicStats]
  );

  // 2. Mastery Zone Donut Data
  const zonePieData = useMemo(() => {
    const unattempted = metrics.topicStats.filter((t) => t.zone === 'unattempted').length;
    return [
      { name: 'Strong', value: metrics.strongZones.length },
      { name: 'Moderate', value: metrics.moderateZones.length },
      { name: 'Weak', value: metrics.weakZones.length },
      { name: 'Unattempted', value: unattempted },
    ].filter((d) => d.value > 0);
  }, [metrics]);

  // 3. 7-Day Activity Trend Data derived from activityLog
  const sevenDayData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const isoDay = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-IN', { weekday: 'short' });
      const dayLogs = activityLog.filter((item) => item.at?.startsWith(isoDay));
      const correct = dayLogs.filter((l) => l.type === 'correct').length;
      const total = dayLogs.length;
      days.push({
        day: label,
        Solved: total,
        Correct: correct,
      });
    }
    return days;
  }, [activityLog]);

  // Focus Topics: Weakest or unfinished topics first
  const priorityTopics = useMemo(() => {
    return [...metrics.topicStats]
      .sort((a, b) => {
        if (a.zone === 'weak' && b.zone !== 'weak') return -1;
        if (b.zone === 'weak' && a.zone !== 'weak') return 1;
        return a.accuracy - b.accuracy;
      })
      .slice(0, 4);
  }, [metrics.topicStats]);

  const unlockedBadgeObjs = BADGE_DEFINITIONS.filter((b) =>
    metrics.unlockedBadges.includes(b.id)
  );

  return (
    <div className="space-y-6">
      {/* Top Welcome & Level Progress Hero */}
      <section className="rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <button
              type="button"
              onClick={onOpenProfile}
              className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${avatar.bg} flex items-center justify-center text-3xl shadow-lg border-2 border-white/25 shrink-0 hover:scale-105 transition-transform`}
              title="Edit Profile & Avatar"
            >
              {avatar.emoji}
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-sky-200 text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="h-3 w-3" /> {classLabel} • {profile.board}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[11px] font-bold">
                  <Trophy className="h-3 w-3" /> Lv.{metrics.levelInfo.level} {metrics.levelInfo.title}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1.5 tracking-tight">
                Welcome back, {profile.name.split(' ')[0]}!
              </h2>
              <p className="text-xs sm:text-sm text-blue-200 mt-1">
                {metrics.levelInfo.nextLevel
                  ? `${metrics.levelInfo.nextLevel.minXp - metrics.xp} XP to reach Level ${metrics.levelInfo.nextLevel.level} (${metrics.levelInfo.nextLevel.title})`
                  : 'Maximum Level Reached — Bytecode Grandmaster!'}
              </p>
              {/* XP Progress Bar */}
              <div className="mt-3 max-w-md">
                <div className="flex justify-between text-[11px] font-bold text-sky-200 mb-1">
                  <span>{metrics.xp} XP</span>
                  <span>{metrics.levelInfo.progressPct}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-500"
                    style={{ width: `${metrics.levelInfo.progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenPractice}
              className="px-4 py-2.5 rounded-xl bg-white text-blue-950 hover:bg-blue-50 font-extrabold text-xs sm:text-sm shadow-sm inline-flex items-center gap-1.5 transition-colors"
            >
              Resume Practice <ArrowRight className="h-4 w-4" />
            </button>
            {metrics.totalWrong > 0 && (
              <button
                type="button"
                onClick={onOpenMistakes}
                className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-300/40 text-rose-100 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <AlertTriangle className="h-4 w-4" /> Fix Mistakes ({metrics.totalWrong})
              </button>
            )}
            <button
              type="button"
              onClick={onOpenNotes}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="h-4 w-4" /> Study Hub
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-blue-100 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors print:hidden"
              title="Print / Save Progress Report Card as PDF"
            >
              <Printer className="h-4 w-4" /> Report PDF
            </button>
          </div>
        </div>
      </section>

      {/* 4-Card KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500">
            <span>Progress</span>
            <Target className="h-4 w-4 text-blue-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
            {metrics.totalAnswered}
            <span className="text-sm font-semibold text-gray-400">/{metrics.totalQuestions}</span>
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {completionPct}% done • <span className="font-bold text-blue-700">{remainingCount} left</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500">
            <span>Overall Accuracy</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-2">
            {metrics.overallPercent}%
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {metrics.totalCorrect} correct • {metrics.totalWrong} wrong
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500">
            <span>1st-Try Accuracy</span>
            <TrendingUp className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-indigo-700 mt-2">
            {metrics.firstTryPercent}%
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Used for Community Rank List
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500">
            <span>Study Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-2">
            {profile.streak || 1} {profile.streak === 1 ? 'Day' : 'Days'}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {unlockedBadgeObjs.length}/{BADGE_DEFINITIONS.length} badges unlocked
          </p>
        </div>
      </section>

      {/* Main Charts Row: Topic Mastery Bar Chart + Mastery Zone Donut */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Topic-Wise Mastery Bar Chart */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
                Topic-Wise Accuracy Breakdown
              </h3>
              <p className="text-xs text-gray-500">
                Comparing your Current Accuracy vs. First-Try Accuracy across {classLabel} topics
              </p>
            </div>
          </div>

          {topicBarData.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-gray-500 text-sm">
              <p>No MCQ topics configured for {classLabel} yet.</p>
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicBarData} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip
                    formatter={(value, name) => [`${value}%`, name]}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload
                        ? `${payload[0].payload.fullTitle} (${payload[0].payload.solved} solved)`
                        : ''
                    }
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Accuracy" fill="#2563eb" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="1st-Try" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Mastery Zone Donut Chart */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col">
          <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
            Topic Mastery Zones
          </h3>
          <p className="text-xs text-gray-500 mb-3">
            Strong (≥80%), Moderate (60–79%), Weak (&lt;60%)
          </p>

          {zonePieData.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-500">
              Start practicing to unlock your mastery zones!
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={zonePieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {zonePieData.map((entry) => (
                      <Cell key={entry.name} fill={ZONE_COLORS[entry.name]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val, name) => [`${val} topic(s)`, name]}
                    contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="mt-auto pt-3 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg bg-emerald-50 p-2">
              <p className="font-extrabold text-emerald-700">{metrics.strongZones.length}</p>
              <p className="text-[10px] font-semibold text-emerald-800">Strong</p>
            </div>
            <div className="rounded-lg bg-amber-50 p-2">
              <p className="font-extrabold text-amber-700">{metrics.moderateZones.length}</p>
              <p className="text-[10px] font-semibold text-amber-800">Moderate</p>
            </div>
            <div className="rounded-lg bg-rose-50 p-2">
              <p className="font-extrabold text-rose-700">{metrics.weakZones.length}</p>
              <p className="text-[10px] font-semibold text-rose-800">Weak</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row: 7-Day Activity Trend + Recent Activity Log & Focus Areas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 7-Day Practice Trend */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
              7-Day Practice Activity Trend
            </h3>
            <p className="text-xs text-gray-500">
              Questions attempted vs. solved correctly over the past 7 days
            </p>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sevenDayData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="colorCorrect" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="Solved"
                  stroke="#2563eb"
                  strokeWidth={2.2}
                  fill="url(#colorSolved)"
                />
                <Area
                  type="monotone"
                  dataKey="Correct"
                  stroke="#10b981"
                  strokeWidth={2.2}
                  fill="url(#colorCorrect)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Priority Focus Topics */}
          {priorityTopics.length > 0 && (
            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                Recommended Focus Topics
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {priorityTopics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={onOpenPractice}
                    className="text-left p-3 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50/40 transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{t.title}</p>
                      <p className="text-[11px] text-gray-500">
                        {t.answered}/{t.total} solved • {t.accuracy}% acc
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        t.zone === 'weak'
                          ? 'bg-rose-100 text-rose-700'
                          : t.zone === 'moderate'
                          ? 'bg-amber-100 text-amber-800'
                          : t.zone === 'strong'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {t.zone}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity Log Feed */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
                Activity Log
              </h3>
              <p className="text-xs text-gray-500">Your latest practice actions</p>
            </div>
            <Clock className="h-4 w-4 text-gray-400" />
          </div>

          {activityLog.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 text-gray-500 space-y-2">
              <p className="text-sm font-semibold">No activity recorded yet.</p>
              <p className="text-xs max-w-xs">
                Solve your first MCQ in the Practice Arena and your live activity timeline will appear here.
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5 overflow-y-auto max-h-80 pr-1">
              {activityLog.slice(0, 15).map((log, i) => (
                <li
                  key={`${log.at}-${i}`}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-gray-50 border border-gray-100"
                >
                  {log.type === 'correct' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-gray-800 leading-snug">
                      {log.text}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {formatRelativeTime(log.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

export default PortalDashboard;