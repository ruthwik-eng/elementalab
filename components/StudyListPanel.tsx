import React from 'react';
import { ALL_ELEMENTS, CATEGORY_COLORS } from '../constants';

interface StudyListPanelProps {
    isOpen: boolean;
    onClose: () => void;
    studyList: number[];
    onRemove: (atomicNumber: number) => void;
}

const StudyListPanel: React.FC<StudyListPanelProps> = ({ isOpen, onClose, studyList, onRemove }) => {
    const studiedElements = ALL_ELEMENTS.filter(e => studyList.includes(e.atomicNumber));

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Slide-in Panel */}
            <div className={`
                fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-900 z-50 shadow-2xl
                flex flex-col transition-transform duration-300 ease-out
                ${isOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                {/* Panel Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Study List</h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {studiedElements.length} element{studiedElements.length !== 1 ? 's' : ''} saved
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Empty State */}
                {studiedElements.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">No elements yet</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                            Open any element and click "Add to Study List", or press <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs font-mono">F</kbd> to bookmark it.
                        </p>
                    </div>
                )}

                {/* Element List */}
                {studiedElements.length > 0 && (
                    <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800">
                        {studiedElements.map(element => {
                            const color = CATEGORY_COLORS[element.category] || '#6366f1';
                            return (
                                <div
                                    key={element.atomicNumber}
                                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                                >
                                    {/* Symbol tile */}
                                    <div
                                        className="w-11 h-11 rounded-xl flex flex-col items-center justify-center flex-shrink-0 shadow-sm"
                                        style={{ backgroundColor: color }}
                                    >
                                        <div className="text-[0.55rem] text-gray-900/70 font-medium leading-none">{element.atomicNumber}</div>
                                        <div className="text-base font-black text-gray-900 leading-none">{element.symbol}</div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="font-semibold text-gray-900 dark:text-white text-sm">{element.name}</div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{element.category}</div>
                                    </div>

                                    {/* Remove button */}
                                    <button
                                        onClick={() => onRemove(element.atomicNumber)}
                                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                                        title="Remove from study list"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Footer with clear button */}
                {studiedElements.length > 0 && (
                    <div className="border-t border-gray-200 dark:border-gray-800 p-4">
                        <button
                            onClick={() => { studiedElements.forEach(e => onRemove(e.atomicNumber)); }}
                            className="w-full py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                        >
                            Clear All
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default StudyListPanel;
