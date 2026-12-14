import React, { useState, useEffect, useMemo } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import {
  PORTAL_CLASSES,
  BADGE_DEFINITIONS,
  getAvatarById,
} from '../../data/portalConfig';
import {
  Trophy,
  Search,
  Users,
  Flame,
  Sparkles,
  X,
  Target,
  CheckCircle2,
  Award,
  RefreshCw,
  Globe,
  GraduationCap,
} from 'lucide-react';

const MIN_SOLVED_FOR_RANK = 20;

const PortalCommunity = ({ currentUid, currentClassId }) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Two distinct rank views: 'local' (class-filtered) | 'global' (every student)
  const [rankView, setRankView] = useState('local');
  const [sortBy, setSortBy] = useState('accuracy'); // 'accuracy' | 'xp' | 'solved'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const loadProfiles = async () => {
    if (!db) return;
    setLoading(true);
    setError('');
    try {
      const snap = await getDocs(collection(db, 'public_profiles'));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setProfiles(list);
    } catch (err) {
      console.error('Error loading community profiles:', err);
      setError('Could not load the community leaderboard. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const getClassLabel = (cid) =>
    PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid || 'Student';

  const {
    rankedList,
    risingList,
    localRankMap,
    globalRankMap,
    myStats,
  } = useMemo(() => {
    const compareStudents = (a, b) => {
      if (sortBy === 'xp') {
        return (b.xp || 0) - (a.xp || 0) || (b.firstTryAccuracy || 0) - (a.firstTryAccuracy || 0);
      }
      if (sortBy === 'solved') {
        return (b.totalSolved || 0) - (a.totalSolved || 0) || (b.firstTryAccuracy || 0) - (a.firstTryAccuracy || 0);
      }
      // Official Accuracy Rank: 1st-Try Accuracy -> Total Solved -> XP
      return (
        (b.firstTryAccuracy || 0) - (a.firstTryAccuracy || 0) ||
        (b.totalSolved || 0) - (a.totalSolved || 0) ||
        (b.xp || 0) - (a.xp || 0)
      );
    };

    const getId = (p) => p.uid || p.id;

    // 1. Compute GLOBAL ranks across all students
    const allQualifiedGlobal = profiles
      .filter((p) => (p.totalSolved || 0) >= MIN_SOLVED_FOR_RANK)
      .sort(compareStudents);

    const gMap = {};
    allQualifiedGlobal.forEach((p, idx) => {
      gMap[getId(p)] = { rank: idx + 1, total: allQualifiedGlobal.length };
    });

    // 2. Compute LOCAL ranks grouped by each student's classId
    const byClass = {};
    profiles.forEach((p) => {
      const cid = p.classId || 'other';
      if (!byClass[cid]) byClass[cid] = [];
      if ((p.totalSolved || 0) >= MIN_SOLVED_FOR_RANK) {
        byClass[cid].push(p);
      }
    });

    const lMap = {};
    Object.values(byClass).forEach((classGroup) => {
      classGroup.sort(compareStudents);
      classGroup.forEach((p, idx) => {
        lMap[getId(p)] = { rank: idx + 1, total: classGroup.length };
      });
    });

    // 3. Build active view list ('local' vs 'global') + search filter
    const q = searchQuery.trim().toLowerCase();
    const scoped = profiles.filter((p) => {
      if (rankView === 'local' && p.classId !== currentClassId) return false;
      if (q && !(p.displayName || '').toLowerCase().includes(q)) return false;
      return true;
    });

    const qualified = scoped
      .filter((p) => (p.totalSolved || 0) >= MIN_SOLVED_FOR_RANK)
      .sort(compareStudents);

    const rising = scoped
      .filter((p) => (p.totalSolved || 0) < MIN_SOLVED_FOR_RANK)
      .sort((a, b) => (b.totalSolved || 0) - (a.totalSolved || 0) || (b.xp || 0) - (a.xp || 0));

    // 4. Current student's Local & Global summary
    const myDoc = profiles.find((p) => getId(p) === currentUid);
    const myLocal = lMap[currentUid] || null;
    const myGlobal = gMap[currentUid] || null;

    return {
      rankedList: qualified,
      risingList: rising,
      localRankMap: lMap,
      globalRankMap: gMap,
      myStats: {
        localRank: myLocal?.rank || null,
        localTotal: (byClass[currentClassId] || []).length,
        globalRank: myGlobal?.rank || null,
        globalTotal: allQualifiedGlobal.length,
        solved: myDoc?.totalSolved || 0,
        firstTry: myDoc?.firstTryAccuracy || 0,
      },
    };
  }, [profiles, rankView, sortBy, searchQuery, currentClassId, currentUid]);

  const topThree = rankedList.slice(0, 3);
  const currentClassLabel = getClassLabel(currentClassId);

  return (
    <div className="space-y-6">
      {/* Header Banner with BOTH Local & Global Rank Cards */}
      <section className="rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 text-white p-6 sm:p-7 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-sky-200 text-[11px] font-bold uppercase tracking-wider">
            <Users className="h-3.5 w-3.5" /> Pi &amp; Pixels Community
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1.5 tracking-tight">
            Local &amp; Global Rank Leaderboards
          </h2>
          <p className="text-xs sm:text-sm text-blue-200 mt-1 max-w-xl">
            Compete inside your class (<span className="font-bold text-white">Local Rank</span>) or against every student on Pi &amp; Pixels (<span className="font-bold text-white">Global Rank</span>). Requires at least <span className="font-bold text-white">{MIN_SOLVED_FOR_RANK} solved MCQs</span> to qualify.
          </p>
        </div>

        {/* Dual Rank Summary Cards */}
        <div className="grid grid-cols-2 gap-3 shrink-0">
          {/* Local Rank Card */}
          <button
            type="button"
            onClick={() => setRankView('local')}
            className={`rounded-2xl px-4 py-3.5 text-center border transition-all ${
              rankView === 'local'
                ? 'bg-blue-600/40 border-sky-300 shadow-md'
                : 'bg-white/10 border-white/15 hover:bg-white/15'
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-sky-200 flex items-center justify-center gap-1">
              <GraduationCap className="h-3.5 w-3.5" /> Local ({currentClassLabel})
            </p>
            {myStats.localRank ? (
              <p className="text-2xl font-extrabold text-white mt-0.5">
                #{myStats.localRank}
                <span className="text-xs font-semibold text-blue-200"> / {myStats.localTotal}</span>
              </p>
            ) : (
              <p className="text-xs font-bold text-amber-200 mt-1.5">
                {Math.max(0, MIN_SOLVED_FOR_RANK - myStats.solved)} Qs to qualify
              </p>
            )}
          </button>

          {/* Global Rank Card */}
          <button
            type="button"
            onClick={() => setRankView('global')}
            className={`rounded-2xl px-4 py-3.5 text-center border transition-all ${
              rankView === 'global'
                ? 'bg-indigo-600/50 border-sky-300 shadow-md'
                : 'bg-white/10 border-white/15 hover:bg-white/15'
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-sky-200 flex items-center justify-center gap-1">
              <Globe className="h-3.5 w-3.5" /> Global (All)
            </p>
            {myStats.globalRank ? (
              <p className="text-2xl font-extrabold text-white mt-0.5">
                #{myStats.globalRank}
                <span className="text-xs font-semibold text-blue-200"> / {myStats.globalTotal}</span>
              </p>
            ) : (
              <p className="text-xs font-bold text-amber-200 mt-1.5">
                {Math.max(0, MIN_SOLVED_FOR_RANK - myStats.solved)} Qs to qualify
              </p>
            )}
          </button>
        </div>
      </section>

      {/* Two Rank View Tabs + Sort & Search */}
      <section className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl bg-gray-100 p-1 border border-gray-200">
            <button
              type="button"
              onClick={() => setRankView('local')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
                rankView === 'local'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Local Rank ({currentClassLabel})
            </button>
            <button
              type="button"
              onClick={() => setRankView('global')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${
                rankView === 'global'
                  ? 'bg-indigo-700 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Global Rank (All Students)
            </button>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs font-bold text-gray-700 outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="accuracy">Sort: Accuracy (Official)</option>
            <option value="xp">Sort: Highest XP / Level</option>
            <option value="solved">Sort: Most MCQs Solved</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-60">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${rankView === 'local' ? currentClassLabel : 'all'} students...`}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <button
            type="button"
            onClick={loadProfiles}
            className="p-2 rounded-xl border border-gray-300 hover:bg-gray-100 text-gray-600"
            title="Refresh leaderboard"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </section>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-sm font-bold text-blue-900">
          Loading {rankView === 'local' ? 'Local' : 'Global'} rankings...
        </div>
      ) : (
        <>
          {/* Top 3 Podium Cards */}
          {topThree.length > 0 && (
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {topThree.map((student, idx) => {
                const av = getAvatarById(student.avatarId);
                const sid = student.uid || student.id;
                const medals = [
                  { label: '1st Place', badge: 'bg-amber-400 text-amber-950', border: 'border-amber-300 bg-amber-50/40' },
                  { label: '2nd Place', badge: 'bg-slate-300 text-slate-900', border: 'border-slate-300 bg-slate-50/70' },
                  { label: '3rd Place', badge: 'bg-orange-300 text-orange-950', border: 'border-orange-200 bg-orange-50/40' },
                ][idx];

                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => setSelectedStudent(student)}
                    className={`text-left rounded-2xl border-2 p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center ${medals.border}`}
                  >
                    <span className={`px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-3 ${medals.badge}`}>
                      <Trophy className="h-3 w-3 inline mr-1 -mt-0.5" />
                      {rankView === 'local' ? 'Local' : 'Global'} {medals.label}
                    </span>
                    <div
                      className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${av.bg} flex items-center justify-center text-3xl shadow-md mb-2.5`}
                    >
                      {av.emoji}
                    </div>
                    <p className="font-extrabold text-base text-gray-900 truncate max-w-full">
                      {student.displayName}
                      {sid === currentUid && (
                        <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">You</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500">
                      {getClassLabel(student.classId)} ({student.board}) • Lv.{student.level || 1}
                    </p>

                    <div className="mt-4 pt-3 border-t border-gray-200/80 w-full grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-sm font-extrabold text-emerald-700">{student.firstTryAccuracy || 0}%</p>
                        <p className="text-[10px] text-gray-500 font-semibold">1st-Try</p>
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-blue-800">{student.totalSolved || 0}</p>
                        <p className="text-[10px] text-gray-500 font-semibold">Solved</p>
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-indigo-700">{student.xp || 0}</p>
                        <p className="text-[10px] text-gray-500 font-semibold">XP</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </section>
          )}

          {/* Ranked Leaderboard Table */}
          <section className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  {rankView === 'local' ? (
                    <>
                      <GraduationCap className="h-4 w-4 text-blue-700" />
                      Local Rank — {currentClassLabel} ({rankedList.length})
                    </>
                  ) : (
                    <>
                      <Globe className="h-4 w-4 text-indigo-700" />
                      Global Rank — Every Student ({rankedList.length})
                    </>
                  )}
                </h3>
                <p className="text-xs text-gray-500">
                  Qualified students with {MIN_SOLVED_FOR_RANK}+ solved MCQs • Click any row to view full profile
                </p>
              </div>
            </div>

            {rankedList.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500">
                No students have reached {MIN_SOLVED_FOR_RANK} solved MCQs in this view yet—be the first to claim #1!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                  <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        {rankView === 'local' ? 'Local Rank' : 'Global Rank'}
                      </th>
                      <th className="px-4 py-3 text-left">Student</th>
                      <th className="px-4 py-3 text-center">
                        {rankView === 'local' ? 'Global' : 'Local'}
                      </th>
                      <th className="px-4 py-3 text-center">1st-Try Acc</th>
                      <th className="px-4 py-3 text-center">Solved</th>
                      <th className="px-4 py-3 text-center">Level / XP</th>
                      <th className="px-4 py-3 text-center">Streak</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {rankedList.map((student, idx) => {
                      const sid = student.uid || student.id;
                      const av = getAvatarById(student.avatarId);
                      const isMe = sid === currentUid;
                      const primaryRank =
                        rankView === 'local'
                          ? localRankMap[sid]?.rank || idx + 1
                          : globalRankMap[sid]?.rank || idx + 1;
                      const secondaryRank =
                        rankView === 'local'
                          ? globalRankMap[sid]?.rank
                          : localRankMap[sid]?.rank;

                      return (
                        <tr
                          key={sid}
                          onClick={() => setSelectedStudent(student)}
                          className={`cursor-pointer transition-colors ${
                            isMe ? 'bg-blue-50/70 hover:bg-blue-100/60' : 'hover:bg-gray-50'
                          }`}
                        >
                          <td className="px-4 py-3 font-extrabold text-gray-900">
                            #{primaryRank}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <span
                                className={`h-9 w-9 rounded-xl bg-gradient-to-br ${av.bg} flex items-center justify-center text-lg shrink-0`}
                              >
                                {av.emoji}
                              </span>
                              <div className="min-w-0">
                                <p className="font-bold text-gray-900 truncate">
                                  {student.displayName}
                                  {isMe && (
                                    <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-blue-600 text-white">
                                      You
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {getClassLabel(student.classId)} • {student.board}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {secondaryRank ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-bold text-xs">
                                #{secondaryRank}
                              </span>
                            ) : (
                              <span className="text-xs text-gray-400">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold text-xs">
                              {student.firstTryAccuracy || 0}%
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center font-bold text-gray-800">
                            {student.totalSolved || 0}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="font-bold text-blue-900">Lv.{student.level || 1}</span>
                            <span className="text-xs text-gray-500 ml-1">({student.xp || 0} XP)</span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                              <Flame className="h-3.5 w-3.5 text-amber-500" /> {student.streak || 1}d
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Rising Contenders (< 20 MCQs solved) */}
          {risingList.length > 0 && (
            <section className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                  Rising Contenders ({risingList.length})
                </h3>
                <p className="text-xs text-gray-500">
                  {rankView === 'local' ? currentClassLabel : 'All'} students working toward their first {MIN_SOLVED_FOR_RANK} MCQs
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {risingList.map((student) => {
                  const sid = student.uid || student.id;
                  const av = getAvatarById(student.avatarId);
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => setSelectedStudent(student)}
                      className="text-left p-3.5 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50/40 transition-colors flex items-center gap-3"
                    >
                      <span
                        className={`h-10 w-10 rounded-xl bg-gradient-to-br ${av.bg} flex items-center justify-center text-xl shrink-0`}
                      >
                        {av.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {student.displayName}
                          {sid === currentUid && (
                            <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
                              You
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">
                          {getClassLabel(student.classId)} • {student.totalSolved || 0}/{MIN_SOLVED_FOR_RANK} Qs • Lv.{student.level || 1}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}

      {/* Clickable Public Student Profile Modal (Shows BOTH Local & Global Ranks) */}
      {selectedStudent && (() => {
        const sid = selectedStudent.uid || selectedStudent.id;
        const av = getAvatarById(selectedStudent.avatarId);
        const earnedBadges = BADGE_DEFINITIONS.filter((b) =>
          (selectedStudent.badges || []).includes(b.id)
        );
        const studentLocal = localRankMap[sid];
        const studentGlobal = globalRankMap[sid];

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setSelectedStudent(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
            />
            <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
              <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-blue-900 p-6 text-white flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${av.bg} flex items-center justify-center text-3xl shadow-lg border-2 border-white/25`}
                  >
                    {av.emoji}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold leading-tight">
                      {selectedStudent.displayName}
                    </h3>
                    <p className="text-xs text-blue-200 mt-0.5">
                      {getClassLabel(selectedStudent.classId)} • {selectedStudent.board}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-white/15 text-sky-200 text-[11px] font-bold">
                      <Sparkles className="h-3 w-3" /> Lv.{selectedStudent.level || 1} {selectedStudent.levelTitle || 'Syntax Rookie'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Local vs Global Rank Strip */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 flex items-center justify-center gap-1">
                      <GraduationCap className="h-3.5 w-3.5" /> Local ({getClassLabel(selectedStudent.classId)})
                    </p>
                    <p className="text-lg font-extrabold text-blue-950 mt-0.5">
                      {studentLocal ? `#${studentLocal.rank} / ${studentLocal.total}` : 'Unranked'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 flex items-center justify-center gap-1">
                      <Globe className="h-3.5 w-3.5" /> Global (All Students)
                    </p>
                    <p className="text-lg font-extrabold text-indigo-950 mt-0.5">
                      {studentGlobal ? `#${studentGlobal.rank} / ${studentGlobal.total}` : 'Unranked'}
                    </p>
                  </div>
                </div>

                {/* Performance KPIs */}
                <div className="grid grid-cols-4 gap-2.5 text-center">
                  <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-2.5">
                    <p className="text-base font-extrabold text-emerald-700">
                      {selectedStudent.firstTryAccuracy || 0}%
                    </p>
                    <p className="text-[10px] font-bold text-gray-500">1st-Try</p>
                  </div>
                  <div className="rounded-xl bg-blue-50 border border-blue-100 p-2.5">
                    <p className="text-base font-extrabold text-blue-800">
                      {selectedStudent.totalSolved || 0}
                    </p>
                    <p className="text-[10px] font-bold text-gray-500">Solved</p>
                  </div>
                  <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-2.5">
                    <p className="text-base font-extrabold text-indigo-700">
                      {selectedStudent.xp || 0}
                    </p>
                    <p className="text-[10px] font-bold text-gray-500">XP</p>
                  </div>
                  <div className="rounded-xl bg-amber-50 border border-amber-100 p-2.5">
                    <p className="text-base font-extrabold text-amber-700">
                      {selectedStudent.streak || 1}d
                    </p>
                    <p className="text-[10px] font-bold text-gray-500">Streak</p>
                  </div>
                </div>

                {/* Strong Topics */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5 text-emerald-600" /> Strongest Topics
                  </p>
                  {selectedStudent.strongTopics?.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedStudent.strongTopics.map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold"
                        >
                          <CheckCircle2 className="h-3 w-3" /> {topic}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500">Still building topic mastery.</p>
                  )}
                </div>

                {/* Unlocked Badges */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-amber-500" /> Unlocked Badges ({earnedBadges.length})
                  </p>
                  {earnedBadges.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {earnedBadges.map((b) => (
                        <span
                          key={b.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold"
                        >
                          <span>{b.icon}</span> {b.title}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500">No badges earned yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default PortalCommunity;