import { db } from './firebase';
import { doc, getDoc, setDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';

interface Achievement {
    badgeId: string;
    unlockedAt: Date;
}

// Badge definitions
export const BADGES = {
    viewed_10_elements: {
        id: 'viewed_10_elements',
        title: 'Explorer',
        description: 'Viewed 10 elements',
        emoji: '🔭',
        threshold: 10,
        type: 'views'
    },
    viewed_50_elements: {
        id: 'viewed_50_elements',
        title: 'Scientist',
        description: 'Viewed 50 elements',
        emoji: '🔬',
        threshold: 50,
        type: 'views'
    },
    viewed_all_elements: {
        id: 'viewed_all_elements',
        title: 'Master',
        description: 'Viewed all 118 elements',
        emoji: '🏆',
        threshold: 118,
        type: 'views'
    },
    quiz_master_20_correct: {
        id: 'quiz_master_20_correct',
        title: 'Quiz Champion',
        description: '20 correct quiz answers',
        emoji: '🧠',
        threshold: 20,
        type: 'quiz'
    }
} as const;

/**
 * Check and unlock badges for a user
 */
export const checkAndUnlockBadges = async (uid: string): Promise<string[]> => {
    const progressRef = collection(db, 'users', uid, 'progress');
    const achievementsRef = collection(db, 'users', uid, 'achievements');

    try {
        // Get all progress documents
        const progressDocs = await getDocs(progressRef);

        // Calculate stats
        let viewedCount = 0;
        let totalQuizCorrect = 0;

        progressDocs.forEach(doc => {
            const data = doc.data();
            if (data.viewed) viewedCount++;
            totalQuizCorrect += data.quizCorrect || 0;
        });

        // Get existing achievements
        const achievementDocs = await getDocs(achievementsRef);
        const existingBadges = new Set<string>();
        achievementDocs.forEach(doc => {
            existingBadges.add(doc.id);
        });

        // Check which badges can be unlocked
        const newBadges: string[] = [];

        for (const [badgeId, badge] of Object.entries(BADGES)) {
            if (existingBadges.has(badgeId)) continue;

            let shouldUnlock = false;

            if (badge.type === 'views' && viewedCount >= badge.threshold) {
                shouldUnlock = true;
            } else if (badge.type === 'quiz' && totalQuizCorrect >= badge.threshold) {
                shouldUnlock = true;
            }

            if (shouldUnlock) {
                await setDoc(doc(db, 'users', uid, 'achievements', badgeId), {
                    badgeId,
                    unlockedAt: serverTimestamp()
                });
                newBadges.push(badgeId);
            }
        }

        return newBadges;
    } catch (error) {
        console.error('Error checking badges:', error);
        return [];
    }
};

/**
 * Get all unlocked achievements for a user
 */
export const getUnlockedAchievements = async (uid: string): Promise<string[]> => {
    const achievementsRef = collection(db, 'users', uid, 'achievements');

    try {
        const achievementDocs = await getDocs(achievementsRef);
        const badges: string[] = [];

        achievementDocs.forEach(doc => {
            badges.push(doc.id);
        });

        return badges;
    } catch (error) {
        console.error('Error getting achievements:', error);
        return [];
    }
};
