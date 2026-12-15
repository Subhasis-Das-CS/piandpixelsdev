import { PRACTICE_TOPICS as CLASS10_TOPICS } from './class10PracticeMcqs';
import { CLASS8_PRACTICE_TOPICS } from './mcqs/class8';
import { CLASS12_PRACTICE_TOPICS } from './mcqs/class12/index.js';

import { CLASS11_TOPICS } from './mcqs/class11';




export const ADMIN_EMAIL = 'piandpixels@gmail.com';

export const PORTAL_CLASSES = [
  { id: 'class-8', label: 'Class 8' },
  { id: 'class-9', label: 'Class 9' },
  { id: 'class-10', label: 'Class 10' },
  { id: 'class-11', label: 'Class 11' },
  { id: 'class-12', label: 'Class 12' },
  { id: 'degree', label: 'College / Degree (CS)' },
];

export const PORTAL_BOARDS = ['ICSE', 'ISC', 'CBSE', 'University / Other'];

// 12 Curated Preset Avatars (zero upload storage cost or moderation risk)
export const PRESET_AVATARS = [
  { id: 'coder-blue', label: 'Java Coder', emoji: '👨‍💻', bg: 'from-blue-600 to-indigo-700' },
  { id: 'coder-pink', label: 'Code Ninja', emoji: '👩‍💻', bg: 'from-pink-500 to-rose-600' },
  { id: 'robot', label: 'Byte Bot', emoji: '🤖', bg: 'from-cyan-500 to-blue-600' },
  { id: 'astronaut', label: 'Space Dev', emoji: '🧑‍🚀', bg: 'from-violet-600 to-purple-800' },
  { id: 'owl', label: 'Night Owl', emoji: '🦉', bg: 'from-amber-500 to-orange-600' },
  { id: 'wizard', label: 'Logic Wizard', emoji: '🧙', bg: 'from-indigo-600 to-violet-700' },
  { id: 'fox', label: 'Clever Fox', emoji: '🦊', bg: 'from-orange-500 to-red-600' },
  { id: 'rocket', label: 'Rocket', emoji: '🚀', bg: 'from-sky-500 to-blue-700' },
  { id: 'cat', label: 'Pixel Cat', emoji: '🐱', bg: 'from-emerald-500 to-teal-600' },
  { id: 'lion', label: 'Code Lion', emoji: '🦁', bg: 'from-yellow-500 to-amber-600' },
  { id: 'alien', label: 'Cyber Alien', emoji: '👾', bg: 'from-fuchsia-600 to-purple-700' },
  { id: 'brain', label: 'AI Mind', emoji: '🧠', bg: 'from-teal-500 to-cyan-700' },
];

export const getAvatarById = (id) =>
  PRESET_AVATARS.find((a) => a.id === id) || PRESET_AVATARS[0];

// Class-Filtered MCQ Bank Registry
// Add Class 8, 9, 11, 12 MCQ banks here as we create them!
export const MCQ_BANKS_BY_CLASS = {
  'class-10': CLASS10_TOPICS,
  'class-8': CLASS8_PRACTICE_TOPICS,
  'class-9': [],
  'class-11': CLASS11_TOPICS,
  'class-12': CLASS12_PRACTICE_TOPICS,
  degree: [],
};





export const getTopicsForClass = (classId) => MCQ_BANKS_BY_CLASS[classId] || [];

// XP & Student Level Ladder
export const LEVEL_TIERS = [
  { level: 1, minXp: 0, title: 'Syntax Rookie' },
  { level: 2, minXp: 150, title: 'Variable Explorer' },
  { level: 3, minXp: 400, title: 'Loop Apprentice' },
  { level: 4, minXp: 750, title: 'Array Builder' },
  { level: 5, minXp: 1200, title: 'Logic Crafter' },
  { level: 6, minXp: 1800, title: 'Method Specialist' },
  { level: 7, minXp: 2600, title: 'OOP Architect' },
  { level: 8, minXp: 3600, title: 'Algorithm Ace' },
  { level: 9, minXp: 4800, title: 'Board Topper' },
  { level: 10, minXp: 6500, title: 'Bytecode Grandmaster' },
];

export const getLevelFromXp = (xp = 0) => {
  let current = LEVEL_TIERS[0];
  let next = LEVEL_TIERS[1];
  for (let i = 0; i < LEVEL_TIERS.length; i++) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      current = LEVEL_TIERS[i];
      next = LEVEL_TIERS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { ...current, nextLevel: next, progressPct };
};

// Achievement Badge Catalog
export const BADGE_DEFINITIONS = [
  { id: 'first-blood', title: 'First Step', icon: '⚡', desc: 'Solved your very first MCQ' },
  { id: 'fifty-club', title: 'Half Century', icon: '🎯', desc: 'Solved 50+ MCQs' },
  { id: 'century-club', title: 'Century Solver', icon: '💯', desc: 'Solved 100+ MCQs' },
  { id: 'sharpshooter', title: 'Sharpshooter', icon: '🏹', desc: '85%+ first-try accuracy (min 30 Qs)' },
  { id: 'topic-master', title: 'Topic Master', icon: '🏆', desc: 'Completed any full topic with 80%+ accuracy' },
  { id: 'streak-3', title: '3-Day Streak', icon: '🔥', desc: 'Practiced 3 days in a row' },
  { id: 'streak-7', title: '7-Day Warrior', icon: '🌟', desc: 'Practiced 7 days in a row' },
];

// Shared Analytics, XP & Badge Calculator
export const computeStudentMetrics = (topics, answersMap = {}, streak = 1) => {
  let totalQuestions = 0;
  let totalAnswered = 0;
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalFirstTryCorrect = 0;

  const topicStats = topics.map((topic) => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let firstTryCorrect = 0;

    topic.questions.forEach((q) => {
      const rec = answersMap[q.id];
      if (rec && rec.selected !== null && rec.isCorrect !== null) {
        answered++;
        if (rec.isCorrect) correct++;
        else wrong++;
      }
      if (rec && rec.attempts > 0 && rec.firstCorrect) {
        firstTryCorrect++;
      }
    });

    totalQuestions += topic.questions.length;
    totalAnswered += answered;
    totalCorrect += correct;
    totalWrong += wrong;
    totalFirstTryCorrect += firstTryCorrect;

    const total = topic.questions.length;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const firstTryAccuracy = answered > 0 ? Math.round((firstTryCorrect / answered) * 100) : 0;
    const effectiveScore = Math.round(accuracy * 0.5 + firstTryAccuracy * 0.5);

    let zone = 'unattempted';
    if (answered > 0) {
      if (effectiveScore >= 80) zone = 'strong';
      else if (effectiveScore >= 60) zone = 'moderate';
      else zone = 'weak';
    }

    return {
      id: topic.id,
      title: topic.title,
      shortTitle: topic.shortTitle || topic.title,
      total,
      answered,
      correct,
      wrong,
      firstTryCorrect,
      accuracy,
      firstTryAccuracy,
      effectiveScore,
      zone,
    };
  });

  const overallPercent = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const firstTryPercent =
    totalAnswered > 0 ? Math.round((totalFirstTryCorrect / totalAnswered) * 100) : 0;

  // XP: 10 XP per solved + 10 bonus XP per 1st-try correct + 50 XP per completed topic
  const completedTopics = topicStats.filter((t) => t.total > 0 && t.answered === t.total).length;
  const xp = totalAnswered * 10 + totalFirstTryCorrect * 10 + completedTopics * 50;
  const levelInfo = getLevelFromXp(xp);

  const unlockedBadges = [];
  if (totalAnswered >= 1) unlockedBadges.push('first-blood');
  if (totalAnswered >= 50) unlockedBadges.push('fifty-club');
  if (totalAnswered >= 100) unlockedBadges.push('century-club');
  if (totalAnswered >= 30 && firstTryPercent >= 85) unlockedBadges.push('sharpshooter');
  if (topicStats.some((t) => t.total > 0 && t.answered === t.total && t.accuracy >= 80)) {
    unlockedBadges.push('topic-master');
  }
  if (streak >= 3) unlockedBadges.push('streak-3');
  if (streak >= 7) unlockedBadges.push('streak-7');

  return {
    totalQuestions,
    totalAnswered,
    totalCorrect,
    totalWrong,
    totalFirstTryCorrect,
    overallPercent,
    firstTryPercent,
    xp,
    levelInfo,
    unlockedBadges,
    topicStats,
    strongZones: topicStats.filter((t) => t.zone === 'strong'),
    moderateZones: topicStats.filter((t) => t.zone === 'moderate'),
    weakZones: topicStats.filter((t) => t.zone === 'weak'),
  };
};