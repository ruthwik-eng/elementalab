import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

const UserProfile = React.lazy(() => import('../components/UserProfile'));

const ProfilePage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 z-50 bg-gray-50 dark:bg-gray-900 overflow-auto">
            <Suspense fallback={<SkeletonLoader />}>
                <UserProfile
                    onBack={() => navigate('/')}
                    onEdit={() => navigate('/profile/edit')}
                />
            </Suspense>
        </div>
    );
};

export default ProfilePage;
