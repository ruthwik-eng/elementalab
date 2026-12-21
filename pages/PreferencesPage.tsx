import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

const Preferences = React.lazy(() => import('../components/Preferences'));

const PreferencesPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 z-50 bg-gray-50 dark:bg-gray-900 overflow-auto">
            <Suspense fallback={<SkeletonLoader />}>
                <Preferences onBack={() => navigate('/')} />
            </Suspense>
        </div>
    );
};

export default PreferencesPage;
