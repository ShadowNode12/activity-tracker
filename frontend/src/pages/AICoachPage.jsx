import { useMemo, useState } from "react";
import { Heart, Lightbulb, MessageCircle, Sparkles, WandSparkles } from "lucide-react";
import useTasks from "../context/useTasks";
import { getTodayInAppTimezone } from "../utils/taskDates";
import { calculateTaskProgress } from "../utils/taskProgress";
import "./AICoachPage.css";

function makeSampleCoaching(progress, tasks) {
  const today = getTodayInAppTimezone();
  const incompleteToday = tasks.find((task) => task.date === today && !task.completed);
  const rate = Math.round(progress.completionRate);

  return {
    summary: progress.totalTasks === 0
      ? "There are no task records yet, so this is a good moment to choose one small priority."
      : `You have completed ${progress.completedTasks} of ${progress.totalTasks} tasks overall, for a ${rate}% completion rate.`,
    feedback: progress.tasksToday === 0
      ? "You have not recorded any tasks for today yet. A short, focused list can make it easier to begin."
      : `You have completed ${progress.completedToday} of ${progress.tasksToday} tasks dated today.`,
    suggestion: incompleteToday
      ? `Choose one next step and give it your attention: “${incompleteToday.taskDescription}”.`
      : "Choose one small task for today and give it a clear start and finish.",
    motivation: progress.currentStreak > 0
      ? `You have completed tasks on ${progress.currentStreak} consecutive day${progress.currentStreak === 1 ? "" : "s"}. Keep your next step manageable.`
      : "A fresh start can be one small task. Begin with something you can finish.",
  };
}

const responseSections = [
  { field: "summary", label: "Summary", icon: MessageCircle, tone: "sage" },
  { field: "feedback", label: "Feedback", icon: Heart, tone: "clay" },
  { field: "suggestion", label: "Suggestion", icon: Lightbulb, tone: "gold" },
  { field: "motivation", label: "Motivation", icon: Sparkles, tone: "blue" },
];

function AICoachPage() {
  const { tasks } = useTasks();
  const [showSample, setShowSample] = useState(false);
  const progress = useMemo(() => calculateTaskProgress(tasks), [tasks]);
  const sample = useMemo(() => makeSampleCoaching(progress, tasks), [progress, tasks]);

  return (
    <section className="coach-page">
      <header className="coach-heading">
        <p className="eyebrow">PERSONAL GUIDANCE</p>
        <h1>AI Coach</h1>
        <p>Turn your task activity into one clear next step.</p>
      </header>

      <section className="coach-intro-card">
        <div className="coach-intro-copy">
          <span className="coach-sparkle-icon"><Sparkles size={19} /></span>
          <p className="eyebrow">A MOMENT TO REFLECT</p>
          <h2>A little perspective can help you move forward.</h2>
          <p>The coach uses your task progress and recent task history to prepare focused feedback.</p>
          <button className="coach-preview-button" onClick={() => setShowSample((visible) => !visible)} type="button">
            <WandSparkles size={15} /> {showSample ? "Hide sample" : "Show sample coaching"}
          </button>
          <small className="coach-preview-note">Sample preview based on your current demo tasks</small>
        </div>
        <div className="coach-orbit" aria-hidden="true">
          <span className="orbit-ring orbit-ring-one" />
          <span className="orbit-ring orbit-ring-two" />
          <span className="orbit-center"><Sparkles size={27} /></span>
          <i className="orbit-dot orbit-dot-one" />
          <i className="orbit-dot orbit-dot-two" />
          <i className="orbit-dot orbit-dot-three" />
        </div>
      </section>

      <div className="coach-context-strip">
        <span><strong>{progress.tasksToday}</strong> tasks today</span>
        <span><strong>{progress.completedTasks}</strong> completed overall</span>
        <span><strong>{Math.round(progress.completionRate)}%</strong> completion rate</span>
      </div>

      <div className="coach-response-heading">
        <div><p className="eyebrow">COACHING NOTES</p><h2>Your guidance</h2></div>
        {showSample && <span className="sample-badge">SAMPLE</span>}
      </div>

      {showSample ? (
        <div className="coach-response-grid">
          {responseSections.map(({ field, label, icon: Icon, tone }) => (
            <article className="coach-response-card" key={field}>
              <span className={`coach-response-icon ${tone}`}><Icon size={17} /></span>
              <h3>{label}</h3>
              <p>{sample[field]}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="coach-empty-state">
          <span><MessageCircle size={18} /></span>
          <div><strong>Your coaching notes will appear here.</strong><p>Preview the four-part response to see how this page is organized.</p></div>
        </div>
      )}
    </section>
  );
}

export default AICoachPage;
