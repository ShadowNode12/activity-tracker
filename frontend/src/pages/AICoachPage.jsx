import { useMemo, useState } from "react";
import { Heart, Lightbulb, LoaderCircle, MessageCircle, Sparkles, WandSparkles } from "lucide-react";
import { apiRequest } from "../api/apiRequest";
import useAuth from "../context/useAuth";
import useTasks from "../context/useTasks";
import { getTodayInAppTimezone } from "../utils/taskDates";
import { calculateTaskProgress } from "../utils/taskProgress";
import "./AICoachPage.css";

const responseSections = [
  { field: "summary", label: "Summary", icon: MessageCircle, tone: "sage" },
  { field: "feedback", label: "Feedback", icon: Heart, tone: "clay" },
  { field: "suggestion", label: "Suggestion", icon: Lightbulb, tone: "gold" },
  { field: "motivation", label: "Motivation", icon: Sparkles, tone: "blue" },
];

function AICoachPage() {
  const { auth, logout } = useAuth();
  const { tasks } = useTasks();
  const [coaching, setCoaching] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const progress = useMemo(() => calculateTaskProgress(tasks), [tasks]);

  async function requestCoaching() {
    if (!auth?.token) {
      setError("Your session is missing. Please sign in again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await apiRequest("/api/ai-coach", { token: auth.token });
      const hasAllFields = responseSections.every(
        ({ field }) => typeof response?.[field] === "string" && response[field].trim(),
      );

      if (!hasAllFields) {
        throw new Error("The backend returned an incomplete coaching response. Please try again.");
      }

      setCoaching(response);
    } catch (requestError) {
      if (requestError.status === 401) {
        logout();
        return;
      }

      setError(requestError.message || "Could not load coaching right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const today = getTodayInAppTimezone();
  const tasksToday = tasks.filter((task) => task.date === today);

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
          <button
            className="coach-preview-button"
            disabled={loading}
            onClick={requestCoaching}
            type="button"
          >
            {loading ? <LoaderCircle className="coach-spinner" size={15} /> : <WandSparkles size={15} />}
            {loading ? "Preparing your coaching…" : coaching ? "Refresh coaching" : "Get coaching"}
          </button>
        </div>
        <div className="coach-hero-response" aria-live="polite">
          {coaching ? responseSections.map(({ field, label }) => (
            <div className="coach-hero-note" key={field}>
              <span>{label}</span>
              <p>{coaching[field]}</p>
            </div>
          )) : (
            <div className="coach-hero-welcome">
              <Sparkles size={22} />
              <strong>{loading ? "Preparing your guidance" : "Your guidance will appear here"}</strong>
              <p>{loading ? "The coach is reviewing your recent activity." : "Choose Get coaching to see your summary, feedback, next step, and motivation in this panel."}</p>
            </div>
          )}
        </div>
      </section>

      <div className="coach-response-heading">
        <div><p className="eyebrow">COACHING NOTES</p><h2>Your guidance</h2></div>
        {coaching && <span className="sample-badge">AI COACH</span>}
      </div>

      {error && (
        <div className="coach-error-state" role="alert">
          <strong>We couldn’t prepare your coaching.</strong>
          <p>{error}</p>
        </div>
      )}

      {coaching ? (
        <div className="coach-response-grid" aria-live="polite">
          {responseSections.map(({ field, label, icon: Icon, tone }) => (
            <article className="coach-response-card" key={field}>
              <span className={`coach-response-icon ${tone}`}><Icon size={17} /></span>
              <h3>{label}</h3>
              <p>{coaching[field]}</p>
            </article>
          ))}
        </div>
      ) : !error && (
        <div className="coach-empty-state" aria-live="polite">
          <span>{loading ? <LoaderCircle className="coach-spinner" size={18} /> : <MessageCircle size={18} />}</span>
          <div>
            <strong>{loading ? "Your coaching is being prepared." : "Your coaching notes will appear here."}</strong>
            <p>{loading ? "This can take a few moments while the AI reviews your task history." : "Choose Get coaching when you’re ready to ask the AI Coach."}</p>
          </div>
        </div>
      )}

      <div className="coach-context-strip">
        <span><strong>{tasksToday.length}</strong> tasks today</span>
        <span><strong>{progress.completedTasks}</strong> completed overall</span>
        <span><strong>{Math.round(progress.completionRate)}%</strong> completion rate</span>
      </div>
    </section>
  );
}

export default AICoachPage;
