import React from 'react';
import { ElementData } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface Props {
  element: ElementData;
  onClick: (e: ElementData) => void;
  isHighContrast?: boolean;
  trendValue?: number;
  scale?: number;
  minimal?: boolean;
  dimmed?: boolean; // When filter is active and this element doesn't match
  isInStudyList?: boolean;
}

const ElementTile: React.FC<Props> = ({ element, onClick, isHighContrast, trendValue, scale = 1, minimal = false, dimmed = false, isInStudyList = false }) => {
  const bgColor = CATEGORY_COLORS[element.category] || '#ccc';

  const bgStyle = isHighContrast
    ? { backgroundColor: '#1f2937', border: `2px solid ${bgColor}`, color: bgColor }
    : { backgroundColor: bgColor, color: '#1f2937' };

  const containerStyle: React.CSSProperties = {
    ...bgStyle,
    fontSize: `${scale * 16}px`,
    opacity: dimmed ? 0.2 : 1,
    transition: 'opacity 0.2s ease',
  };

  return (
    <button
      onClick={() => !dimmed && onClick(element)}
      className={`
        relative w-full aspect-[4/5] p-[0.2em] flex flex-col justify-center items-center
        transition-all duration-200 transform rounded-xl
        focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-1
        overflow-hidden cursor-pointer
        ${!dimmed ? 'hover:scale-110 hover:z-10 shadow-sm hover:shadow-lg active:scale-95' : 'cursor-default pointer-events-none'}
      `}
      style={containerStyle}
      aria-label={`${element.name}, Atomic Number ${element.atomicNumber}`}
      tabIndex={dimmed ? -1 : 0}
    >
      {trendValue !== undefined && (
        <div
          className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-500"
          style={{ opacity: 0.6 - (trendValue * 0.6) }}
        />
      )}

      {/* Atomic Number - Top Left */}
      <div className="absolute top-[0.3em] left-[0.35em] text-[0.55em] font-bold opacity-80 leading-none z-10">
        {element.atomicNumber}
      </div>

      {/* Atomic Mass - Top Right (Hidden in minimal mode) */}
      {!minimal && (
        <div className="absolute top-[0.3em] right-[0.3em] text-[0.5em] font-semibold opacity-70 leading-none z-10 font-mono flex items-center gap-1">
          {isInStudyList && <div className="w-[0.5em] h-[0.5em] rounded-full bg-blue-500 shadow-sm" title="In Study List" />}
          {element.atomicMass.toFixed(2)}
        </div>
      )}
      {minimal && isInStudyList && (
           <div className="absolute top-[0.3em] right-[0.3em] w-[0.5em] h-[0.5em] rounded-full bg-blue-500 shadow-sm z-10" title="In Study List" />
      )}

      {/* Symbol - Centered */}
      <div className={`text-[1.9em] font-extrabold tracking-tighter leading-none z-10 ${minimal ? 'mb-[0.2em] mt-[0.3em]' : 'mb-[0.05em]'}`}>
        {element.symbol}
      </div>

      {/* Name - Below Symbol */}
      <div className="text-[0.62em] font-semibold truncate w-full text-center leading-tight z-10 px-[0.2em] opacity-90">
        {element.name}
      </div>
    </button>
  );
};

export default ElementTile;