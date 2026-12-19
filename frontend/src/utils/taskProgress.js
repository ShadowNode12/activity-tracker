import { addDaysToDate, getTodayInAppTimezone } from "./taskDates";

export function calculateTaskProgress(tasks) {
  const today = getTodayInAppTimezone();
  const completedTasks = tasks.filter((task) => task.completed);
  const todayTasks = tasks.filter((task) => task.date === today);
  const completedDates = new Set(completedTasks.map((task) => task.date));

  let streakDate = completedDates.has(today) ? today : addDaysToDate(today, -1);
  let currentStreak = 0;

  while (completedDates.has(streakDate)) {
    currentStreak += 1;
    streakDate = addDaysToDate(streakDate, -1);
  }

  return {
    totalTasks: tasks.length,
    completedTasks: completedTasks.length,
    completionRate: tasks.length ? (completedTasks.length / tasks.length) * 100 : 0,
    currentStreak,
    tasksToday: todayTasks.length,
    completedToday: todayTasks.filter((task) => task.completed).length,
  };
}
