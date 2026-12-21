import React from 'react';
import { BADGES } from '../services/gamificationService';

interface BadgeDisplayProps {
    earnedBadges: string[];
}

export const BadgeDisplay: React.FC<BadgeDisplayProps> = ({ earnedBadges }) => {
    const earnedSet = new Set(earnedBadges);

    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>🏆</span> Badges & Achievements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.values(BADGES).map((badge) => {
                    const isEarned = earnedSet.has(badge.id);
                    return (
                        <div
                            key={badge.id}
                            className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-300 ${isEarned
                                    ? 'bg-amber-500/20 border-amber-500/50 scale-100'
                                    : 'bg-gray-800/20 border-gray-700/50 opacity-50 grayscale'
                                }`}
                        >
                            <div className="text-4xl mb-2">{badge.icon}</div>
                            <h4 className="font-bold text-sm text-center text-white">{badge.name}</h4>
                            <p className="text-xs text-center text-gray-300 mt-1">{badge.description}</p>
                            {isEarned && (
                                <span className="mt-2 text-[10px] bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold">
                                    UNLOCKED
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
