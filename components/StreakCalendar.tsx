import React from 'react';

interface StreakCalendarProps {
    streak: number;
    lastActiveDate?: string;
}

export const StreakCalendar: React.FC<StreakCalendarProps> = ({ streak, lastActiveDate }) => {
    // Generate dates for the current week or month
    const today = new Date();
    const daysToShow = 7;
    const dates = [];

    for (let i = daysToShow - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        dates.push(d);
    }

    const isToday = (date: Date) => {
        return date.toDateString() === today.toDateString();
    };

    // Simplified logic: If streak > 0 and lastActiveDate >= date, it's active?
    // Not quite. We don't store history of every date. 
    // We only know: current streak, last active date.
    // If streak is 5, and lastActiveDate is today, then today, yesterday, ... 4 days ago are active.
    // If lastActiveDate was yesterday, then yesterday ... 4 days ago are active.

    const isActive = (date: Date) => {
        if (!lastActiveDate || streak === 0) return false;

        const last = new Date(lastActiveDate);
        last.setHours(0, 0, 0, 0);

        const check = new Date(date);
        check.setHours(0, 0, 0, 0);

        // Calculate difference in days between last active and this date
        const diffTime = last.getTime() - check.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        // If diffDays is between 0 and streak-1, it was part of the streak
        return diffDays >= 0 && diffDays < streak;
    };

    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>📅</span> Last 7 Days
            </h3>
            <div className="flex justify-between items-center">
                {dates.map((date, index) => {
                    const active = isActive(date);
                    const todayHighlight = isToday(date);
                    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNum = date.getDate();
                    const isPast = date < today && !todayHighlight;
                    const missed = isPast && !active;

                    return (
                        <div key={index} className="flex flex-col items-center gap-2">
                            <span className="text-xs text-gray-400 font-medium">{dayName}</span>
                            <div className={`
                                w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all
                                ${active
                                    ? 'bg-gradient-to-br from-green-400 to-emerald-600 border-green-300 text-white shadow-lg shadow-green-500/30'
                                    : missed
                                        ? 'bg-red-500/20 border-red-500/50 text-red-400'
                                        : todayHighlight
                                            ? 'bg-white/5 border-white/30 text-white animate-pulse'
                                            : 'bg-transparent border-gray-700 text-gray-500'
                                }
                            `}>
                                {active ? '✓' : missed ? '✕' : dayNum}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
