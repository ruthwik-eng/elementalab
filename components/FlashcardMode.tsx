import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useGamification } from '../contexts/GamificationContext';
import { ElementData } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { XP_VALUES } from '../services/gamificationService';

interface Props {
  elements: ElementData[];
  onExit: () => void;
}

const FlashcardMode: React.FC<Props> = ({ elements, onExit }) => {
  // Filter out placeholders if needed, or just use all
  const studySet = useMemo(() => elements.filter(e => e.symbol !== '??'), [elements]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Touch state for swipe detection
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  // Streak Tracking
  const { checkStreak, checkBadgeUnlocks, addUserXP } = useGamification();
  const [viewedElements, setViewedElements] = useState<Set<number>>(new Set());
  const hasTriggeredStreak = React.useRef(false);

  useEffect(() => {
    const currentElement = studySet[currentIndex];
    if (currentElement && !viewedElements.has(currentElement.atomicNumber)) {
      const newSet = new Set(viewedElements);
      newSet.add(currentElement.atomicNumber);
      setViewedElements(newSet);

      if (newSet.size >= 5 && !hasTriggeredStreak.current) {
        hasTriggeredStreak.current = true;
        checkStreak();
        // Check for streak-related badges immediately
        checkBadgeUnlocks({ type: 'streak', value: 0 });
      }

      // Check for Batch XP (Every 10 unique cards)
      if (newSet.size % XP_VALUES.FLASHCARD_BATCH_SIZE === 0) {
        addUserXP(XP_VALUES.FLASHCARD_BATCH);
      }
    }
  }, [currentIndex, studySet, viewedElements, checkStreak, checkBadgeUnlocks, addUserXP]);

  const current = studySet[currentIndex];
  const color = CATEGORY_COLORS[current?.category] || '#ccc';

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    // Small delay to allow flip animation to start if needed, 
    // or just a smoother transition feeling
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % studySet.length);
    }, 200);
  }, [studySet.length]);

  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + studySet.length) % studySet.length);
    }, 200);
  }, [studySet.length]);

  // Touch Handlers
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        onExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onExit]);

  if (!current) return null;

  return (
    <div
      className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] p-4 transition-colors duration-300"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-gray-500 dark:text-gray-400">
        <button onClick={onExit} className="hover:text-gray-900 dark:hover:text-white flex items-center space-x-2 transition-colors">
          <span>← Back to Table</span>
        </button>
        <span>Card {currentIndex + 1} of {studySet.length}</span>
      </div>

      <div
        className="relative w-full max-w-md aspect-[3/4] cursor-pointer perspective group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div
          className={`w-full h-full duration-500 preserve-3d absolute transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 backface-hidden rounded-xl shadow-2xl flex flex-col items-center justify-center bg-white dark:bg-gray-800 border-4 border-gray-200 dark:border-gray-700 transition-colors"
          >
            <div className="text-9xl font-bold text-gray-900 dark:text-white">{current.symbol}</div>
            <div className="text-2xl text-gray-500 dark:text-gray-400 mt-4">{current.atomicNumber}</div>
            <div className="absolute bottom-8 text-gray-400 dark:text-gray-600 text-sm uppercase tracking-widest">Tap or Space to Flip</div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl shadow-2xl flex flex-col items-center justify-center p-8 text-center"
            style={{ backgroundColor: color }}
          >
            <div className="text-gray-900">
              <h2 className="text-4xl font-bold mb-2">{current.name}</h2>
              <p className="text-xl font-medium mb-6">{current.category}</p>

              <div className="bg-white/30 rounded-lg p-4 backdrop-blur-sm mb-6 text-sm text-left space-y-2">
                <div className="flex justify-between"><span>Mass:</span> <b>{current.atomicMass}</b></div>
                <div className="flex justify-between"><span>Group:</span> <b>{current.group}</b></div>
                <div className="flex justify-between"><span>State:</span> <b>{current.stateAtSTP}</b></div>
                <div className="flex justify-between"><span>Valence:</span> <b>{current.electronConfiguration.split(' ').pop()}</b></div>
              </div>

              <div className="italic font-medium text-lg">
                "{current.mnemonic}"
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex space-x-8">
        <button
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className="bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 p-4 rounded-full transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white"
          title="Previous (Left Arrow)"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className="bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 p-4 rounded-full transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white"
          title="Next (Right Arrow)"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <p className="mt-4 text-gray-500 text-sm">Swipe or use arrows to navigate • Spacebar to flip</p>
    </div>
  );
};

export default FlashcardMode;
