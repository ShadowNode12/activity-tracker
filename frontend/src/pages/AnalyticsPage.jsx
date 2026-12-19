import { CalendarDays, CheckCircle2, Flame, ListTodo, Target } from "lucide-react";
import useTasks from "../context/useTasks";
import { calculateTaskProgress } from "../utils/taskProgress";
import "./AnalyticsPage.css";

function AnalyticsPage() {
  const { tasks } = useTasks();
  const progress = calculateTaskProgress(tasks);
  const todayRate = progress.tasksToday
    ? Math.round((progress.completedToday / progress.tasksToday) * 100)
    : 0;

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
    </section>
  );
}

export default AnalyticsPage;
