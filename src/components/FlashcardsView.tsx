import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  FileText,
  HelpCircle,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { Flashcard, SubjectFlashcards } from '../data/flashcardsTypes';
import { YearFilter } from '../utils/syllabusHelpers';
import { MathText } from './MathText';

export type CardStatus = 'mastered' | 'review';
type StatusFilter = 'all' | 'review' | 'mastered';
type StudyLayout = 'deck' | 'browse';

interface FlashcardsViewProps {
  activeDeck: SubjectFlashcards;
  activeModuleId: string; // 'all' or specific moduleId
  yearFilter: YearFilter;
  progress: Record<string, CardStatus>;
  onMarkCard: (cardId: string, status: CardStatus) => void;
  onResetDeckProgress: (cardIds: string[]) => void;
  onOpenNotes: (subjectId: string, moduleId: string) => void;
  onOpenSyllabus: (subjectId: string, moduleId: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  activeDeck,
  activeModuleId,
  yearFilter,
  progress,
  onMarkCard,
  onResetDeckProgress,
  onOpenNotes,
  onOpenSyllabus,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [studyLayout, setStudyLayout] = useState<StudyLayout>('deck');
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [revealedBrowseIds, setRevealedBrowseIds] = useState<Record<string, boolean>>({});

  // Scope cards by yearFilter and activeModuleId
  const scopeCards = useMemo(() => {
    return activeDeck.cards.filter((c) => {
      const yearMatch = yearFilter === 'All' || c.year === yearFilter;
      const modMatch = activeModuleId === 'all' || c.moduleId === activeModuleId;
      return yearMatch && modMatch;
    });
  }, [activeDeck.cards, yearFilter, activeModuleId]);

  const scopeTitle = useMemo(() => {
    if (activeModuleId !== 'all') {
      return scopeCards[0]?.moduleTitle ?? activeDeck.subjectName;
    }
    return yearFilter === 'All'
      ? `${activeDeck.subjectName} — All Modules`
      : `${activeDeck.subjectName} — ${yearFilter}`;
  }, [activeModuleId, scopeCards, activeDeck.subjectName, yearFilter]);

  const targetJumpModuleId =
    activeModuleId !== 'all' ? activeModuleId : scopeCards[0]?.moduleId ?? activeDeck.cards[0]?.moduleId;

  // Apply status filter and optional shuffle
  const visibleCards = useMemo(() => {
    const filtered = scopeCards.filter((c) => {
      const st = progress[c.id];
      if (statusFilter === 'mastered') return st === 'mastered';
      if (statusFilter === 'review') return st !== 'mastered';
      return true;
    });

    if (!shuffledOrder) return filtered;
    const rank = new Map(shuffledOrder.map((id, idx) => [id, idx]));
    return [...filtered].sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
  }, [scopeCards, progress, statusFilter, shuffledOrder]);

  // Reset card index & flip state when deck scope or filter changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setShuffledOrder(null);
    setRevealedBrowseIds({});
  }, [activeDeck.subjectId, activeModuleId, yearFilter]);

  useEffect(() => {
    setCurrentIndex((idx) => (visibleCards.length === 0 ? 0 : Math.min(idx, visibleCards.length - 1)));
    setIsFlipped(false);
    setShowHint(false);
  }, [statusFilter, visibleCards.length]);

  const masteredCount = useMemo(
    () => scopeCards.filter((c) => progress[c.id] === 'mastered').length,
    [scopeCards, progress]
  );
  const reviewCount = useMemo(
    () => scopeCards.filter((c) => progress[c.id] === 'review').length,
    [scopeCards, progress]
  );
  const masteryPct = scopeCards.length > 0 ? Math.round((masteredCount / scopeCards.length) * 100) : 0;

  const activeCard: Flashcard | undefined = visibleCards[currentIndex];

  const goPrev = useCallback(() => {
    if (visibleCards.length <= 1) return;
    setCurrentIndex((i) => (i > 0 ? i - 1 : visibleCards.length - 1));
    setIsFlipped(false);
    setShowHint(false);
  }, [visibleCards.length]);

  const goNext = useCallback(() => {
    if (visibleCards.length <= 1) return;
    setCurrentIndex((i) => (i < visibleCards.length - 1 ? i + 1 : 0));
    setIsFlipped(false);
    setShowHint(false);
  }, [visibleCards.length]);

  const handleGrade = useCallback(
    (status: CardStatus) => {
      if (!activeCard) return;
      onMarkCard(activeCard.id, status);
      if (statusFilter === 'all') {
        if (currentIndex < visibleCards.length - 1) {
          setCurrentIndex((i) => i + 1);
        }
        setIsFlipped(false);
        setShowHint(false);
      } else {
        setIsFlipped(false);
        setShowHint(false);
      }
    },
    [activeCard, onMarkCard, statusFilter, currentIndex, visibleCards.length]
  );

  const handleShuffle = () => {
    const ids = scopeCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
  };

  // Keyboard shortcuts in Deck mode
  useEffect(() => {
    if (studyLayout !== 'deck' || !activeCard) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === '1' && isFlipped) {
        e.preventDefault();
        handleGrade('review');
      } else if (e.key === '2' && isFlipped) {
        e.preventDefault();
        handleGrade('mastered');
      } else if (e.key.toLowerCase() === 'h' && activeCard.hint && !isFlipped) {
        e.preventDefault();
        setShowHint((h) => !h);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studyLayout, activeCard, isFlipped, goPrev, goNext, handleGrade]);

  const activeStatus = activeCard ? progress[activeCard.id] : undefined;
  const allBrowseRevealed =
    visibleCards.length > 0 && visibleCards.every((c) => Boolean(revealedBrowseIds[c.id]));

  const toggleRevealAllBrowse = () => {
    if (allBrowseRevealed) {
      setRevealedBrowseIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const c of visibleCards) next[c.id] = true;
      setRevealedBrowseIds(next);
    }
  };

  return (
    <div className="flex-1 min-w-0">
      <div className="max-w-[840px] mx-auto w-full pb-16 space-y-6">
        {/* Deck Header & Progress */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-[28px] font-semibold text-neutral-100 tracking-tight leading-tight text-balance">
                {scopeTitle}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-neutral-400 tabular-nums">
                <span>{scopeCards.length} cards</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{masteredCount} mastered</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{reviewCount} to review</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{masteryPct}% complete</span>
              </div>
            </div>

            {targetJumpModuleId && (
              <div className="flex items-center gap-4 shrink-0 pt-1 no-print">
                <button
                  type="button"
                  onClick={() => onOpenNotes(activeDeck.subjectId, targetJumpModuleId)}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open notes</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSyllabus(activeDeck.subjectId, targetJumpModuleId)}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open syllabus</span>
                </button>
              </div>
            )}
          </div>

          <div className="h-1.5 w-full bg-[#161616] rounded-full overflow-hidden border border-neutral-800/80">
            <div
              className="h-full bg-neutral-200 transition-all duration-300"
              style={{ width: `${masteryPct}%` }}
            />
          </div>
        </header>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 no-print">
          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <div className="flex items-center gap-1 p-1 bg-[#121212] border border-neutral-800 rounded-lg">
              {(
                [
                  { id: 'all', label: 'All Cards' },
                  { id: 'review', label: 'To Review' },
                  { id: 'mastered', label: 'Mastered' },
                ] as { id: StatusFilter; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === item.id
                      ? 'bg-neutral-100 text-neutral-950'
                      : 'text-neutral-400 hover:text-neutral-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Study Layout */}
            <div className="flex items-center gap-1 p-1 bg-[#121212] border border-neutral-800 rounded-lg">
              <button
                type="button"
                onClick={() => setStudyLayout('deck')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  studyLayout === 'deck'
                    ? 'bg-neutral-100 text-neutral-950'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                Study Deck
              </button>
              <button
                type="button"
                onClick={() => setStudyLayout('browse')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  studyLayout === 'browse'
                    ? 'bg-neutral-100 text-neutral-950'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                Browse List
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {studyLayout === 'deck' ? (
              <button
                type="button"
                onClick={handleShuffle}
                disabled={visibleCards.length <= 1}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Shuffle</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={toggleRevealAllBrowse}
                disabled={visibleCards.length === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{allBrowseRevealed ? 'Hide Answers' : 'Reveal All'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onResetDeckProgress(scopeCards.map((c) => c.id))}
              disabled={masteredCount === 0 && reviewCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-400 bg-[#121212] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-neutral-100 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Empty State */}
        {visibleCards.length === 0 ? (
          <div className="bg-[#121212] border border-neutral-800 rounded-xl p-8 text-center space-y-3">
            <p className="text-sm text-neutral-300">
              {statusFilter === 'mastered'
                ? 'No cards marked as mastered in this selection yet.'
                : statusFilter === 'review'
                  ? 'Every card in this selection is mastered.'
                  : 'No flashcards match this filter.'}
            </p>
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className="px-4 py-2 text-xs font-medium text-neutral-950 bg-neutral-100 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              Show All Cards
            </button>
          </div>
        ) : studyLayout === 'deck' && activeCard ? (
          /* Single Interactive Study Card */
          <div className="space-y-4">
            <div className="bg-[#121212] border border-neutral-800 rounded-xl p-6 sm:p-9 min-h-[340px] flex flex-col justify-between gap-6">
              {/* Quiet unboxed metadata header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate">{activeCard.moduleTitle}</span>
                  <span aria-hidden="true" className="text-neutral-600">·</span>
                  <span className="text-neutral-300 truncate">{activeCard.topic}</span>
                </div>

                <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                  {activeStatus === 'mastered' && (
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <Check className="w-3.5 h-3.5" />
                      <span>Mastered</span>
                    </span>
                  )}
                  {activeStatus === 'review' && (
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Needs Review</span>
                    </span>
                  )}
                  {!activeStatus && <span className="text-neutral-500">Unreviewed</span>}
                  <span aria-hidden="true" className="text-neutral-700">|</span>
                  <span className="text-neutral-400">
                    {currentIndex + 1} / {visibleCards.length}
                  </span>
                </div>
              </div>

              {/* Card Body (clickable area to flip) */}
              <div
                onClick={() => setIsFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    setIsFlipped((f) => !f);
                  }
                }}
                aria-label={isFlipped ? 'Show question side' : 'Reveal answer side'}
                className="flex-1 flex flex-col justify-center cursor-pointer py-2 focus:outline-none"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2">
                  Prompt
                </div>
                <div
                  className={`leading-relaxed transition-opacity duration-150 ${
                    isFlipped
                      ? 'text-sm sm:text-[15px] text-neutral-400'
                      : 'text-lg sm:text-[21px] font-medium text-neutral-100 max-w-[62ch]'
                  }`}
                >
                  <MathText text={activeCard.front} />
                </div>

                {!isFlipped && activeCard.hint && (
                  <div className="mt-5" onClick={(e) => e.stopPropagation()}>
                    {showHint ? (
                      <div className="text-[13px] text-neutral-300 bg-[#0D0D0D] border border-neutral-800 rounded-lg px-4 py-2.5 max-w-[60ch]">
                        <span className="font-medium text-neutral-100">Hint: </span>
                        <MathText text={activeCard.hint} />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowHint(true)}
                        className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-100 transition-colors cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Show hint</span>
                      </button>
                    )}
                  </div>
                )}

                {isFlipped && (
                  <div className="mt-5 pt-5 border-t border-neutral-800/80 space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      Answer
                    </div>
                    <div className="text-[15px] sm:text-[17px] leading-[1.65] text-neutral-100 max-w-[68ch]">
                      <MathText text={activeCard.back} />
                    </div>
                  </div>
                )}
              </div>

              {/* Card Action Footer */}
              <div className="pt-4 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={visibleCards.length <= 1}
                    aria-label="Previous card"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-300 bg-[#0D0D0D] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={visibleCards.length <= 1}
                    aria-label="Next card"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-300 bg-[#0D0D0D] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {!isFlipped ? (
                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    className="px-5 py-2 text-xs font-medium text-neutral-950 bg-neutral-100 rounded-lg hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Reveal Answer
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsFlipped(false)}
                      className="px-3 py-2 text-xs font-medium text-neutral-400 hover:text-neutral-100 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Hide Answer
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('review')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-amber-300 bg-[#1A1610] border border-amber-500/40 rounded-lg hover:bg-amber-950/50 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Needs Review</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('mastered')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-neutral-950 bg-emerald-400 rounded-lg hover:bg-emerald-300 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Mastered</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="text-[11px] font-mono text-neutral-500 flex flex-wrap items-center gap-x-4 gap-y-1 no-print">
              <span>Space: Flip</span>
              <span>← / →: Navigate</span>
              <span>1: Needs Review</span>
              <span>2: Mastered</span>
            </div>
          </div>
        ) : (
          /* Browse List Mode */
          <div className="space-y-3">
            {visibleCards.map((card, idx) => {
              const revealed = Boolean(revealedBrowseIds[card.id]);
              const st = progress[card.id];
              return (
                <article
                  key={card.id}
                  className="bg-[#121212] border border-neutral-800 rounded-xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                    <div className="flex items-center gap-2 min-w-0 font-mono tabular-nums">
                      <span className="text-neutral-500">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="truncate font-sans">{card.moduleTitle}</span>
                      <span aria-hidden="true" className="text-neutral-600">·</span>
                      <span className="truncate font-sans text-neutral-300">{card.topic}</span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {st === 'mastered' && (
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-mono">
                          <Check className="w-3.5 h-3.5" />
                          <span>Mastered</span>
                        </span>
                      )}
                      {st === 'review' && (
                        <span className="inline-flex items-center gap-1 text-amber-400 font-mono">
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Needs Review</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-[15px] font-medium text-neutral-100 leading-relaxed">
                    <MathText text={card.front} />
                  </div>

                  {revealed && (
                    <div className="pt-3 border-t border-neutral-800/80 text-[14px] text-neutral-300 leading-relaxed">
                      <MathText text={card.back} />
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2 no-print">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedBrowseIds((prev) => ({
                          ...prev,
                          [card.id]: !prev[card.id],
                        }))
                      }
                      className="text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {revealed ? 'Hide answer' : 'Show answer'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onMarkCard(card.id, 'review')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                          st === 'review'
                            ? 'text-amber-300 bg-[#1A1610] border-amber-500/40'
                            : 'text-neutral-400 bg-[#0D0D0D] border-neutral-800 hover:text-neutral-200'
                        }`}
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Review</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onMarkCard(card.id, 'mastered')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                          st === 'mastered'
                            ? 'text-emerald-300 bg-[#0F1E18] border-emerald-500/40'
                            : 'text-neutral-400 bg-[#0D0D0D] border-neutral-800 hover:text-neutral-200'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        <span>Mastered</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
