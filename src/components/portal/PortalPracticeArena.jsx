import React, { useState, useMemo } from 'react';
import McqTreeDiagram from './McqTreeDiagram';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Bookmark,
  Filter,
  Grid,
  X,
  Flag,
  BookOpen,
  Check,
  AlertTriangle,
} from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const PortalPracticeArena = ({
  classLabel,
  topics,
  answers,
  bookmarks,
  metrics,
  onSelectAnswer,
  onRetryQuestion,
  onToggleBookmark,
  onReportQuestion,
  onOpenNotes,
  initialMode = 'topics', // 'topics' | 'mistakes'
}) => {
  const [mode, setMode] = useState(initialMode === 'mistakes' ? 'quiz' : 'topics'); // 'topics' | 'quiz'
  const [activeTopicId, setActiveTopicId] = useState(topics[0]?.id || null);
  const [mistakeOnlyMode, setMistakeOnlyMode] = useState(initialMode === 'mistakes');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paletteFilter, setPaletteFilter] = useState('all');
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  // Collect all currently-wrong questions across every topic for the "Mistake Bank"
  const wrongQuestions = useMemo(() => {
    const list = [];
    topics.forEach((t) => {
      t.questions.forEach((q) => {
        const rec = answers[q.id];
        if (rec && rec.selected !== null && rec.isCorrect === false) {
          list.push({ ...q, topicTitle: t.title });
        }
      });
    });
    return list;
  }, [topics, answers]);

  if (topics.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center space-y-3 shadow-sm">
        <BookOpen className="h-12 w-12 text-blue-600 mx-auto" />
        <h2 className="text-xl font-extrabold text-gray-900">
          {classLabel} MCQ Bank Coming Soon!
        </h2>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          Subhasis Sir is currently uploading interactive MCQs for {classLabel}. Meanwhile, you can revise all chapters inside the Study Hub.
        </p>
        <button
          type="button"
          onClick={onOpenNotes}
          className="mt-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-sm"
        >
          Open {classLabel} Study Hub
        </button>
      </div>
    );
  }

  const activeTopic = topics.find((t) => t.id === activeTopicId) || topics[0];
  const activeQuestions = mistakeOnlyMode ? wrongQuestions : activeTopic.questions;
  const safeIndex = Math.min(currentIndex, Math.max(0, activeQuestions.length - 1));
  const currentQuestion = activeQuestions[safeIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : null;
  const isAnswered = currentAnswer && currentAnswer.selected !== null;

  const openTopic = (topicId) => {
    const t = topics.find((item) => item.id === topicId);
    if (!t) return;
    setMistakeOnlyMode(false);
    setActiveTopicId(topicId);
    setPaletteFilter('all');
    const firstUnanswered = t.questions.findIndex(
      (q) => !answers[q.id] || answers[q.id].selected === null
    );
    setCurrentIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
    setMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMistakeBank = () => {
    if (wrongQuestions.length === 0) return;
    setMistakeOnlyMode(true);
    setPaletteFilter('all');
    setCurrentIndex(0);
    setMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredIndices = activeQuestions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      const rec = answers[q.id];
      if (paletteFilter === 'unanswered') return !rec || rec.selected === null;
      if (paletteFilter === 'correct') return rec?.selected !== null && rec?.isCorrect === true;
      if (paletteFilter === 'wrong') return rec?.selected !== null && rec?.isCorrect === false;
      if (paletteFilter === 'bookmarked') return !!bookmarks[q.id];
      return true;
    });

  const renderPrompt = (text) => {
    const lines = text.split('\n');
    if (lines.length === 1) {
      return <p className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">{text}</p>;
    }
    const [lead, ...codeLines] = lines;
    return (
      <div className="space-y-3">
        <p className="text-base sm:text-xl font-bold text-gray-900 leading-snug">{lead}</p>
        <pre className="rounded-xl bg-gray-900 text-blue-100 p-3.5 sm:p-4 text-xs sm:text-sm font-mono overflow-x-auto border border-gray-800 leading-relaxed">
          <code>{codeLines.join('\n')}</code>
        </pre>
      </div>
    );
  };

  // VIEW A: Topic Selection Hub
  if (mode === 'topics') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              {classLabel} MCQ Practice Arena
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
              {metrics.totalAnswered}/{metrics.totalQuestions} solved • {metrics.overallPercent}% accuracy • Untimed with instant explanations
            </p>
          </div>
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={openMistakeBank}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs sm:text-sm font-bold transition-colors"
            >
              <AlertTriangle className="h-4 w-4" />
              Fix My Mistakes ({wrongQuestions.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic, index) => {
            const stat = metrics.topicStats.find((s) => s.id === topic.id);
            const pct = Math.round(((stat?.answered || 0) / topic.questions.length) * 100);
            const isDone = stat?.answered === topic.questions.length;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => openTopic(topic.id)}
                className="text-left bg-white rounded-2xl p-5 border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-100">
                      Topic {index + 1}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Check className="h-3 w-3" /> Done
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-gray-500">
                        {topic.questions.length} MCQs
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-gray-900 group-hover:text-blue-700">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">{topic.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-gray-700">
                      {stat?.answered || 0}/{topic.questions.length} solved
                    </span>
                    {stat && stat.answered > 0 ? (
                      <span className="text-emerald-700 font-bold">
                        {stat.correct}✓ / {stat.wrong}✗
                      </span>
                    ) : (
                      <span className="text-blue-700 font-bold">Start →</span>
                    )}
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isDone ? 'bg-emerald-500' : 'bg-blue-600'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Empty mistake bank guard
  if (!currentQuestion) {
    return (
      <div className="bg-white rounded-2xl border border-emerald-200 p-10 text-center space-y-3">
        <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-extrabold text-gray-900">All Mistakes Cleared!</h3>
        <button
          type="button"
          onClick={() => {
            setMistakeOnlyMode(false);
            setMode('topics');
          }}
          className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-bold"
        >
          Back to Topics
        </button>
      </div>
    );
  }

  const renderPalette = () => (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="pb-3 border-b border-gray-200 space-y-2 shrink-0">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600">
            <Filter className="h-3.5 w-3.5 text-blue-700" /> Palette
          </span>
          <span className="font-mono text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded">
            {safeIndex + 1}/{activeQuestions.length}
          </span>
        </div>
        <select
          value={paletteFilter}
          onChange={(e) => setPaletteFilter(e.target.value)}
          className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-gray-300 bg-white outline-none"
        >
          <option value="all">All ({activeQuestions.length})</option>
          <option value="unanswered">Unanswered</option>
          <option value="correct">Correct</option>
          <option value="wrong">Wrong</option>
          <option value="bookmarked">Bookmarked</option>
        </select>
      </div>

      <div className="py-3 flex-1 min-h-0 overflow-y-auto pr-1">
        {filteredIndices.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-6 font-medium">
            No questions match this filter.
          </p>
        ) : (
          <div className="grid grid-cols-5 gap-2">
            {filteredIndices.map(({ q, idx }) => {
              const rec = answers[q.id];
              const isCurrent = idx === safeIndex;
              let style = 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-blue-50';
              if (rec && rec.selected !== null) {
                style = rec.isCorrect
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-rose-600 text-white border-rose-700';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setMobilePaletteOpen(false);
                  }}
                  className={`relative h-9 rounded-lg border font-bold text-xs flex items-center justify-center ${style} ${isCurrent ? 'ring-2 ring-offset-1 ring-blue-700' : ''
                    }`}
                >
                  {mistakeOnlyMode ? idx + 1 : q.number}
                  {bookmarks[q.id] && (
                    <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 border border-white" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          setMobilePaletteOpen(false);
          setMistakeOnlyMode(false);
          setMode('topics');
        }}
        className="mt-2 shrink-0 w-full py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold"
      >
        ← All Topics
      </button>
    </div>
  );

  // VIEW B: Active Quiz Arena
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-8 space-y-4">
        {/* Top Meta Bar */}
        <div className="bg-white rounded-2xl border border-gray-200 px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMistakeOnlyMode(false);
                setMode('topics');
              }}
              className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700"
              title="Back to topics"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm sm:text-base font-extrabold text-blue-900">
              Q{mistakeOnlyMode ? safeIndex + 1 : currentQuestion.number}
            </span>
            <span className="font-mono text-xs text-gray-400">{currentQuestion.id}</span>
            <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
              {mistakeOnlyMode ? 'Mistake Bank' : activeTopic.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {isAnswered && (
              <button
                type="button"
                onClick={() => onRetryQuestion(currentQuestion.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retry
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuestion.id)}
              className={`p-2 rounded-lg border ${bookmarks[currentQuestion.id]
                  ? 'bg-amber-50 border-amber-300 text-amber-600'
                  : 'bg-white border-gray-200 text-gray-500'
                }`}
              title="Bookmark question"
            >
              <Bookmark className="h-4 w-4" fill={bookmarks[currentQuestion.id] ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() =>
                onReportQuestion({
                  questionId: currentQuestion.id,
                  topicTitle: mistakeOnlyMode ? currentQuestion.topicTitle : activeTopic.title,
                  questionText: currentQuestion.question,
                })
              }
              className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200"
              title="Report an issue with this question"
            >
              <Flag className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-bold"
            >
              <Grid className="h-3.5 w-3.5" /> Palette
            </button>
          </div>
        </div>

        {/* Question + Options */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-7 shadow-sm space-y-6">
          {renderPrompt(currentQuestion.question)}
          {currentQuestion.visual && <McqTreeDiagram visual={currentQuestion.visual} />}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((opt, oIdx) => {
              const isSelected = isAnswered && currentAnswer.selected === oIdx;
              const isCorrectOpt = oIdx === currentQuestion.correctIndex;
              let card = 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/40 text-gray-800';
              let badge = 'bg-gray-100 text-gray-700 border-gray-300';

              if (isAnswered) {
                if (isCorrectOpt) {
                  card = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  badge = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isSelected) {
                  card = 'bg-rose-50 border-rose-500 text-rose-950';
                  badge = 'bg-rose-600 text-white border-rose-600';
                } else {
                  card = 'bg-gray-50 border-gray-200 text-gray-400';
                }
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() =>
                    onSelectAnswer(
                      currentQuestion,
                      oIdx,
                      mistakeOnlyMode ? currentQuestion.topicTitle : activeTopic.title
                    )
                  }
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center gap-3 ${card}`}
                >
                  <span className={`h-8 w-8 rounded-full border font-bold text-sm flex items-center justify-center shrink-0 ${badge}`}>
                    {OPTION_LETTERS[oIdx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium flex-1 break-words">{opt}</span>
                  {isAnswered && isCorrectOpt && <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />}
                  {isAnswered && isSelected && !isCorrectOpt && <XCircle className="h-5 w-5 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-xl p-4 border text-sm ${currentAnswer.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
            >
              <p className="font-extrabold mb-1">
                {currentAnswer.isCorrect
                  ? 'Correct Answer!'
                  : `Incorrect — Correct Option is (${OPTION_LETTERS[currentQuestion.correctIndex]}) ${currentQuestion.options[currentQuestion.correctIndex]
                  }`}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed">
                <span className="font-bold">Reason: </span>
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </div>

        {/* Bottom Prev/Next Controls */}
        <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-200 px-4 py-3 shadow-sm">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => setCurrentIndex(safeIndex - 1)}
            className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold text-gray-800 disabled:opacity-40 inline-flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>
          <button
            type="button"
            disabled={safeIndex >= activeQuestions.length - 1}
            onClick={() => setCurrentIndex(safeIndex + 1)}
            className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold disabled:opacity-40 inline-flex items-center gap-1"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Desktop Right Palette */}
      <aside className="hidden lg:flex lg:flex-col lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm sticky top-20 max-h-[calc(100vh-6rem)]">
        {renderPalette()}
      </aside>

      {/* Mobile Palette Drawer */}
      {mobilePaletteOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setMobilePaletteOpen(false)} className="fixed inset-0 bg-black/50" />
          <div className="relative z-10 w-[85vw] max-w-sm bg-white h-full p-5 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-3 border-b shrink-0">
              <span className="font-extrabold text-sm text-blue-900">Question Palette</span>
              <button type="button" onClick={() => setMobilePaletteOpen(false)} className="p-1.5 rounded-lg bg-gray-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0 flex flex-col">{renderPalette()}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalPracticeArena;