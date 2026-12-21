import { UserProfile } from '../types/user';

// XP Constants
export const XP_VALUES = {
    DAILY_ACTIVITY: 10,
    QUIZ_COMPLETED: 15,
    STREAK_7_BONUS: 50,
    COMEBACK_BONUS_MULTIPLIER: 2,
    // Action-Based Rewards
    PER_CORRECT_QUIZ_ANSWER: 2,  // Quiz: Correct * 2
    FLASHCARD_BATCH: 10,         // 10 XP per 10 cards
    FLASHCARD_BATCH_SIZE: 10,
    ELEMENT_VIEW_BATCH: 5,       // 5 XP per 5 elements
    ELEMENT_VIEW_BATCH_SIZE: 5,
    ASK_AI_USE: 5                // 5 XP per use
};

// Badges
export const BADGES = {
    FIRST_QUIZ: { id: 'first_quiz', name: 'First Steps', icon: '📝', description: 'Complete your first quiz' },
    STREAK_3: { id: 'streak_3', name: 'Wait For It...', icon: '🔥', description: 'Reach a 3-day streak' },
    STREAK_7: { id: 'streak_7', name: 'Week Warrior', icon: '📅', description: 'Reach a 7-day streak' },
    STREAK_30: { id: 'streak_30', name: 'Monthly Master', icon: '🏆', description: 'Reach a 30-day streak' },
    QUIZ_100: { id: 'quiz_100', name: 'Quiz Whiz', icon: '🧠', description: 'Complete 100 quizzes' },
    PERFECT_QUIZ: { id: 'perfect_quiz', name: 'Perfectionist', icon: '✨', description: 'Score 100% on a quiz' }
};

export interface XPUpdateResult {
    newTotalXP: number;
    newLevel: number;
    levelUp: boolean;
    xpGained: number;
}

export interface BadgeUpdateResult {
    newBadges: string[];
    earnedBadges: string[]; // Newly earned in this update
}

/**
 * Calculates Level based on XP
 * Formula: level = floor(sqrt(totalXP / 100))
 */
export const calculateLevel = (totalXP: number): number => {
    return Math.floor(Math.sqrt(totalXP / 100));
};

/**
 * Adds XP and checks for level up
 */
export const addXP = (currentTotalXP: number, amount: number): XPUpdateResult => {
    const newTotalXP = currentTotalXP + amount;
    const oldLevel = calculateLevel(currentTotalXP);
    const newLevel = calculateLevel(newTotalXP);

    return {
        newTotalXP,
        newLevel,
        levelUp: newLevel > oldLevel,
        xpGained: amount
    };
};

/**
 * Checks for new badges based on updated profile stats
 */
export const checkBadges = (
    profile: UserProfile,
    action: { type: 'streak' | 'quiz' | 'perfect_quiz', value?: number }
): BadgeUpdateResult => {
    const currentBadges = new Set(profile.badges || []);
    const earned: string[] = [];

    // Helper to award
    const award = (badgeId: string) => {
        if (!currentBadges.has(badgeId)) {
            currentBadges.add(badgeId);
            earned.push(badgeId);
        }
    };

    if (action.type === 'streak') {
        const streak = action.value || profile.streak || 0;
        if (streak >= 3) award(BADGES.STREAK_3.id);
        if (streak >= 7) award(BADGES.STREAK_7.id);
        if (streak >= 30) award(BADGES.STREAK_30.id);
    }

    if (action.type === 'quiz') {
        // We need to track total quizzes. Assuming 'dailyProgress' isn't total. 
        // Ideally UserProfile should have stats. For now, we'll assume the caller passes cumulative count or handles it.
        // If we don't have total quizzes count in profile, we can't implement Quiz 100 yet without DB schema update.
        // For MVP, if we don't have the stat, we skip or use what we have.
        // Let's assume we might add 'stats' to UserProfile later or use 'dailyProgress' if it was cumulative (it's distinct).
        // Requirement said "Store earned badges in user data", didn't explicitly say "Add totalQuizzes stat", but it's implied.
        // We'll stick to what we can do. If user passed value e.g. totalQuizzes
        if (action.value && action.value >= 1) award(BADGES.FIRST_QUIZ.id);
        if (action.value && action.value >= 100) award(BADGES.QUIZ_100.id);
    }

    if (action.type === 'perfect_quiz') {
        award(BADGES.PERFECT_QUIZ.id);
    }

    return {
        newBadges: Array.from(currentBadges),
        earnedBadges: earned
    };
};
