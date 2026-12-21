import React, { useState } from 'react';

interface PlayfulLogoProps {
    className?: string;
    showText?: boolean;
    variant?: 'desktop' | 'mobile';
}

const PlayfulLogo: React.FC<PlayfulLogoProps> = ({
    className = "",
    showText = true,
    variant = 'desktop'
}) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = () => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 600); // Match animation duration
    };

    const boxSize = variant === 'mobile' ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-lg';
    const textSize = variant === 'mobile' ? 'text-lg' : 'text-2xl';

    return (
        <div
            className={`flex items-center space-x-2 cursor-pointer select-none group ${className}`}
            onClick={handleClick}
        >
            <div
                className={`
                    ${boxSize}
                    bg-gradient-to-br from-indigo-600 to-blue-500 
                    rounded-lg flex items-center justify-center 
                    text-white font-bold shadow-md font-mono
                    transition-all duration-500 ease-in-out
                    group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-indigo-500/50
                    ${isAnimating ? 'animate-spin-slow' : ''}
                `}
            >
                El
            </div>
            {showText && (
                <h1 className={`${textSize} font-bold tracking-tight flex items-center group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors`}>
                    Elementa<span className="text-indigo-600 dark:text-indigo-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Lab</span>
                </h1>
            )}
            <style>{`
                @keyframes spin-slow {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 0.6s ease-in-out;
                }
            `}</style>
        </div>
    );
};

export default React.memo(PlayfulLogo);
