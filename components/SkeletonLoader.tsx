import React from 'react';

const SkeletonLoader: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 overflow-hidden">
            {/* Header Skeleton */}
            <div className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800 px-4 flex justify-between items-center animate-pulse">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                    <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
                <div className="hidden md:flex flex-1 max-w-md mx-8 space-x-2">
                    <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                </div>
                <div className="flex space-x-3">
                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                    <div className="w-20 h-8 bg-gray-200 dark:bg-gray-700 rounded hidden md:block"></div>
                </div>
            </div>

            {/* Filter Bar Skeleton */}
            <div className="h-14 bg-white/50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800 px-4 flex items-center justify-center space-x-4 animate-pulse">
                <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            </div>

            {/* Main Content Skeleton (Periodic Table Grid) */}
            <div className="flex-1 p-4 overflow-hidden">
                <div className="max-w-7xl mx-auto h-full grid grid-cols-5 md:grid-cols-18 gap-1 md:gap-2 animate-pulse content-start">
                    {/* Just a bunch of cells to simulate the table */}
                    {Array.from({ length: 50 }).map((_, i) => (
                        <div
                            key={i}
                            className={`aspect-square bg-gray-200 dark:bg-gray-800 rounded-sm md:rounded-md ${i % 7 === 0 ? 'invisible' : ''}`} // Randomly hide some to look like periodic table gaps
                        ></div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SkeletonLoader;
