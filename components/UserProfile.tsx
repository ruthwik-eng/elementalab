import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useProfile } from '../contexts/ProfileContext';

interface UserProfileProps {
    onBack: () => void;
    onEdit: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onBack, onEdit }) => {
    const { user } = useAuth();
    const { userProfile } = useProfile();

    const getInitials = () => {
        if (userProfile?.firstName && userProfile?.lastName) {
            return `${userProfile.firstName[0]}${userProfile.lastName[0]}`.toUpperCase();
        }
        return user?.email?.[0]?.toUpperCase() || '?';
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={onBack}
                        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Back</span>
                    </button>
                    <button
                        onClick={onEdit}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                        Edit Profile
                    </button>
                </div>

                {/* Profile Card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                    {/* Header with gradient */}
                    <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

                    {/* Avatar */}
                    <div className="relative px-6">
                        <div className="-mt-16 mb-4">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-4 border-white dark:border-gray-800 shadow-xl flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
                                {userProfile?.photoURL ? (
                                    <img
                                        src={userProfile.photoURL}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span>{getInitials()}</span>
                                )}
                            </div>
                        </div>

                        {/* Name & Email */}
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {userProfile?.firstName} {userProfile?.lastName}
                            </h1>
                            {userProfile?.displayName && (
                                <p className="text-gray-500 dark:text-gray-400">@{userProfile.displayName}</p>
                            )}
                            <p className="text-gray-500 dark:text-gray-400 mt-1">{user?.email}</p>
                        </div>
                    </div>

                    {/* Profile Details */}
                    <div className="px-6 pb-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ProfileField label="Role" value={userProfile?.role} icon="💼" />
                            <ProfileField label="Education" value={userProfile?.educationLevel} icon="🎓" />
                            <ProfileField label="City" value={userProfile?.city} icon="🏙️" />
                            <ProfileField label="Country" value={userProfile?.country} icon="🌍" />
                            <ProfileField label="Current Streak" value={userProfile?.streak ? `${userProfile.streak} Days` : '0 Days'} icon="🔥" />
                            <ProfileField label="Longest Streak" value={userProfile?.longestStreak ? `${userProfile.longestStreak} Days` : '0 Days'} icon="🏆" />
                        </div>
                    </div>

                    {/* Achievements Section */}
                    <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-700 pt-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Achievements</h3>
                        <div className="flex flex-wrap gap-3">
                            <AchievementBadge
                                title="First Steps"
                                description="Complete your first quiz"
                                emoji="📝"
                                unlocked={userProfile?.badges?.includes('first_quiz') || false}
                            />
                            <AchievementBadge
                                title="Wait For It..."
                                description="3-day streak"
                                emoji="🔥"
                                unlocked={userProfile?.badges?.includes('streak_3') || false}
                            />
                            <AchievementBadge
                                title="Week Warrior"
                                description="7-day streak"
                                emoji="📅"
                                unlocked={userProfile?.badges?.includes('streak_7') || false}
                            />
                            <AchievementBadge
                                title="Monthly Master"
                                description="30-day streak"
                                emoji="🏆"
                                unlocked={userProfile?.badges?.includes('streak_30') || false}
                            />
                            <AchievementBadge
                                title="Quiz Whiz"
                                description="Complete 100 quizzes"
                                emoji="🧠"
                                unlocked={userProfile?.badges?.includes('quiz_100') || false}
                            />
                            <AchievementBadge
                                title="Perfectionist"
                                description="Score 100% on a quiz"
                                emoji="✨"
                                unlocked={userProfile?.badges?.includes('perfect_quiz') || false}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProfileField: React.FC<{ label: string; value?: string; icon: string }> = ({ label, value, icon }) => (
    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
        <div className="flex items-center space-x-2 mb-1">
            <span>{icon}</span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</span>
        </div>
        <p className="text-gray-900 dark:text-white font-medium">{value || 'Not set'}</p>
    </div>
);

const AchievementBadge: React.FC<{ title: string; description: string; emoji: string; unlocked: boolean }> = ({
    title, description, emoji, unlocked
}) => (
    <div className={`px-4 py-3 rounded-xl border-2 transition-all ${unlocked
        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-600'
        : 'bg-gray-100 dark:bg-gray-700/30 border-gray-200 dark:border-gray-600 opacity-50'
        }`}>
        <div className="flex items-center space-x-2">
            <span className="text-2xl">{emoji}</span>
            <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
            </div>
        </div>
    </div>
);

export default UserProfile;
