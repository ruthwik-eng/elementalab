import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

const EditProfile = React.lazy(() => import('../components/EditProfile'));

const EditProfilePage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 z-50 bg-gray-50 dark:bg-gray-900 overflow-auto">
            <Suspense fallback={<SkeletonLoader />}>
                <EditProfile
                    onBack={() => navigate('/')}
                    onSave={() => navigate('/profile')}
                />
            </Suspense>
        </div>
    );
};

export default EditProfilePage;
