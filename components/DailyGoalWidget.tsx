import React from 'react';
import { useProfile } from '../contexts/ProfileContext';

export const DailyGoalWidget: React.FC = () => {
    const { userProfile } = useProfile();

    if (!userProfile) return null;

    const dailyGoal = userProfile.dailyGoal || 100;
    const dailyProgress = userProfile.dailyProgress || 0;
    const percentage = Math.min((dailyProgress / dailyGoal) * 100, 100);
    const isCompleted = dailyProgress >= dailyGoal;

    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>🎯</span> Daily Goal
            </h3>

            <div className="flex justify-between items-end mb-2">
                <div>
                    <span className="text-3xl font-bold text-white">{dailyProgress}</span>
                    <span className="text-sm text-gray-300 ml-1">/ {dailyGoal} XP</span>
                </div>
                {isCompleted && (
                    <span className="text-emerald-400 font-bold text-sm animate-bounce">
                        COMPLETED! 🎉
                    </span>
                )}
            </div>

            <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden shadow-inner">
                <div
                    className={`h-full transition-all duration-1000 ease-out ${isCompleted
                        ? 'bg-gradient-to-r from-emerald-400 to-green-500'
                        : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                        }`}
                    style={{ width: `${percentage}%` }}
                >
                    {percentage > 10 && (
                        <div className="w-full h-full opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEgMWwyIDE4IiBzdHJva2U9IiNmZmYiIGZpbGw9Im5vbmUiIG9wYWNpdHk9Ii4yIi8+PC9zdmc+')]"></div>
                    )}
                </div>
            </div>

            <p className="text-xs text-center text-gray-400 mt-3">
                {isCompleted
                    ? "You've crushed your goal for today! Come back tomorrow for more."
                    : `Earn ${dailyGoal - dailyProgress} more XP to reach your daily goal!`}
            </p>
        </div>
    );
};
