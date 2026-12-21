import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import { ElementData } from '../types';
import ProfileMenu from './ProfileMenu';
import StreakBadge from './StreakBadge';
import SearchBar from './SearchBar';

interface AppHeaderProps {
    isDark: boolean;
    isHighContrast: boolean;
    toggleDarkMode: () => void;
    toggleHighContrast: () => void;
    onDeleteAccountClick: () => void;
    filterMode: string;
    onFilterChange: (mode: string) => void;
    studyListCount: number;
    onStudyListClick?: () => void;
    onSearchSelect?: (element: ElementData) => void;
}

const FILTER_OPTIONS = [
    { value: 'all', label: 'All Elements' },
    { value: 'solid', label: 'Solids' },
    { value: 'liquid', label: 'Liquids' },
    { value: 'gas', label: 'Gases' },
    { value: 'metal', label: 'Metals' },
    { value: 'nonmetal', label: 'Nonmetals' },
    { value: 'metalloid', label: 'Metalloids' },
    { value: 'natural', label: 'Natural' },
    { value: 'synthetic', label: 'Synthetic' },
];

const AppHeader: React.FC<AppHeaderProps> = ({
    isDark, isHighContrast, toggleDarkMode, toggleHighContrast, onDeleteAccountClick,
    filterMode, onFilterChange, studyListCount, onStudyListClick, onSearchSelect
}) => {
    const { userProfile } = useProfile();
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;
    const [filterOpen, setFilterOpen] = useState(false);
    const desktopFilterRef = useRef<HTMLDivElement>(null);
    const mobileFilterRef = useRef<HTMLDivElement>(null);
    const [logoSpinning, setLogoSpinning] = useState(false);

    const handleLogoClick = useCallback(() => {
        navigate('/');
        setLogoSpinning(true);
        setTimeout(() => setLogoSpinning(false), 600);
    }, [navigate]);

    useEffect(() => {
        if (!filterOpen) return;

        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target;
            if (target instanceof Node &&
                !desktopFilterRef.current?.contains(target) &&
                !mobileFilterRef.current?.contains(target)) {
                setFilterOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [filterOpen]);

    const currentFilterLabel = FILTER_OPTIONS.find(o => o.value === filterMode)?.label || 'All Elements';

    const tabs = [
        {
            label: 'Table',
            path: '/',
            icon: (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            )
        },
        {
            label: 'Flashcards',
            path: '/flashcards',
            icon: (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
            )
        },
        {
            label: 'Quiz',
            path: '/quiz',
            icon: (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            )
        },
    ];

    const isTablePage = currentPath === '/';

    return (
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
            {/* Top row: Logo + shortcuts + dark mode + profile */}
            <div className="px-4 md:px-6 py-3 flex items-center justify-between gap-4">
                {/* Left: Logo + Title */}
                <div className="flex items-center gap-3 cursor-pointer shrink-0 group" onClick={handleLogoClick}>
                    <div className={`
                        w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md flex-shrink-0
                        transition-all duration-300 ease-in-out
                        group-hover:scale-110 group-hover:shadow-blue-500/50
                        ${logoSpinning ? 'logo-spin' : ''}
                    `}>
                        <span className="text-white font-black text-sm tracking-tight">E1</span>
                    </div>
                    <div>
                        <div className="text-base sm:text-lg font-bold leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            <span className="text-gray-900 dark:text-white">Elementa</span><span className="text-blue-600">Lab</span>
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 leading-tight">Interactive Learning Tool</div>
                    </div>
                </div>
                <style>{`
                    @keyframes logo-spin {
                        0% { transform: rotate(0deg) scale(1.1); }
                        100% { transform: rotate(360deg) scale(1.1); }
                    }
                    .logo-spin {
                        animation: logo-spin 0.6s ease-in-out;
                    }
                `}</style>

                {/* Right: Search + Streak + Toggles + profile */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {/* Search Bar */}
                    <div className="hidden md:block">
                        <SearchBar onSelectElement={(element) => onSearchSelect?.(element)} />
                    </div>

                    {/* Streak Badge */}
                    <StreakBadge streak={userProfile?.streak || 0} onClick={() => navigate('/dashboard')} />

                    {/* Toggles */}
                    <div className="flex items-center gap-0.5 sm:gap-1 border-l border-r border-gray-200 dark:border-gray-700 px-1.5 sm:px-2 lg:px-3">
                        {/* High Contrast Toggle */}
                        <button
                            onClick={toggleHighContrast}
                            className={`p-1.5 sm:p-2 rounded-full transition-colors flex-shrink-0 ${isHighContrast ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400'}`}
                            title={isHighContrast ? 'Disable high contrast' : 'Enable high contrast'}
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2v20z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 110 20" />
                            </svg>
                        </button>

                        {/* Dark Mode Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors flex-shrink-0"
                            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d={isDark
                                        ? "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                                        : "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"}
                                />
                            </svg>
                        </button>
                    </div>

                    <ProfileMenu onDeleteAccountClick={onDeleteAccountClick} />
                </div>
            </div>

            {/* Mobile-only Search Row */}
            <div className="md:hidden px-4 pb-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                <SearchBar onSelectElement={(element) => onSearchSelect?.(element)} placeholder="Search elements..." className="!w-full" />
            </div>

            {/* Bottom section: Tabs row + Filter/Study List row on mobile, single row on desktop */}
            <div className="border-t border-gray-100 dark:border-gray-800">
                {/* Desktop: single row with tabs + filter + study list */}
                <div className="hidden md:flex px-6 pb-0 items-center justify-between">
                    <div className="flex items-center gap-1">
                        {tabs.map(tab => {
                            const isActive = currentPath === tab.path;
                            return (
                                <button
                                    key={tab.path}
                                    onClick={() => navigate(tab.path)}
                                    className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                                        isActive
                                            ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                                    }`}
                                >
                                    {tab.icon}
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                    {isTablePage && (
                        <div className="flex items-center gap-2 py-2">
                            <div className="relative" ref={desktopFilterRef}>
                                <button
                                    onClick={() => setFilterOpen(prev => !prev)}
                                    aria-expanded={filterOpen}
                                    className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span>{currentFilterLabel}</span>
                                    <svg className={`w-4 h-4 transition-transform ${filterOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {filterOpen && (
                                    <div className="absolute right-0 mt-1 w-44 bg-white dark:bg-gray-800 rounded-lg shadow-xl ring-1 ring-black/10 z-[100] overflow-hidden">
                                        {FILTER_OPTIONS.map(opt => (
                                            <button
                                                key={opt.value}
                                                onClick={() => { onFilterChange(opt.value); setFilterOpen(false); }}
                                                className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 transition-colors ${
                                                    filterMode === opt.value
                                                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium'
                                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                                }`}
                                            >
                                                {filterMode === opt.value && (
                                                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                                <span className={filterMode !== opt.value ? 'ml-5' : ''}>{opt.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={onStudyListClick}
                                className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                </svg>
                                <span>Study List ({studyListCount})</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Mobile: Row 1 — Tabs only */}
                <div className="md:hidden flex items-center justify-start px-2">
                    {tabs.map(tab => {
                        const isActive = currentPath === tab.path;
                        return (
                            <button
                                key={tab.path}
                                onClick={() => navigate(tab.path)}
                                className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                                    isActive
                                        ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                                }`}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Mobile: Row 2 — Filter + Study List (separate row, only on table page) */}
                {isTablePage && (
                    <div className="md:hidden flex items-center gap-2 px-3 py-2 border-t border-gray-100 dark:border-gray-800">
                        <div className="relative flex-1" ref={mobileFilterRef}>
                            <button
                                onClick={() => setFilterOpen(prev => !prev)}
                                aria-expanded={filterOpen}
                                className="flex items-center justify-between gap-2 w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                <span>{currentFilterLabel}</span>
                                <svg className={`w-4 h-4 shrink-0 transition-transform ${filterOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {filterOpen && (
                                <div className="absolute left-0 right-0 mt-1 w-full bg-white dark:bg-gray-800 rounded-lg shadow-xl ring-1 ring-black/10 z-[100] overflow-hidden">
                                    {FILTER_OPTIONS.map(opt => (
                                        <button
                                            key={opt.value}
                                            onClick={() => { onFilterChange(opt.value); setFilterOpen(false); }}
                                            className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 transition-colors ${
                                                filterMode === opt.value
                                                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium'
                                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                            }`}
                                        >
                                            {filterMode === opt.value && (
                                                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                            <span className={filterMode !== opt.value ? 'ml-5' : ''}>{opt.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button
                            onClick={onStudyListClick}
                            className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors whitespace-nowrap"
                        >
                            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                            <span>Study List ({studyListCount})</span>
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default React.memo(AppHeader);
