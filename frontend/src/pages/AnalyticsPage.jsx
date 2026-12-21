import { CalendarDays, CheckCircle2, Flame, ListTodo, Target } from "lucide-react";
import useTasks from "../context/useTasks";
import { addDaysToDate, formatTaskDate, getTodayInAppTimezone } from "../utils/taskDates";
import { calculateTaskProgress } from "../utils/taskProgress";
import "./AnalyticsPage.css";

function AnalyticsPage() {
  const { tasks } = useTasks();
  const progress = calculateTaskProgress(tasks);
  const todayRate = progress.tasksToday
    ? Math.round((progress.completedToday / progress.tasksToday) * 100)
    : 0;
  const today = getTodayInAppTimezone();
  const activity = Array.from({ length: 14 }, (_, index) => {
    const date = addDaysToDate(today, index - 13);
    const dayTasks = tasks.filter((task) => task.date === date);
    const utcDate = new Date(`${date}T00:00:00Z`);
    return {
      date,
      dayLabel: new Intl.DateTimeFormat(undefined, { weekday: "short", timeZone: "UTC" }).format(utcDate),
      shortDate: new Intl.DateTimeFormat(undefined, { month: "numeric", day: "numeric", timeZone: "UTC" }).format(utcDate),
      total: dayTasks.length,
      completed: dayTasks.filter((task) => task.completed).length,
    };
  });
  const weeklyActivity = activity.slice(-7);
  const maxDailyCompleted = Math.max(1, ...weeklyActivity.map((day) => day.completed));
  const maxDailyTotal = Math.max(1, ...activity.map((day) => day.total));

  const metrics = [
    { label: "Total tasks", value: progress.totalTasks, note: "Tasks in your tracker", icon: ListTodo, tone: "sage" },
    { label: "Completed tasks", value: progress.completedTasks, note: "Completed across all dates", icon: CheckCircle2, tone: "green" },
    { label: "Tasks today", value: progress.tasksToday, note: "Dated for today", icon: CalendarDays, tone: "clay" },
    { label: "Completed today", value: progress.completedToday, note: "Finished today", icon: Target, tone: "gold" },
  ];

  return (
    <section className="analytics-page">
      <header className="analytics-heading">
        <p className="eyebrow">YOUR PROGRESS</p>
        <h1>Analytics</h1>
        <p>Clear signals from the tasks you’ve recorded.</p>
      </header>

      <div className="analytics-highlights">
        <article className="analytics-rate-card">
          <div className="analytics-card-heading"><span className="analytics-icon"><Target size={18} /></span><span className="eyebrow">OVERALL COMPLETION RATE</span></div>
          <strong className="analytics-rate-value">{Math.round(progress.completionRate)}<small>%</small></strong>
          <div className="analytics-progress-track" role="progressbar" aria-label="Overall completion rate" aria-valuenow={Math.round(progress.completionRate)} aria-valuemin="0" aria-valuemax="100">
            <span style={{ width: `${Math.min(progress.completionRate, 100)}%` }} />
          </div>
          <p>{progress.completedTasks} completed out of {progress.totalTasks} total tasks</p>
        </article>

        <article className="analytics-streak-card">
          <span className="streak-flame"><Flame size={19} /></span>
          <p className="eyebrow">CURRENT STREAK</p>
          <strong>{progress.currentStreak}<small> {progress.currentStreak === 1 ? "day" : "days"}</small></strong>
          <p>Consecutive days with at least one completed task.</p>
        </article>
      </div>

      <div className="analytics-section-heading">
        <div><p className="eyebrow">TASK COUNTS</p><h2>Your activity at a glance</h2></div>
        <span className="analytics-today-rate">Today’s completion: {todayRate}%</span>
      </div>

      <div className="analytics-metric-grid">
        {metrics.map(({ label, value, note, icon: Icon, tone }) => (
          <article className="analytics-metric-card" key={label}>
            <span className={`analytics-metric-icon ${tone}`}><Icon size={17} /></span>
            <p>{label}</p>
            <strong>{value}</strong>
            <small>{note}</small>
          </article>
        ))}
      </div>

      <div className="analytics-chart-grid">
        <article className="analytics-chart-card">
          <header className="analytics-chart-heading">
            <div><p className="eyebrow">LAST 7 DAYS</p><h2>Completed tasks</h2></div>
            <span className="chart-legend"><i className="completed-legend" /> Completed</span>
          </header>
          <div className="weekly-chart" role="img" aria-label="Completed tasks by day for the last seven days">
            {weeklyActivity.map((day) => (
              <div className="weekly-chart-column" key={day.date} aria-label={`${formatTaskDate(day.date)}: ${day.completed} completed`}>
                <div className="weekly-chart-track"><span style={{ height: `${day.completed ? Math.max((day.completed / maxDailyCompleted) * 100, 5) : 2}%` }} /></div>
                <small>{day.dayLabel.slice(0, 1)}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="analytics-chart-card">
          <header className="analytics-chart-heading">
            <div><p className="eyebrow">LAST 14 DAYS</p><h2>Task activity</h2></div>
            <div className="chart-legend-group"><span className="chart-legend"><i className="total-legend" /> Total</span><span className="chart-legend"><i className="completed-legend" /> Completed</span></div>
          </header>
          <div className="activity-chart" role="img" aria-label="Total and completed tasks by date for the last fourteen days">
            {activity.map((day) => (
              <div className="activity-chart-column" key={day.date} aria-label={`${formatTaskDate(day.date)}: ${day.completed} completed of ${day.total} tasks`}>
                <div className="activity-chart-track">
                  <span className="activity-total-bar" style={{ height: `${day.total ? Math.max((day.total / maxDailyTotal) * 100, 5) : 2}%` }} />
                  <span className="activity-completed-bar" style={{ height: `${day.completed ? Math.max((day.completed / maxDailyTotal) * 100, 5) : 0}%` }} />
                </div>
                <small>{day.shortDate}</small>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default AnalyticsPage;
