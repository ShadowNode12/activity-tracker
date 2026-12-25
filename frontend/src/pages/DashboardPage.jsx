import { useEffect, useState } from "react";
import { BookOpenText, ChevronRight, LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/apiRequest";
import TaskList from "../components/TaskList";
import useAuth from "../context/useAuth";
import useTasks from "../context/useTasks";
import useProgress from "../context/useProgress";
import { getTodayInAppTimezone } from "../utils/taskDates";
import { calculateTaskProgress } from "../utils/taskProgress";

function DashboardPage() {
  const { auth, logout } = useAuth();
  const { tasks, updateTask } = useTasks();
  const { progress: serverProgress, isLoading: isProgressLoading, error: progressError } = useProgress();
  const [dailyQuote, setDailyQuote] = useState(null);
  const [isQuoteLoading, setIsQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState(false);
  const progress = serverProgress ?? calculateTaskProgress(tasks);
  const todayTasks = tasks
    .filter((task) => task.date === getTodayInAppTimezone())
    .slice(0, 4);

  useEffect(() => {
    let isCurrent = true;

    async function loadDailyQuote() {
      if (!auth?.token) {
        setIsQuoteLoading(false);
        setQuoteError(true);
        return;
      }

      try {
        const response = await apiRequest("/api/daily-quote", { token: auth.token });
        if (isCurrent) {
          setDailyQuote(response?.quote ?? null);
          setQuoteError(!response?.quote?.quote);
        }
      } catch (requestError) {
        if (!isCurrent) return;
        if (requestError.status === 401) {
          logout();
          return;
        }
        setQuoteError(true);
      } finally {
        if (isCurrent) setIsQuoteLoading(false);
      }
    }

    loadDailyQuote();
    return () => { isCurrent = false; };
  }, [auth?.token, logout]);

  function toggleTask(task) {
    updateTask(task.id, {
      date: task.date,
      taskDescription: task.taskDescription,
      completed: !task.completed,
    });
  }

  return (
    <>
      {isProgressLoading && !serverProgress && <p className="data-status" role="status">Loading your progress…</p>}
      {progressError && <p className="data-status error" role="alert">Progress summary unavailable. Showing values calculated from your loaded tasks.</p>}
      <section className="daily-overview">
        <div className="greeting-block">
          <div className="greeting-icon">✳</div>
          <div>
            <p className="eyebrow">YOUR DAILY OVERVIEW</p>
            <h1>Good day.</h1>
            <p className="greeting-note">A little progress each day adds up.</p>
          </div>
        </div>
        <div className="today-count">
          <p className="eyebrow">TASKS LEFT TODAY</p>
          <strong>{Math.max(progress.tasksToday - progress.completedToday, 0)}</strong>
          <span>of {progress.tasksToday} tasks</span>
        </div>
        <div className="overview-stat">
          <p className="eyebrow">COMPLETED TODAY</p>
          <strong>{progress.completedToday}<small> / {progress.tasksToday}</small></strong>
          <span>tasks completed</span>
        </div>
        <div className="overview-stat">
          <p className="eyebrow">COMPLETION RATE</p>
          <strong>{Math.round(progress.completionRate)}<small>%</small></strong>
          <span>{progress.completedTasks} of {progress.totalTasks} tasks</span>
        </div>
        <div className="overview-stat streak-stat">
          <p className="eyebrow">CURRENT STREAK</p>
          <strong>{progress.currentStreak}<small> days</small></strong>
          <span>keep it going</span>
        </div>
      </section>

      <section className="daily-quote-card" aria-label="Daily quote" aria-live="polite">
        <span className="daily-quote-icon" aria-hidden="true"><BookOpenText size={19} /></span>
        <div className="daily-quote-content">
          <p className="eyebrow">QUOTE OF THE DAY</p>
          {isQuoteLoading ? (
            <p className="daily-quote-loading"><LoaderCircle className="quote-spinner" size={14} /> Finding a little inspiration…</p>
          ) : dailyQuote?.quote ? (
            <>
              <blockquote>“{dailyQuote.quote}”</blockquote>
              {dailyQuote.author && <p className="daily-quote-author">— {dailyQuote.author}</p>}
            </>
          ) : (
            <p className="daily-quote-fallback">
              {quoteError ? "Today's quote is unavailable right now. Please try again later." : "A little progress each day adds up."}
            </p>
          )}
        </div>
      </section>

      <div className="board-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h2>Today's tasks</h2>
        </div>
        <Link className="view-all" to="/tasks">View all tasks <ChevronRight size={15} /></Link>
      </div>

      <div className="dashboard-task-preview">
        <TaskList
          emptyMessage="No tasks scheduled for today. Add a task to get started."
          onToggle={toggleTask}
          showDate={false}
          showActions={false}
          tasks={todayTasks}
        />
      </div>
    </>
  );
}

export default DashboardPage;
