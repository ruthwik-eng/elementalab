import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useProfile } from '../contexts/ProfileContext';

const DailyGreeting: React.FC = () => {
    const { user } = useAuth();
    const { userProfile } = useProfile();
    const [isVisible, setIsVisible] = useState(false);
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        if (!user || !userProfile) return;

        const today = new Date().toDateString();
        const lastSeen = localStorage.getItem(`lastGreeting_${user.uid}`);

        if (lastSeen !== today) {
            const hour = new Date().getHours();
            let timeGreeting = '';

            if (hour < 12) timeGreeting = 'Good morning';
            else if (hour < 17) timeGreeting = 'Good afternoon';
            else timeGreeting = 'Good evening';

            const messages = [
                "How's your day going?",
                "Ready for some learning?",
                "What are we studying today?",
                "Consistency is key! 💪",
                "Great to see you again!",
                "Let's make some progress today."
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];

            setGreeting(`${timeGreeting}, ${userProfile.displayName || 'Friend'}! ${randomMessage}`);
            setIsVisible(true);

            // Persist that we've seen it today
            localStorage.setItem(`lastGreeting_${user.uid}`, today);

            // Auto-hide after 10 seconds
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 10000);

            return () => clearTimeout(timer);
        }
    }, [user, userProfile]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md animate-in fade-in slide-in-from-top-10 duration-700">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 shadow-2xl rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden group">
                {/* Decorative background element */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors" />
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors" />

                <div className="mb-3 relative">
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center text-2xl animate-bounce">
                        {new Date().getHours() < 12 ? '🌅' : new Date().getHours() < 17 ? '☀️' : '🌙'}
                    </div>
                </div>

                <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-1">
                    Welcome back!
                </h3>

                <p className="text-gray-700 dark:text-gray-200 font-medium">
                    {greeting}
                </p>

                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="mt-4 w-full h-1 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full animate-progress-shrink" />
                </div>
            </div>
        </div>
    );
};

export default DailyGreeting;
