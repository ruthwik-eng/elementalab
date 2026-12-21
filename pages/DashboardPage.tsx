import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

const GamificationDashboard = React.lazy(() => import('../components/GamificationDashboard'));

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 z-50 bg-gray-900/95 backdrop-blur-sm overflow-auto animate-fade-in">
            <div className="max-w-4xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-white">Your Progress</h2>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <Suspense fallback={<SkeletonLoader />}>
                    <GamificationDashboard />
                </Suspense>
            </div>
        </div>
    );
};

export default DashboardPage;
