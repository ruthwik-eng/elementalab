/**
 * User-related types shared across contexts, services, and components.
 * Extracted from AuthContext to break circular dependencies.
 */

export interface UserProfile {
    firstName: string;
    lastName: string;
    displayName?: string;
    role: string;
    educationLevel: string;
    city: string;
    country: string;
    photoURL?: string;
    email?: string;
    createdAt?: string;
    updatedAt?: string;
    // Streak Data
    streak?: number;
    longestStreak?: number;
    lastActiveDate?: string;
    // Gamification Data
    freezeInventory?: number;
    totalXP?: number;
    level?: number;
    badges?: string[];
    dailyGoal?: number;
    dailyProgress?: number;
    lastDailyXPDate?: string;
    lastConsoleDate?: string;
    lastFrozenDate?: string;
    dailyActions?: string[];
    quizzesCompleted?: number;
}

export interface UserPreferences {
    darkMode: boolean;
    highContrast: boolean;
    mobileLayout: 'grid' | 'scientific';
}

export const DEFAULT_PREFERENCES: UserPreferences = {
    darkMode: false,
    highContrast: false,
    mobileLayout: 'grid'
};
