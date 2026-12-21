/**
 * GamificationContext — XP, streaks, badges, and notifications.
 *
 * Handles: addUserXP, checkStreak, checkBadgeUnlocks, notification state.
 * Depends on: ProfileContext (for profile data and updateProfile).
 *
 * Uses useRef for latest profile to fix the stale closure bug where
 * checkStreak() read outdated profile data after addUserXP updated it.
 */
import React, { createContext, useContext, useState, useCallback, ReactNode, useRef, useEffect } from 'react';
import { useProfile } from './ProfileContext';
import { UserProfile } from '../types/user';
import { calculateStreak, getStreakMessage } from '../services/streakService';
import { addXP, checkBadges, XP_VALUES } from '../services/gamificationService';

interface GamificationContextType {
    addUserXP: (amount: number) => Promise<void>;
    checkStreak: () => Promise<void>;
    checkBadgeUnlocks: (action: { type: 'streak' | 'quiz' | 'perfect_quiz', value?: number }) => Promise<void>;
    streakNotification: string | null;
    levelNotification: string | null;
    dismissNotifications: () => void;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export const GamificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { userProfile, updateProfile } = useProfile();

    const [streakNotification, setStreakNotification] = useState<string | null>(null);
    const [levelNotification, setLevelNotification] = useState<string | null>(null);
    const [comebackBonusActive, setComebackBonusActive] = useState(false);

    // ── useRef to always read latest profile (fixes stale closure bug) ──
    const profileRef = useRef<UserProfile | null>(userProfile);
    profileRef.current = userProfile;

    // ── Reset daily progress at the start of a new day + migrate goal to 100 ──
    useEffect(() => {
        if (!userProfile) return;

        const updates: Partial<UserProfile> = {};

        // Migrate old default (50) to new default (100)
        if (!userProfile.dailyGoal || userProfile.dailyGoal === 50) {
            updates.dailyGoal = 100;
        }

        const now = new Date();
        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        if (userProfile.lastDailyXPDate && userProfile.lastDailyXPDate !== todayStr && (userProfile.dailyProgress || 0) > 0) {
            updates.dailyProgress = 0;
            updates.lastDailyXPDate = todayStr;
        }

        if (Object.keys(updates).length > 0) {
            updateProfile(updates);
        }
    }, [userProfile?.lastDailyXPDate, userProfile?.dailyGoal, updateProfile]);

    // ── Comeback bonus check when profile loads ──
    useEffect(() => {
        if (!userProfile?.lastActiveDate) return;

        const lastDate = new Date(userProfile.lastActiveDate);
        const now = new Date();
        const diffTime = now.getTime() - lastDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 3) {
            setComebackBonusActive(true);
            setLevelNotification("Welcome back! ⚡ 2x XP Active for next action!");
            const timer = setTimeout(() => setLevelNotification(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [userProfile?.lastActiveDate]);

    // ── Streak-at-risk warning (shown only once per calendar day) ──
    const streakWarningShownRef = useRef(false);
    useEffect(() => {
        if (!userProfile || !userProfile.streak || userProfile.streak === 0) return;

        const now = new Date();
        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        // Only show once per day: check ref (session) and sessionStorage (across reloads)
        const alreadyShownToday = sessionStorage.getItem('streakWarningShownDate') === todayStr;
        if (streakWarningShownRef.current || alreadyShownToday) return;

        const dailyGoal = userProfile.dailyGoal || 100;
        const dailyProgress = userProfile.dailyProgress || 0;
        const goalNotMet = dailyProgress < dailyGoal;

        if (goalNotMet) {
            streakWarningShownRef.current = true;
            sessionStorage.setItem('streakWarningShownDate', todayStr);
            const timer = setTimeout(() => {
                setStreakNotification(`🔥 Your ${userProfile.streak}-day streak is at risk! Earn ${dailyGoal - dailyProgress} XP to save it!`);
                const dismiss = setTimeout(() => setStreakNotification(null), 6000);
                return () => clearTimeout(dismiss);
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [userProfile?.streak, userProfile?.lastDailyXPDate]);

    // ── Passive streak validation on profile load (detect broken streaks) ──
    // Runs whenever userProfile changes (including when Firebase overwrites cache)
    // Uses isGoalMet = false to only reset broken streaks, never increment on app open
    useEffect(() => {
        if (!userProfile) return;

        const currentStreak = userProfile.streak || 0;
        const lastActive = userProfile.lastActiveDate;
        
        // Skip if no lastActiveDate (new user) or streak already 0
        if (!lastActive) return;

        const currentLongest = userProfile.longestStreak || 0;
        const freezeInventory = userProfile.freezeInventory || 0;
        
        // Passive validation: always use isGoalMet = false
        // This ensures we only reset broken streaks, never increment on app open
        const result = calculateStreak(currentStreak, currentLongest, lastActive, freezeInventory, false);
        
        // Only update if streak changed (broken streak detected)
        if (result.streak !== currentStreak) {
            updateProfile({
                streak: result.streak,
                longestStreak: result.longestStreak,
                lastActiveDate: result.lastActiveDate
            });
            
            // Show "Streak broken" message only when we actually detect and persist a reset
            if (result.status === 'broken') {
                setStreakNotification(getStreakMessage(result.status, result.streak));
                setTimeout(() => setStreakNotification(null), 5000);
            }
        }
    }, [userProfile?.streak, userProfile?.lastActiveDate, userProfile?.freezeInventory, updateProfile]);

    // ─── Check Streak ────────────────────────────────────────

    const checkStreakFn = useCallback(async () => {
        const profile = profileRef.current;
        if (!profile) return;

        try {
            const currentStreak = profile.streak || 0;
            const currentLongest = profile.longestStreak || 0;
            const lastActive = profile.lastActiveDate;
            const freezeInventory = profile.freezeInventory || 0;
            const isGoalMet = (profile.dailyProgress || 0) >= (profile.dailyGoal || 100);

            const result = calculateStreak(currentStreak, currentLongest, lastActive, freezeInventory, isGoalMet);

            // Check if anything changed
            if (result.lastActiveDate !== lastActive ||
                result.streak !== currentStreak ||
                result.longestStreak !== currentLongest ||
                result.freezeUsed) {

                const updates: Partial<UserProfile> = {
                    streak: result.streak,
                    longestStreak: result.longestStreak,
                    lastActiveDate: result.lastActiveDate
                };

                if (result.freezeUsed) {
                    updates.freezeInventory = result.freezeInventory;
                    updates.lastFrozenDate = result.lastActiveDate;
                }

                // 7-day streak bonus XP
                if (result.streak > 0 && result.streak % 7 === 0 && result.status === 'increased') {
                    const xpResult = addXP(profile.totalXP || 0, XP_VALUES.STREAK_7_BONUS);
                    updates.totalXP = xpResult.newTotalXP;
                    updates.level = xpResult.newLevel;
                    if (xpResult.levelUp) {
                        setLevelNotification(`🎉 Level Up! You are now level ${xpResult.newLevel}!`);
                    }
                }

                updateProfile(updates);
            }

            const message = getStreakMessage(result.status, result.streak);
            setStreakNotification(message);
            setTimeout(() => setStreakNotification(null), 3000);
        } catch (error) {
            console.error('Error in checkStreak:', error);
        }
    }, [updateProfile]);

    // ─── Add XP ──────────────────────────────────────────────

    const addUserXPFn = useCallback(async (amount: number) => {
        const profile = profileRef.current;
        if (!profile) return;

        // Get today's date string (local)
        const now = new Date();
        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        let currentDailyXP = profile.dailyProgress || 0;

        // Reset if new day
        if (profile.lastDailyXPDate !== todayStr) {
            currentDailyXP = 0;
        }

        const newDailyXP = currentDailyXP + amount;

        let finalAmount = amount;
        if (comebackBonusActive) {
            finalAmount = amount * XP_VALUES.COMEBACK_BONUS_MULTIPLIER;
            setComebackBonusActive(false);
            setLevelNotification(`⚡ Comeback Bonus! ${finalAmount} XP Earned (2x)!`);
            setTimeout(() => setLevelNotification(null), 5000);
        }

        const currentXP = profile.totalXP || 0;
        const result = addXP(currentXP, finalAmount);

        const updates: Partial<UserProfile> = {
            totalXP: result.newTotalXP,
            level: result.newLevel,
            dailyProgress: newDailyXP,
            lastDailyXPDate: todayStr
        };

        // Initialize daily goal if missing
        const dailyGoal = profile.dailyGoal || 100;
        if (!profile.dailyGoal) {
            updates.dailyGoal = dailyGoal;
        }

        updateProfile(updates);

        // Trigger streak on goal completion
        const wasGoalMet = currentDailyXP >= dailyGoal;
        const isGoalMetNow = newDailyXP >= dailyGoal;

        if (!wasGoalMet && isGoalMetNow) {
            // Use setTimeout(0) to let the profile state update before checkStreak reads it
            // The profileRef.current will have the updated value by the next microtask
            setTimeout(() => checkStreakFn(), 0);
        }

        if (result.levelUp) {
            setLevelNotification(`🎉 Level Up! You are now level ${result.newLevel}!`);
            setTimeout(() => setLevelNotification(null), 4000);
        }
    }, [updateProfile, checkStreakFn, comebackBonusActive]);

    // ─── Badge Unlocks ───────────────────────────────────────

    const checkBadgeUnlocksFn = useCallback(async (action: { type: 'streak' | 'quiz' | 'perfect_quiz', value?: number }) => {
        const profile = profileRef.current;
        if (!profile) return;

        let currentProfile = { ...profile };

        if (action.type === 'quiz') {
            const newCount = (currentProfile.quizzesCompleted || 0) + (action.value || 1);
            currentProfile.quizzesCompleted = newCount;
            updateProfile({ quizzesCompleted: newCount });
            action.value = newCount;
        }

        const result = checkBadges(currentProfile, action);

        if (result.earnedBadges.length > 0) {
            updateProfile({ badges: result.newBadges });
            setLevelNotification(`🏆 Badge Unlocked! Check Dashboard!`);
            setTimeout(() => setLevelNotification(null), 5000);
        }
    }, [updateProfile]);

    const dismissNotifications = useCallback(() => {
        setStreakNotification(null);
        setLevelNotification(null);
    }, []);

    return (
        <GamificationContext.Provider value={{
            addUserXP: addUserXPFn,
            checkStreak: checkStreakFn,
            checkBadgeUnlocks: checkBadgeUnlocksFn,
            streakNotification,
            levelNotification,
            dismissNotifications
        }}>
            {children}
        </GamificationContext.Provider>
    );
};

export const useGamification = () => {
    const context = useContext(GamificationContext);
    if (context === undefined) {
        throw new Error('useGamification must be used within a GamificationProvider');
    }
    return context;
};
