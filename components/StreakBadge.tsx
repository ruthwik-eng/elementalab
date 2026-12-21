import React, { useEffect, useState, useRef } from 'react';

interface StreakBadgeProps {
    streak: number;
    mobile?: boolean;
    onClick?: () => void;
}

const StreakBadge: React.FC<StreakBadgeProps> = ({ streak, mobile = false, onClick }) => {
    const [animate, setAnimate] = useState(false);
    const prevStreakRef = useRef(streak);

    useEffect(() => {
        // Check if streak INCREASED
        if (streak > prevStreakRef.current) {
            setAnimate(true);
            const timer = setTimeout(() => setAnimate(false), 1000); // 1s animation duration
            prevStreakRef.current = streak;
            return () => clearTimeout(timer);
        }
        // Update ref if changed without increase (e.g. reset, or initial load)
        prevStreakRef.current = streak;
    }, [streak]);

    // Base and State Classes
    const containerClass = mobile
        ? `flex items-center space-x-1.5 font-bold transition-all duration-300 cursor-pointer select-none active:scale-95 ${animate ? 'text-orange-600 scale-110' : streak > 0 ? 'text-orange-500' : 'text-gray-400 dark:text-gray-500'}`
        : `hidden lg:flex items-center space-x-2 px-4 py-2 rounded-full font-bold border transition-all duration-300 cursor-pointer select-none hover:bg-orange-100 dark:hover:bg-orange-900/40 active:scale-95 ${animate
            ? 'bg-orange-100 dark:bg-orange-800/40 border-orange-400 text-orange-700 dark:text-orange-300 scale-110 shadow-lg shadow-orange-500/20'
            : streak > 0 ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800' : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500'
        }`;

    return (
        <div
            className={containerClass}
            title="Daily Streak"
            onClick={onClick}
        >
            <span className={`inline-block transition-transform duration-700 ${animate ? 'rotate-[360deg] scale-125' : ''} ${mobile ? 'text-xl' : 'text-2xl'} ${streak === 0 ? 'opacity-50 grayscale' : ''}`}>
                🔥
            </span>
            <span className={`transition-all duration-300 ${animate ? 'scale-125 font-black' : ''} ${mobile ? 'text-base' : 'text-lg'}`}>
                {streak === 0 ? "0 Days" : streak}
            </span>
        </div>
    );
};

export default StreakBadge;
