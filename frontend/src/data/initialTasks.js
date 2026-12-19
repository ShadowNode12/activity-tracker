import { addDaysToDate, getTodayInAppTimezone } from "../utils/taskDates";

const today = getTodayInAppTimezone();

// Demo records deliberately use only the fields returned by TaskResponseDTO.
export const initialTasks = [
  { id: 1, date: addDaysToDate(today, -5), taskDescription: "Write the project outline", completed: true },
  { id: 2, date: addDaysToDate(today, -4), taskDescription: "Review the reading notes", completed: true },
  { id: 3, date: addDaysToDate(today, -3), taskDescription: "Organize the workspace", completed: false },
  { id: 4, date: addDaysToDate(today, -2), taskDescription: "Prepare questions for the meeting", completed: true },
  { id: 5, date: addDaysToDate(today, -1), taskDescription: "Update the weekly plan", completed: false },
  { id: 6, date: today, taskDescription: "Plan today's priorities", completed: true },
  { id: 7, date: today, taskDescription: "Take a short movement break", completed: false },
  { id: 8, date: today, taskDescription: "Review the activity tracker UI", completed: false },
  { id: 9, date: today, taskDescription: "Write down one thing learned today", completed: false },
  { id: 10, date: today, taskDescription: "Prepare tomorrow's first task", completed: false },
  { id: 11, date: today, taskDescription: "Clear the inbox", completed: false },
  { id: 12, date: today, taskDescription: "Read for fifteen minutes", completed: false },
];
