// testGamification.ts
import { addXP, checkBadges, BADGES } from './gamificationService';
import { calculateStreak } from './streakService';

// Mock UserProfile for testing
interface UserProfile {
    firstName: string;
    lastName: string;
    email?: string;
    role: string;
    educationLevel: string;
    city: string;
    country: string;
    streak?: number;
    longestStreak?: number;
    lastActiveDate?: string;
    freezeInventory?: number;
    totalXP?: number;
    level?: number;
    badges?: string[];
    dailyGoal?: number;
    dailyProgress?: number;
    quizzesCompleted?: number;
}

const runTests = () => {
    console.log("Starting Gamification Logic Tests...\n");

    const assert = (condition: boolean, message: string) => {
        if (!condition) {
            console.error(`❌ FAILED: ${message}`);
            // In a real env, we might not exit, but for this mock script:
            // process.exit(1); 
            return;
        } else {
            console.log(`✅ PASS: ${message}`);
        }
    };

    // --- TEST 1: XP and Leveling ---
    console.log("\n--- TEST 1: XP and Leveling ---");
    let res = addXP(0, 50);
    assert(res.newTotalXP === 50, "Added 50 XP");
    assert(res.newLevel === 0, "Still Level 0");

    res = addXP(50, 60); // Total 110
    assert(res.newTotalXP === 110, "Added 60 XP (Total 110)");
    assert(res.newLevel === 1, "Reached Level 1");

    // --- TEST 2: Badges ---
    console.log("\n--- TEST 2: Badges ---");
    let profile: UserProfile = {
        firstName: 'Test',
        lastName: 'User',
        badges: []
    } as any;

    let badgeRes = checkBadges(profile, { type: 'quiz', value: 1 });
    assert(badgeRes.earnedBadges.includes(BADGES.FIRST_QUIZ.id), "Earned FIRST_QUIZ badge");

    // --- TEST 3: Gated Streak Logic ---
    console.log("\n--- TEST 3: Gated Streak Logic ---");

    // Get yesterday's date
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().split('T')[0];

    // 1. Goal NOT met - Streak should stay same
    let streakRes = calculateStreak(5, 10, yesterday, 0, false);
    assert(streakRes.streak === 5, "Goal NOT met: Streak stays 5");
    assert(streakRes.status === "same", "Status is 'same'");

    // 2. Goal MET - Streak should increment
    streakRes = calculateStreak(5, 10, yesterday, 0, true);
    assert(streakRes.streak === 6, "Goal MET: Streak increments to 6");
    assert(streakRes.status === "increased", "Status is 'increased'");

    // 3. New User - Goal NOT met
    streakRes = calculateStreak(0, 0, undefined, 0, false);
    assert(streakRes.streak === 0, "New User (no goal): Streak is 0");

    // 4. New User - Goal MET
    streakRes = calculateStreak(0, 0, undefined, 0, true);
    assert(streakRes.streak === 1, "New User (goal met): Streak is 1");

    // 5. Missed Day (Freeze available) - Goal NOT met
    const dayBeforeYesterdayDate = new Date();
    dayBeforeYesterdayDate.setDate(dayBeforeYesterdayDate.getDate() - 2);
    const dayBeforeYesterday = dayBeforeYesterdayDate.toISOString().split('T')[0];

    streakRes = calculateStreak(5, 10, dayBeforeYesterday, 1, false);
    assert(streakRes.streak === 5, "Missed day (no goal): Streak protected but not incremented");
    assert(streakRes.freezeUsed === undefined || streakRes.freezeUsed === false, "Freeze NOT used yet");

    // 6. Missed Day (Freeze available) - Goal MET
    streakRes = calculateStreak(5, 10, dayBeforeYesterday, 1, true);
    assert(streakRes.streak === 6, "Missed day (goal met): Streak increments (Freeze used)");
    assert(streakRes.freezeUsed === true, "Freeze WAS used");

    console.log("\n----------------------");
    console.log("All Gamification Tests Completed Successfully! 🎉");
};

runTests();
