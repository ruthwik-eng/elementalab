# Manual Fixes Required for streakService.ts

The file `services/streakService.ts` is currently locked and needs manual edits. Here are the exact changes:

## Change 1: Add getLocalDateString helper function

**Location:** After the `StreakUpdateResult` interface, before `calculateStreak` function

**Add this code:**
```typescript
/**
 * Get local date string in YYYY-MM-DD format.
 * Uses local timezone to avoid DST/timezone issues.
 * 
 * @param date Optional date to convert (defaults to now)
 * @returns Date string in YYYY-MM-DD format (local timezone)
 */
const getLocalDateString = (date?: Date): string => {
    const d = date || new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};
```

## Change 2: Update calculateStreak function documentation

**Location:** Replace the JSDoc comment for `calculateStreak` function (lines 10-19)

**Replace with:**
```typescript
/**
 * Calculates new streak based on current streak and last active date.
 * Uses LOCAL DATE to avoid timezone issues.
 * 
 * PASSIVE MODE (app load): Call with isGoalMet = false.
 *   - Only resets streak to 0 when broken (diffDays > 1, no freeze)
 *   - Never increments streak on app open
 *   - Used to validate and correct stale streak data
 * 
 * ACTIVE MODE (goal completed): Call with isGoalMet = true.
 *   - Increments streak when continuing (diffDays === 1)
 *   - Starts new streak (0 → 1) when recovering after break or first time
 *   - Used when user completes daily goal
 * 
 * @param currentStreak Current streak count
 * @param currentLongest Longest streak count
 * @param lastActiveDateStr Last active date in YYYY-MM-DD format
 * @param freezeInventory Current number of freezes available
 * @param isGoalMet Whether the daily goal has been met today (false for passive, true for active)
 * @returns Object containing new streak values and status
 */
```

## Change 3: Replace date string generation

**Location:** Inside `calculateStreak` function, replace lines 27-33

**Replace:**
```typescript
    // 1. Get current local date string (YYYY-MM-DD)
    const now = new Date();
    // distinct from toISOString() which returns UTC
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const todayStr = `${year}-${month}-${day}`;
```

**With:**
```typescript
    // Get current local date string (YYYY-MM-DD) - single source of truth
    const todayStr = getLocalDateString();
```

## Change 4: Fix RULE 2 (diffDays === 0)

**Location:** Replace the RULE 2 block (lines 61-71)

**Replace:**
```typescript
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
```

**With:**
```typescript
    // RULE 2: If already active today (diffDays === 0)
    if (diffDays === 0) {
        // Special case: If streak is 0 and goal just met today, start new streak (first day)
        // This handles the case where passive reset set streak to 0, then user completes goal same day
        if (currentStreak === 0 && isGoalMet) {
            return {
                streak: 1,
                longestStreak: Math.max(1, currentLongest),
                lastActiveDate: todayStr,
                status: "increased"
            };
        }
        // Already active today - no change unless starting new streak (handled above)
        return {
            streak: currentStreak,
            longestStreak: currentLongest,
            lastActiveDate: todayStr,
            status: "same"
        };
    }
```

## Change 5: Update comment in RULE 3

**Location:** Line 84, update the comment

**Replace:**
```typescript
        // Goal not met yet, streak stays same but protected (not broken yet)
```

**With:**
```typescript
        // Goal not met yet, streak stays same but protected (not broken yet)
        // Passive mode: keep streak unchanged until goal is met
```

## Change 6: Fix RULE 4 (diffDays > 1)

**Location:** Replace the final part of RULE 4 (lines 119-126)

**Replace:**
```typescript
        // Streak resets (Today might start a new streak if goal met, or be 0 if not)
        const newStreak = isGoalMet ? 1 : 0;
        return {
            streak: newStreak,
            longestStreak: currentLongest,
            lastActiveDate: todayStr,
            status: "broken"
        };
```

**With:**
```typescript
        // Streak resets (missed 2+ days)
        if (isGoalMet) {
            // Active path: User just completed goal after break - start new streak with success message
            // Status is "increased" not "broken" because this is a positive action (new streak started)
            return {
                streak: 1,
                longestStreak: currentLongest, // Don't update longestStreak for new streak of 1
                lastActiveDate: todayStr,
                status: "increased"
            };
        }
        // Passive path: Streak broken, reset to 0 (no increment on app open)
        return {
            streak: 0,
            longestStreak: currentLongest, // Preserve longest streak when resetting
            lastActiveDate: todayStr,
            status: "broken"
        };
```

## Change 7: Update date comparison comment

**Location:** Line 53, update the comment

**Replace:**
```typescript
    // 2. Compare dates using start-of-day timestamps
```

**With:**
```typescript
    // Compare dates using start-of-day timestamps (local timezone)
```

## Change 8: Update day difference comment

**Location:** Line 57, update the comment

**Replace:**
```typescript
    // Calculate difference in FULL days
```

**With:**
```typescript
    // Calculate difference in FULL calendar days
```

## Change 9: Update fallback comment

**Location:** Line 129, add comment before the fallback return

**Add before the return statement:**
```typescript
    // Fallback: Invalid or future date - reset streak
```

---

# Manual Fixes Required for testGamification.ts

Add these test cases after test case 6 (before the final console.log):

```typescript
    // 7. Passive validation: Missed 2+ days, goal NOT met - Streak should reset to 0
    const sevenDaysAgoDate = new Date();
    sevenDaysAgoDate.setDate(sevenDaysAgoDate.getDate() - 7);
    // Use local date string format (YYYY-MM-DD) to avoid timezone issues
    const sevenDaysAgo = `${sevenDaysAgoDate.getFullYear()}-${String(sevenDaysAgoDate.getMonth() + 1).padStart(2, '0')}-${String(sevenDaysAgoDate.getDate()).padStart(2, '0')}`;
    streakRes = calculateStreak(5, 10, sevenDaysAgo, 0, false);
    assert(streakRes.streak === 0, "Passive: Missed 7 days (no goal): Streak resets to 0");
    assert(streakRes.status === "broken", "Status is 'broken'");

    // 8. Active after break: Streak 0, lastActiveDate is today, goal MET - Should start new streak
    const todayDate = new Date();
    const todayStr = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`;
    streakRes = calculateStreak(0, 10, todayStr, 0, true);
    assert(streakRes.streak === 1, "Active after break: Streak 0 + today + goal met → Streak becomes 1");
    assert(streakRes.status === "increased", "Status is 'increased' (new streak started)");

    // 9. Active after 2+ day break: Goal MET - Should start new streak with success message
    streakRes = calculateStreak(5, 10, sevenDaysAgo, 0, true);
    assert(streakRes.streak === 1, "Active after break: Missed 7 days + goal met → New streak of 1");
    assert(streakRes.status === "increased", "Status is 'increased' (not 'broken') for new streak");
```
