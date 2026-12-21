import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ALL_ELEMENTS, CATEGORY_COLORS } from '../constants';
import { ElementData } from '../types';

interface SearchBarProps {
    onSelectElement: (element: ElementData) => void;
    placeholder?: string;
    className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSelectElement, placeholder = "Search elements...", className = '' }) => {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);

    // Filter elements based on query (by symbol, name, or atomic number)
    const filteredElements = useMemo(() => {
        if (!query.trim()) return [];
        const q = query.toLowerCase();
        return ALL_ELEMENTS.filter(e => 
            e.name.toLowerCase().includes(q) || 
            e.symbol.toLowerCase().includes(q) ||
            e.atomicNumber.toString() === q
        ).slice(0, 10); // Limit to 10 results
    }, [query]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (element: ElementData) => {
        onSelectElement(element);
        setQuery('');
        setIsOpen(false);
        setFocusedIndex(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setFocusedIndex(prev => (prev < filteredElements.length - 1 ? prev + 1 : prev));
                break;
            case 'ArrowUp':
                e.preventDefault();
                setFocusedIndex(prev => (prev > 0 ? prev - 1 : 0));
                break;
            case 'Enter':
                e.preventDefault();
                if (focusedIndex >= 0 && focusedIndex < filteredElements.length) {
                    handleSelect(filteredElements[focusedIndex]);
                } else if (filteredElements.length === 1) {
                    handleSelect(filteredElements[0]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                break;
        }
    };

    return (
        <div className={`relative group w-40 lg:w-64 ${className}`} ref={containerRef}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>
            <input
                type="text"
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    setIsOpen(true);
                    setFocusedIndex(-1);
                }}
                onFocus={() => query.trim() && setIsOpen(true)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className="block w-full pl-9 pr-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-gray-800 transition-all border-transparent"
            />

            {/* Dropdown Results */}
            {isOpen && filteredElements.length > 0 && (
                <div className="absolute top-full mt-2 w-full max-h-80 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-2xl z-50 py-2 no-scrollbar">
                    {filteredElements.map((element, index) => {
                        const color = CATEGORY_COLORS[element.category] || '#6366f1';
                        const isFocused = index === focusedIndex;
                        
                        return (
                            <div
                                key={element.atomicNumber}
                                onClick={() => handleSelect(element)}
                                onMouseEnter={() => setFocusedIndex(index)}
                                className={`
                                    flex items-center gap-3 px-3 py-2 cursor-pointer transition-colors
                                    ${isFocused ? 'bg-blue-50/80 dark:bg-gray-700/80' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}
                                    ${index !== filteredElements.length - 1 ? 'border-b border-gray-100 dark:border-gray-700/50' : ''}
                                `}
                            >
                                <div 
                                    className="w-8 h-8 rounded shrink-0 flex items-center justify-center font-bold text-white shadow-sm flex-col"
                                    style={{ backgroundColor: color }}
                                >
                                    <span className="text-xs leading-none">{element.symbol}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                        {element.name}
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 flex justify-between">
                                        <span>No. {element.atomicNumber}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
            {isOpen && query.trim() && filteredElements.length === 0 && (
                <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-xl z-50 p-4 text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">No elements found.</p>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
