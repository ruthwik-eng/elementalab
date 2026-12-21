import React, { useState, useMemo, Suspense, useCallback } from 'react';
import { ElementData } from '../types';
import { ALL_ELEMENTS, CATEGORY_COLORS } from '../constants';
import { useProfile } from '../contexts/ProfileContext';
import ElementModal from '../components/ElementModal';

const PeriodicTable = React.lazy(() => import('../components/PeriodicTable'));

type FilterMode = string;

interface HomePageProps {
    filterMode: FilterMode;
    studyList: number[];
    onToggleStudyList: (atomicNumber: number) => void;
    externalSelectedElement?: ElementData | null;
    clearExternalSelection?: () => void;
}

const matchesFilter = (element: ElementData, filter: FilterMode): boolean => {
    if (filter === 'all') return true;
    if (filter === 'solid') return element.stateAtSTP === 'solid';
    if (filter === 'liquid') return element.stateAtSTP === 'liquid';
    if (filter === 'gas') return element.stateAtSTP === 'gas';
    if (filter === 'metal') return element.metallicity === 'metal';
    if (filter === 'nonmetal') return element.metallicity === 'nonmetal';
    if (filter === 'metalloid') return element.metallicity === 'metalloid';
    if (filter === 'natural') return element.natural === true;
    if (filter === 'synthetic') return element.natural === false;
    return true;
};

const HomePage: React.FC<HomePageProps> = ({ filterMode, studyList, onToggleStudyList, externalSelectedElement, clearExternalSelection }) => {
    const { preferences } = useProfile();
    const isHighContrast = preferences.highContrast;

    const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);

    // Watch for external selections (e.g. from the top search bar)
    React.useEffect(() => {
        if (externalSelectedElement) {
            setSelectedElement(externalSelectedElement);
            clearExternalSelection?.();
        }
    }, [externalSelectedElement, clearExternalSelection]);

    const handleCloseModal = useCallback(() => setSelectedElement(null), []);
    const handleSelectElement = useCallback((element: ElementData) => setSelectedElement(element), []);

    const handleNavigate = useCallback((direction: 'next' | 'prev') => {
        if (!selectedElement) return;
        const filteredElements = ALL_ELEMENTS.filter(e => matchesFilter(e, filterMode));
        const currentIndex = filteredElements.findIndex(e => e.atomicNumber === selectedElement.atomicNumber);
        if (currentIndex === -1) {
            // If current element is filtered out, just find it in all elements
            const allIdx = ALL_ELEMENTS.findIndex(e => e.atomicNumber === selectedElement.atomicNumber);
            const nextIdx = direction === 'next'
                ? (allIdx + 1) % ALL_ELEMENTS.length
                : (allIdx - 1 + ALL_ELEMENTS.length) % ALL_ELEMENTS.length;
            setSelectedElement(ALL_ELEMENTS[nextIdx]);
            return;
        }
        const nextIdx = direction === 'next'
            ? (currentIndex + 1) % filteredElements.length
            : (currentIndex - 1 + filteredElements.length) % filteredElements.length;
        setSelectedElement(filteredElements[nextIdx]);
    }, [selectedElement, filterMode]);

    const handleNext = useCallback(() => handleNavigate('next'), [handleNavigate]);
    const handlePrev = useCallback(() => handleNavigate('prev'), [handleNavigate]);

    return (
        <>
            {/* Main Content */}
            <Suspense fallback={
                <div className="flex h-64 items-center justify-center">
                    <div className="animate-pulse text-gray-400">Loading periodic table...</div>
                </div>
            }>
                <PeriodicTable
                    onSelectElement={handleSelectElement}
                    filterMode={filterMode}
                    isHighContrast={isHighContrast}
                    trendValues={{}}
                    studyList={studyList}
                    mobileView={preferences.mobileLayout}
                />
            </Suspense>

            {/* Category Legend */}
            <div className="max-w-6xl mx-auto px-4 pb-12 mt-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Categories</h3>
                <div className="flex flex-wrap gap-2">
                    {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
                        <div key={cat} className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-full px-3 py-1 border border-gray-200 dark:border-gray-700 shadow-sm">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
                            <span className="text-[10px] md:text-xs text-gray-700 dark:text-gray-300 whitespace-nowrap">{cat}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Element Detail Modal */}
            <ElementModal
                element={selectedElement}
                onClose={handleCloseModal}
                onToggleStudyList={onToggleStudyList}
                isInStudyList={selectedElement ? studyList.includes(selectedElement.atomicNumber) : false}
                onNext={handleNext}
                onPrev={handlePrev}
            />
        </>
    );
};

export default HomePage;
