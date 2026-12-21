export interface StreakUpdateResult {
    streak: number;
    longestStreak: number;
    lastActiveDate: string; // YYYY-MM-DD (local date)
    status: "increased" | "same" | "broken" | "frozen" | "recovered";
    freezeUsed?: boolean;
    freezeInventory?: number;
}

/**
 * Calculates new streak based on current streak and last active date.
 * Uses LOCAL DATE to avoid timezone issues.
 * 
 * @param currentStreak Current streak count
 * @param currentLongest Longest streak count
 * @param lastActiveDateStr Last active date in YYYY-MM-DD format
 * @param freezeInventory Current number of freezes available
 * @returns Object containing new streak values and status
 */
export const calculateStreak = (
    currentStreak: number,
    currentLongest: number,
    lastActiveDateStr: string | undefined,
    freezeInventory: number = 0,
    isGoalMet: boolean = false
): StreakUpdateResult => {
    // 1. Get current local date string (YYYY-MM-DD)
    const now = new Date();
    // distinct from toISOString() which returns UTC
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const todayStr = `${year}-${month}-${day}`;

    // RULE 1: If no previous activity
    if (!lastActiveDateStr) {
        if (isGoalMet) {
            return {
                streak: 1,
                longestStreak: Math.max(1, currentLongest),
                lastActiveDate: todayStr,
                status: "increased"
            };
        }
        return {
            streak: 0,
            longestStreak: currentLongest,
            lastActiveDate: todayStr,
            status: "same"
        };
    }

    // 2. Compare dates using start-of-day timestamps
    const lastDate = new Date(`${lastActiveDateStr}T00:00:00`);
    const todayDate = new Date(`${todayStr}T00:00:00`);

    // Calculate difference in FULL days
    const diffTime = todayDate.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // RULE 2: If already active today (diffDays === 0)
    if (diffDays === 0) {
        // If they already met the goal today, status remains "same" or "increased"?
        // Usually, once met today, it's done.
        return {
            streak: currentStreak,
            longestStreak: currentLongest,
            lastActiveDate: todayStr,
            status: "same"
        };
    }

    // RULE 3: If active yesterday (diffDays === 1)
    if (diffDays === 1) {
        if (isGoalMet) {
            const newStreak = currentStreak + 1;
            return {
                streak: newStreak,
                longestStreak: Math.max(newStreak, currentLongest),
                lastActiveDate: todayStr,
                status: "increased"
            };
        }
        // Goal not met yet, streak stays same but protected (not broken yet)
        return {
            streak: currentStreak,
            longestStreak: currentLongest,
            lastActiveDate: lastActiveDateStr, // Keep last active as yesterday until goal met
            status: "same"
        };
    }

    // RULE 4: If missed one or more days (diffDays > 1)
    if (diffDays > 1) {
        // Streak is only protected if they missed exactly 1 day (diffDays === 2)
        if (diffDays === 2 && freezeInventory > 0) {
            if (isGoalMet) {
                return {
                    streak: currentStreak + 1,
                    longestStreak: Math.max(currentStreak + 1, currentLongest),
                    lastActiveDate: todayStr,
                    status: "recovered",
                    freezeUsed: true,
                    freezeInventory: freezeInventory - 1
                };
            }
            // If they returned but haven't met the goal yet, we don't consume the freeze yet?
            // Actually, to PROTECT the streak, we should indicate it's pending.
            // But for simplicity: if they missed yesterday, and it's today, the freeze should trigger 
            // the moment they hit the goal today.
            return {
                streak: currentStreak,
                longestStreak: currentLongest,
                lastActiveDate: lastActiveDateStr,
                status: "same"
            };
        }

        // Streak resets (Today might start a new streak if goal met, or be 0 if not)
        const newStreak = isGoalMet ? 1 : 0;
        return {
            streak: newStreak,
            longestStreak: currentLongest,
            lastActiveDate: todayStr,
            status: "broken"
        };
    }

    return {
        streak: 0,
        longestStreak: currentLongest,
        lastActiveDate: todayStr,
        status: "broken"
    };
};

/**
 * Helper to get UI message based on status
 */
export const getStreakMessage = (status: "increased" | "same" | "broken" | "frozen" | "recovered", streak: number): string => {
    switch (status) {
        case "increased":
            return `🔥 Streak increased! You're on a ${streak}-day streak!`;
        case "same":
            return `🔥 Streak updated! You've already completed your goal today.`;
        case "broken":
            return `💔 Your streak was broken. Start again today!`;
        case "recovered":
            return `🧊 Streak Freeze used! Your streak is protected.`;
        default:
            return `Keep up the good work!`;
    }
};

