import React, { useEffect, useRef } from 'react';
import { useGamification } from '../contexts/GamificationContext';
import { ElementData } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { XP_VALUES } from '../services/gamificationService';
import ShellDiagram from './ShellDiagram';
import GeminiPanel from './GeminiPanel';

// Track viewed elements per session for XP
const viewedElementsSession = new Set<number>();

interface Props {
  element: ElementData | null;
  onClose: () => void;
  onToggleStudyList: (atomicNumber: number) => void;
  isInStudyList: boolean;
  onNext: () => void;
  onPrev: () => void;
}

const Section: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="mb-5">
    <div className="flex items-center gap-2 mb-3">
      <span className="text-blue-500">{icon}</span>
      <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">{title}</h3>
    </div>
    {children}
  </div>
);

const Chip: React.FC<{ label: string }> = ({ label }) => {
    // Basic super script formatting for isotopes like "14C", "63Cu"
    const match = label.match(/^(\d+)([a-zA-Z]+)$/);
    if (match) {
        return (
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-none shadow-sm">
                <sup className="text-[10px] mr-0.5 mt-0.5 leading-none">{match[1]}</sup>
                {match[2]}
            </span>
        );
    }

    return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
            {label}
        </span>
    );
};

const ElementModal: React.FC<Props> = ({ element, onClose, onToggleStudyList, isInStudyList, onNext, onPrev }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const lastElementId = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);
  const minSwipeDistance = 50;
  const maxVerticalSwipe = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndX.current = null;
    touchEndY.current = null;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };
  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const xDist = touchStartX.current - touchEndX.current;
    const yDist = Math.abs((touchStartY.current || 0) - (touchEndY.current || 0));
    if (yDist > maxVerticalSwipe) return;
    if (xDist > minSwipeDistance) onNext();
    else if (xDist < -minSwipeDistance) onPrev();
  };

  const { addUserXP } = useGamification();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
      if (isInput) { if (e.key === 'Escape') target.blur(); return; }
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'f' || e.key === 'F') element && onToggleStudyList(element.atomicNumber);
    };
    window.addEventListener('keydown', handleKeyDown);

    const currentId = element?.atomicNumber || null;
    if (currentId && !viewedElementsSession.has(currentId)) {
      viewedElementsSession.add(currentId);
      if (viewedElementsSession.size % XP_VALUES.ELEMENT_VIEW_BATCH_SIZE === 0) {
        addUserXP(XP_VALUES.ELEMENT_VIEW_BATCH);
      }
    }

    const activeEl = document.activeElement;
    const isTextInput = activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement || (activeEl as HTMLElement)?.isContentEditable;
    const isFocusInModal = modalRef.current?.contains(activeEl);
    if (element && modalRef.current && (!isFocusInModal && !isTextInput || currentId !== lastElementId.current)) {
      modalRef.current.focus();
      lastElementId.current = currentId;
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [element, onClose, onNext, onPrev, addUserXP, onToggleStudyList]);

  if (!element) return null;

  const color = CATEGORY_COLORS[element.category] || '#6366f1';

  // Format temperature
  const fmtTemp = (k?: number) => k != null ? `${k.toFixed(2)} K` : 'N/A';
  const fmtDensity = (d?: number) => d != null ? `${d} g/cm³` : 'N/A';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={modalRef}
        className="bg-white dark:bg-gray-900 w-full h-full md:h-auto md:max-w-2xl md:max-h-[90vh] overflow-y-auto md:rounded-2xl shadow-2xl border-none md:border border-gray-200 dark:border-gray-700 relative flex flex-col no-scrollbar outline-none touch-pan-y"
        tabIndex={-1}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Mobile sticky header */}
        <div className="md:hidden sticky top-0 z-20 flex justify-between items-center px-4 py-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <h2 className="font-bold text-lg text-gray-900 dark:text-white">{element.name}</h2>
          <button onClick={onClose} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Desktop close button */}
        <button
          onClick={onClose}
          className="hidden md:flex absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors shadow"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* === ELEMENT HEADER CARD === */}
        <div className="p-5 md:p-6 flex items-start gap-4" style={{ background: `linear-gradient(135deg, ${color}22, ${color}08)` }}>
          {/* Element symbol box */}
          <div
            className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-2xl flex flex-col items-center justify-center shadow-lg text-white font-black"
            style={{ backgroundColor: color }}
          >
            <div className="text-xs opacity-80 font-normal">{element.atomicNumber}</div>
            <div className="text-3xl md:text-4xl font-black leading-none">{element.symbol}</div>
            <div className="text-[0.6rem] font-semibold opacity-80 mt-0.5">{element.atomicMass.toFixed(2)}</div>
          </div>

          {/* Element name + metadata */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white">{element.name}</h2>
              <span
                className="px-2 py-0.5 text-xs font-bold rounded-full text-white"
                style={{ backgroundColor: color }}
              >{element.category}</span>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400 mt-1">
              <span><strong className="text-gray-700 dark:text-gray-300">Group</strong> {element.group}</span>
              <span><strong className="text-gray-700 dark:text-gray-300">Period</strong> {element.period}</span>
              <span><strong className="text-gray-700 dark:text-gray-300">Block</strong> {element.block.toUpperCase()}</span>
              <span className="capitalize"><strong className="text-gray-700 dark:text-gray-300">State</strong> {element.stateAtSTP}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {element.oxidationStates.slice(0, 4).map(s => (
                <span key={s} className="text-[0.7rem] px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400">
                  {s > 0 ? `+${s}` : s}
                </span>
              ))}
              {element.electronConfiguration && (
                <span className="text-[0.65rem] px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-600 font-mono text-gray-500 dark:text-gray-400 max-w-full truncate">
                  {element.electronConfiguration}
                </span>
              )}
            </div>
          </div>

        </div>

        <div className="h-px bg-gray-100 dark:bg-gray-800" />

        {/* === SCROLLABLE CONTENT === */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-1 no-scrollbar pb-24 md:pb-6">

          {/* 1. Physical Properties */}
          <Section icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          } title="Physical Properties">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Density', value: fmtDensity(element.density) },
                { label: 'Melting Point', value: fmtTemp(element.meltingPointK) },
                { label: 'Boiling Point', value: fmtTemp(element.boilingPointK) },
              ].map(prop => (
                <div key={prop.label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{prop.label}</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-white">{prop.value}</div>
                </div>
              ))}
            </div>
            {element.electronegativity != null && (
              <div className="mt-2 flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span>Electronegativity: <strong className="text-gray-900 dark:text-white">{element.electronegativity}</strong></span>
                {element.atomicRadius && <span>• Atomic Radius: <strong className="text-gray-900 dark:text-white">{element.atomicRadius} pm</strong></span>}
              </div>
            )}
          </Section>

          {/* 2. Discovery */}
          <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
          <Section icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          } title="Discovery">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 space-y-1.5">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-bold text-lg text-gray-900 dark:text-white">{element.discovered.year}</span>
                {element.discovered.discoverer && element.discovered.discoverer !== 'Unknown' && (
                  <span className="ml-2 text-blue-600 dark:text-blue-400">by {element.discovered.discoverer}</span>
                )}
              </div>
              {element.discovered.etymology && (
                <div className="text-xs text-gray-500 dark:text-gray-400 italic">{element.discovered.etymology}</div>
              )}
              <div className="mt-2 flex gap-2 flex-wrap">
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${element.natural ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400'}`}>
                  {element.natural ? 'Natural' : 'Synthetic'}
                </span>
              </div>
            </div>
          </Section>

          {/* 3. Common Uses */}
          {element.uses && element.uses.length > 0 && (
            <>
              <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
              <Section icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              } title="Common Uses">
                <div className="flex flex-wrap gap-2">
                  {element.uses.map(use => <Chip key={use} label={use} />)}
                </div>
              </Section>
            </>
          )}

          {/* 4. Memory Tip */}
          {element.mnemonic && (
            <>
              <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
              <Section icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              } title="Memory Tip">
                <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-100 dark:border-teal-800 rounded-xl p-4 text-sm text-teal-800 dark:text-teal-200 italic">
                  {element.mnemonic}
                </div>
              </Section>
            </>
          )}

          {/* 5. Common Isotopes */}
          {element.commonIsotopes && element.commonIsotopes.length > 0 && (
            <>
              <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
              <Section icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              } title="Common Isotopes">
                <div className="flex flex-wrap gap-2">
                  {element.commonIsotopes.map(iso => <Chip key={iso} label={iso} />)}
                </div>
              </Section>
            </>
          )}

          {/* Gemini AI Panel */}
          <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />

          {/* 6. Electron Shell Diagram */}
          <Section icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 100 20 10 10 0 000-20z M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          } title="Electron Shell Diagram">
            <div className="flex justify-center bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
              <ShellDiagram element={element} />
            </div>
          </Section>

          <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
          <GeminiPanel element={element} />
        </div>

        {/* === BOTTOM ACTION BAR === */}
        <div className="sticky bottom-0 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-5 py-4 flex items-center gap-3">
          <button
            onClick={() => onToggleStudyList(element.atomicNumber)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm flex-1 justify-center ${
              isInStudyList
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/25 shadow-md'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <svg className="w-4 h-4" fill={isInStudyList ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            {isInStudyList ? 'In Study List' : 'Add to Study List'}
          </button>
          <div className="hidden md:flex gap-2">
            <button onClick={onPrev} className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium transition-colors">← Prev</button>
            <button onClick={onNext} className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium transition-colors">Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElementModal;