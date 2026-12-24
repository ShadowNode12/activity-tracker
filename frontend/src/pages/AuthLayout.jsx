import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import "./AuthPages.css";

function AuthLayout({ eyebrow, title, description, children }) {
  return (
    <div className="auth-layout">
      <aside className="auth-story">
        <Link className="auth-brand" to="/" aria-label="DailyTrack home">
          <span className="auth-brand-icon"><Check size={17} strokeWidth={3} /></span>
          <span>Daily<span>Track</span></span>
        </Link>
        <div className="auth-story-copy">
          <p className="eyebrow">A CALMER WAY TO GET THINGS DONE</p>
          <h2>Make room for what matters.</h2>
          <p>Bring your daily tasks, progress, and focus into one thoughtful workspace.</p>
        </div>
        <div className="auth-story-decoration" aria-hidden="true"><span /><span /><span /></div>
        <p className="auth-story-footer">Plan with care. Make steady progress.</p>
      </aside>

      <main className="auth-main">
        <section className="auth-card">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
        </section>
      </main>
    </div>
  );
}

export default AuthLayout;
