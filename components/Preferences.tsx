import React from 'react';
import { useProfile } from '../contexts/ProfileContext';

interface PreferencesProps {
    onBack: () => void;
}

const Preferences: React.FC<PreferencesProps> = ({ onBack }) => {
    const { preferences, updatePreferences } = useProfile();

    const handleToggle = async (key: 'darkMode' | 'highContrast') => {
        await updatePreferences({ [key]: !preferences[key] });
    };

    const handleLayoutChange = async (layout: 'grid' | 'scientific') => {
        await updatePreferences({ mobileLayout: layout });
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="flex items-center mb-6">
                    <button
                        onClick={onBack}
                        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Back</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white ml-4">Preferences</h1>
                </div>

                {/* Settings Card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl divide-y divide-gray-100 dark:divide-gray-700">

                    {/* Appearance Section */}
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="text-xl mr-2">🎨</span>
                            Appearance
                        </h2>

                        {/* Dark Mode Toggle */}
                        <div className="flex items-center justify-between py-3">
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Use dark color scheme</p>
                            </div>
                            <ToggleSwitch
                                enabled={preferences.darkMode}
                                onChange={() => handleToggle('darkMode')}
                            />
                        </div>

                        {/* High Contrast Toggle */}
                        <div className="flex items-center justify-between py-3">
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">High Contrast</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Increase text and UI contrast</p>
                            </div>
                            <ToggleSwitch
                                enabled={preferences.highContrast}
                                onChange={() => handleToggle('highContrast')}
                            />
                        </div>
                    </div>

                    {/* Mobile Layout Section */}
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="text-xl mr-2">📱</span>
                            Mobile Layout
                        </h2>

                        <div className="grid grid-cols-2 gap-4">
                            <LayoutOption
                                title="Grid View"
                                description="Simple scrollable grid"
                                icon="⊞"
                                selected={preferences.mobileLayout === 'grid'}
                                onClick={() => handleLayoutChange('grid')}
                            />
                            <LayoutOption
                                title="Scientific View"
                                description="Traditional table layout"
                                icon="🔬"
                                selected={preferences.mobileLayout === 'scientific'}
                                onClick={() => handleLayoutChange('scientific')}
                            />
                        </div>
                    </div>

                    {/* Info Section */}
                    <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-b-2xl">
                        <div className="flex items-start space-x-3 text-sm text-gray-500 dark:text-gray-400">
                            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p>Your preferences are saved automatically and synced across all your devices.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: () => void }> = ({ enabled, onChange }) => (
    <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${enabled ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'
            }`}
    >
        <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
        />
    </button>
);

const LayoutOption: React.FC<{
    title: string;
    description: string;
    icon: string;
    selected: boolean;
    onClick: () => void;
}> = ({ title, description, icon, selected, onClick }) => (
    <button
        onClick={onClick}
        className={`p-4 rounded-xl border-2 text-left transition-all ${selected
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
    >
        <span className="text-2xl mb-2 block">{icon}</span>
        <p className={`font-medium ${selected ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-900 dark:text-white'}`}>
            {title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
    </button>
);

export default Preferences;
