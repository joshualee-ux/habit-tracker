import { Habit } from '../types/habit';

/**
 * Get today's date as ISO string (YYYY-MM-DD)
 */
function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Calculate the current streak (consecutive days from today backwards)
 */
export function getCurrentStreak(habit: Habit): number {
  if (habit.completedDates.length === 0) return 0;

  const today = getTodayDate();
  const dateSet = new Set(habit.completedDates);
  
  // Start checking from today (or yesterday if today isn't completed)
  let checkDate = new Date(today);
  if (!dateSet.has(today)) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  // Get the earliest date to prevent infinite loop
  const sortedDates = [...habit.completedDates].sort();
  const earliestDate = new Date(sortedDates[0]);

  let streak = 0;
  
  // Count backwards while dates are consecutive
  while (checkDate >= earliestDate) {
    const dateStr = checkDate.toISOString().split('T')[0];
    if (dateSet.has(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      // Gap found, streak is broken
      break;
    }
  }

  return streak;
}

/**
 * Calculate the best streak (longest consecutive period in history)
 */
export function getBestStreak(habit: Habit): number {
  if (habit.completedDates.length === 0) return 0;
  if (habit.completedDates.length === 1) return 1;

  const sortedDates = [...habit.completedDates].sort();
  let bestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = new Date(sortedDates[i - 1]);
    const currDate = new Date(sortedDates[i]);
    
    // Calculate days difference
    const daysDiff = Math.floor(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === 1) {
      // Consecutive day
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      // Gap found, reset current streak
      currentStreak = 1;
    }
  }

  return bestStreak;
}

