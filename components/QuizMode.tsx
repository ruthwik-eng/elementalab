import React, { useState, useEffect } from 'react';
import { useGamification } from '../contexts/GamificationContext';
import { QuizQuestion } from '../types';
import { ALL_ELEMENTS } from '../constants';
import { XP_VALUES } from '../services/gamificationService';

interface Props {
  onExit: () => void;
}

const QUESTIONS_COUNT = 10;

const QuizMode: React.FC<Props> = ({ onExit }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const generateQuestions = () => {
    const shuffled = [...ALL_ELEMENTS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, QUESTIONS_COUNT);

    const newQuestions: QuizQuestion[] = selected.map((element, index) => {
      const typeRoll = Math.random();
      let type: QuizQuestion['type'] = 'nameToSymbol';
      let question = '';
      let answer = '';

      if (typeRoll < 0.33) {
        type = 'nameToSymbol';
        question = `What is the chemical symbol for ${element.name}?`;
        answer = element.symbol;
      } else if (typeRoll < 0.66) {
        type = 'symbolToGroup';
        question = `Which element has the symbol "${element.symbol}"?`;
        answer = element.name;
      } else {
        type = 'stateToElement';
        question = `${element.symbol} (${element.name}) belongs to which group?`;
        answer = element.group.toString();
      }

      const distractors = shuffled
        .filter(e => e.atomicNumber !== element.atomicNumber)
        .slice(0, 3)
        .map(e => {
          if (type === 'nameToSymbol') return e.symbol;
          if (type === 'symbolToGroup') return e.name;
          return e.group.toString();
        });

      const options = [...distractors, answer].sort(() => 0.5 - Math.random());

      return { id: `q-${index}`, type, question, options, correctAnswer: answer };
    });

    setQuestions(newQuestions);
    setCurrentIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  const { addUserXP, checkBadgeUnlocks } = useGamification();

  useEffect(() => { generateQuestions(); }, []);

  const handleAnswer = (option: string) => {
    if (selectedOption) return;
    setSelectedOption(option);
    const correct = option === questions[currentIndex].correctAnswer;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setShowScore(true);
      const xpEarned = score * XP_VALUES.PER_CORRECT_QUIZ_ANSWER;
      if (xpEarned > 0) addUserXP(xpEarned);
      checkBadgeUnlocks({ type: 'quiz', value: 1 });
      if (score === questions.length) checkBadgeUnlocks({ type: 'perfect_quiz', value: 1 });
    }
  };

  if (questions.length === 0) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-gray-400 animate-pulse">Generating questions...</div>
    </div>
  );

  // === SCORE SCREEN ===
  if (showScore) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] p-6">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl text-center max-w-md w-full border border-gray-100 dark:border-gray-700">
          <div className="text-6xl mb-4">{pct === 100 ? '🏆' : pct >= 60 ? '🎉' : '📚'}</div>
          <h2 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white">Quiz Complete!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
            {pct === 100 ? 'Perfect score! You nailed it.' : pct >= 60 ? 'Great job! Keep studying.' : 'Keep practicing — you\'ll get there!'}
          </p>
          <div className="text-5xl font-black mb-1" style={{ color: pct === 100 ? '#22c55e' : pct >= 60 ? '#3b82f6' : '#f59e0b' }}>
            {score}/{questions.length}
          </div>
          <div className="text-sm text-gray-400 mb-8">{pct}% correct</div>
          <div className="flex flex-col gap-3">
            <button onClick={generateQuestions} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors">
              Play Again
            </button>
            <button onClick={onExit} className="w-full py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-xl font-semibold transition-colors">
              Back to Table
            </button>
          </div>
        </div>
      </div>
    );
  }

  // === ACTIVE QUIZ ===
  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Quiz Mode</div>
        <div className="text-sm font-bold text-gray-700 dark:text-gray-300">
          Score: {score}/{currentIndex}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full mb-8 overflow-hidden">
        <div
          className="bg-blue-600 h-full rounded-full transition-all duration-500"
          style={{ width: `${(currentIndex / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white leading-snug">
          {currentQ.question}
        </h3>

        {/* 2×2 Answer Grid */}
        <div className="grid grid-cols-2 gap-3">
          {currentQ.options.map((option, idx) => {
            let classes = 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200';
            let indicator = '';

            if (selectedOption) {
              if (option === currentQ.correctAnswer) {
                classes = 'bg-green-50 dark:bg-green-900/30 border-green-400 text-green-800 dark:text-green-300';
                indicator = ' ✓';
              } else if (option === selectedOption) {
                classes = 'bg-red-50 dark:bg-red-900/30 border-red-400 text-red-700 dark:text-red-300';
                indicator = ' ✗';
              } else {
                classes = 'opacity-40 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-500';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={!!selectedOption}
                className={`p-4 rounded-xl border-2 text-sm md:text-base font-semibold transition-all duration-200 text-center ${classes}`}
              >
                {option}{indicator}
              </button>
            );
          })}
        </div>

        {/* Explanation on wrong answer */}
        {selectedOption && !isCorrect && (
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 rounded-xl p-3 italic">
            Correct answer: <strong className="text-green-600 dark:text-green-400">{currentQ.correctAnswer}</strong>
          </div>
        )}
      </div>

      {/* Next Question Button */}
      {selectedOption && (
        <button
          onClick={nextQuestion}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-base shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
        >
          {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default QuizMode;
