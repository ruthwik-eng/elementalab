import React from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { StreakCalendar } from './StreakCalendar';
import { BadgeDisplay } from './BadgeDisplay';
import { DailyGoalWidget } from './DailyGoalWidget';

// Progress Circle Helper
const CircularProgress = ({ value, max, level }: { value: number, max: number, level: number }) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const percent = Math.min(value / max, 1);
    const dashoffset = circumference - percent * circumference;

    return (
        <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="transform -rotate-90 w-full h-full">
                <circle cx="64" cy="64" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" />
                <circle
                    cx="64" cy="64" r={radius}
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashoffset}
                    strokeLinecap="round"
                />
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold text-white shadow-glow">{level}</span>
                <span className="text-xs text-purple-200">LEVEL</span>
            </div>
        </div>
    );
};

export const GamificationDashboard: React.FC = () => {
    const { userProfile } = useProfile();

    if (!userProfile) return null;

    const { streak, totalXP, level, badges, freezeInventory } = userProfile;

    // XP needed for next level: (level + 1)^2 * 100
    // Current XP progress in this level
    // Previous level XP cap: level^2 * 100
    const currentLevelXPStart = (level || 0) ** 2 * 100;
    const nextLevelXP = ((level || 0) + 1) ** 2 * 100;
    const xpNeededForLevel = nextLevelXP - currentLevelXPStart;
    const xpProgressInLevel = (totalXP || 0) - currentLevelXPStart;

    return (
        <div className="space-y-6">
            {/* Hero Card */}
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-6 shadow-2xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                    <CircularProgress value={xpProgressInLevel} max={xpNeededForLevel} level={level || 0} />

                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-bold text-white mb-2">Keep it up! 🚀</h2>
                        <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                            <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                                <span className="text-2xl mr-2">🔥</span>
                                <span className="text-xl font-bold text-white">{streak || 0} Day Streak</span>
                            </div>
                            <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                                <span className="text-2xl mr-2">🧊</span>
                                <span className="text-xl font-bold text-white">{freezeInventory || 0} Freezes</span>
                            </div>
                        </div>
                        <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-pink-500 to-purple-500 h-full transition-all duration-1000 ease-out"
                                style={{ width: `${Math.min((xpProgressInLevel / xpNeededForLevel) * 100, 100)}%` }}
                            ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
                            <span>{totalXP} XP Total</span>
                            <span>{Math.floor(nextLevelXP - (totalXP || 0))} XP to Level {((level || 0) + 1)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Layout for Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DailyGoalWidget />
                <StreakCalendar streak={streak || 0} lastActiveDate={userProfile.lastActiveDate} />
                <div className="md:col-span-2">
                    <BadgeDisplay earnedBadges={badges || []} />
                </div>
            </div>
        </div>
    );
};

export default GamificationDashboard;
