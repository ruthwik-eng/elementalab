import React, { useMemo } from 'react';
import { ElementData } from '../types';
import ElementTile from './ElementTile';
import { ALL_ELEMENTS } from '../constants';

interface Props {
  onSelectElement: (e: ElementData) => void;
  filterMode?: string;
  isHighContrast: boolean;
  trendValues?: Record<number, number>;
  mobileView?: 'scientific' | 'grid';
  studyList?: number[];
}

const BASE_TABLE_WIDTH = 900;

// Determines if an element passes the current filter
const passesFilter = (element: ElementData, filterMode: string): boolean => {
  if (!filterMode || filterMode === 'all') return true;
  if (filterMode === 'solid') return element.stateAtSTP === 'solid';
  if (filterMode === 'liquid') return element.stateAtSTP === 'liquid';
  if (filterMode === 'gas') return element.stateAtSTP === 'gas';
  if (filterMode === 'metal') return element.metallicity === 'metal';
  if (filterMode === 'nonmetal') return element.metallicity === 'nonmetal';
  if (filterMode === 'metalloid') return element.metallicity === 'metalloid';
  if (filterMode === 'natural') return element.natural === true;
  if (filterMode === 'synthetic') return element.natural === false;
  return true;
};

const PeriodicTable: React.FC<Props> = ({ onSelectElement, filterMode = 'all', isHighContrast, trendValues, mobileView = 'grid', studyList = [] }) => {
  // Desktop scientific grid
  const scientificGridCells = useMemo(() => {
    const sorted = [...ALL_ELEMENTS].sort((a, b) => a.atomicNumber - b.atomicNumber);
    return sorted.map(element => {
      let col = element.group;
      let row = element.period;
      let marginTop: string | undefined;
      if (element.category === 'Lanthanide') {
        row = 9; col = (element.atomicNumber - 57) + 3; marginTop = '3rem';
      } else if (element.category === 'Actinide') {
        row = 10; col = (element.atomicNumber - 89) + 3;
      }
      const dimmed = !passesFilter(element, filterMode);
      const trend = trendValues?.[element.atomicNumber];
      return (
        <div key={element.atomicNumber} style={{ gridColumn: col, gridRow: row, marginTop }}>
          <ElementTile
            element={element}
            onClick={onSelectElement}
            isHighContrast={isHighContrast}
            trendValue={trend}
            scale={1}
            minimal={false}
            dimmed={dimmed}
            isInStudyList={studyList.includes(element.atomicNumber)}
          />
        </div>
      );
    });
  }, [onSelectElement, isHighContrast, trendValues, filterMode]);

  // Mobile grid
  const mobileGridCells = useMemo(() => {
    const sorted = [...ALL_ELEMENTS].sort((a, b) => a.atomicNumber - b.atomicNumber);
    return sorted.map(element => {
      const dimmed = !passesFilter(element, filterMode);
      const trend = trendValues?.[element.atomicNumber];
      return (
        <div key={element.atomicNumber}>
          <ElementTile
            element={element}
            onClick={onSelectElement}
            isHighContrast={isHighContrast}
            trendValue={trend}
            scale={0.85}
            minimal={true}
            dimmed={dimmed}
            isInStudyList={studyList.includes(element.atomicNumber)}
          />
        </div>
      );
    });
  }, [onSelectElement, isHighContrast, trendValues, filterMode]);

  // Mobile scientific view (smaller scale)
  const mobileScientificCells = useMemo(() => {
    const sorted = [...ALL_ELEMENTS].sort((a, b) => a.atomicNumber - b.atomicNumber);
    return sorted.map(element => {
      let col = element.group;
      let row = element.period;
      let marginTop: string | undefined;
      if (element.category === 'Lanthanide') {
        row = 9; col = (element.atomicNumber - 57) + 3; marginTop = '3rem';
      } else if (element.category === 'Actinide') {
        row = 10; col = (element.atomicNumber - 89) + 3;
      }
      const dimmed = !passesFilter(element, filterMode);
      const trend = trendValues?.[element.atomicNumber];
      return (
        <div key={element.atomicNumber} style={{ gridColumn: col, gridRow: row, marginTop }}>
          <ElementTile
            element={element}
            onClick={onSelectElement}
            isHighContrast={isHighContrast}
            trendValue={trend}
            scale={0.75}
            minimal={false}
            dimmed={dimmed}
            isInStudyList={studyList.includes(element.atomicNumber)}
          />
        </div>
      );
    });
  }, [onSelectElement, isHighContrast, trendValues, filterMode]);

  return (
    <>
      {/* DESKTOP LAYOUT */}
      <div className="hidden md:block relative w-full">
        <div className="w-full overflow-x-auto overflow-y-hidden pb-8 px-2 md:px-4 no-scrollbar">
          <div className="mx-auto" style={{ minWidth: `${BASE_TABLE_WIDTH}px`, width: 'fit-content' }}>
            <div className="grid grid-cols-18 gap-1 md:gap-1.5 mb-8 select-none">
              {scientificGridCells}
              {/* Lanthanide/Actinide placeholder labels */}
              <div style={{ gridColumn: 3, gridRow: 6 }}
                className="flex items-center justify-center text-gray-400 dark:text-gray-600 border border-gray-200 dark:border-gray-700/50 rounded-md bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 cursor-help text-[0.6rem]"
                title="Lanthanides (57-71)">57-71</div>
              <div style={{ gridColumn: 3, gridRow: 7 }}
                className="flex items-center justify-center text-gray-400 dark:text-gray-600 border border-gray-200 dark:border-gray-700/50 rounded-md bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 cursor-help text-[0.6rem]"
                title="Actinides (89-103)">89-103</div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE LAYOUT */}
      <div className="md:hidden">
        {mobileView === 'scientific' ? (
          <div className="w-full overflow-x-auto overflow-y-hidden pb-8 px-2 no-scrollbar cursor-grab">
            <div className="mx-auto" style={{ minWidth: `${BASE_TABLE_WIDTH}px`, width: 'fit-content' }}>
              <div className="grid grid-cols-18 gap-1 mb-8 select-none">
                {mobileScientificCells}
              </div>
            </div>
          </div>
        ) : (
          <div className="px-2 pb-8">
            <div className="grid grid-cols-5 gap-1.5 select-none">
              {mobileGridCells}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PeriodicTable;