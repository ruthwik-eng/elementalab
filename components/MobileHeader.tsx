import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import StreakBadge from './StreakBadge';
import ProfileMenu from './ProfileMenu';
import PlayfulLogo from './PlayfulLogo';

interface MobileHeaderProps {
    isDark: boolean;
    mobileTableLayout: 'grid' | 'scientific';
    toggleDarkMode: () => void;
    toggleMobileLayout: () => void;
    onDeleteAccountClick: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({
    isDark, mobileTableLayout, toggleDarkMode, toggleMobileLayout,
    onDeleteAccountClick
}) => {
    const { userProfile } = useProfile();
    const navigate = useNavigate();

    return (
        <header className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
            <div className="flex justify-between items-center px-4 py-3">
                <PlayfulLogo variant="mobile" />
                <div className="flex items-center space-x-2">
                    <button onClick={toggleMobileLayout} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-bold text-gray-600 dark:text-gray-300 flex items-center gap-1 border border-gray-200 dark:border-gray-700">
                        {mobileTableLayout === 'grid' ? (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                                <span>List</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7-8v8m14-8v8" /></svg>
                                <span>Table</span>
                            </>
                        )}
                    </button>
                    <button onClick={toggleDarkMode} className="p-2 text-gray-500 dark:text-gray-400">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isDark ? "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" : "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"} /></svg>
                    </button>
                    {userProfile && (
                        <StreakBadge streak={userProfile.streak || 0} mobile={true} onClick={() => navigate('/dashboard')} />
                    )}
                    <ProfileMenu
                        onDeleteAccountClick={onDeleteAccountClick}
                    />
                </div>
            </div>
        </header>
    );
};

export default React.memo(MobileHeader);
