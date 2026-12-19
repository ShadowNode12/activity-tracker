import { ChevronRight, CircleHelp } from "lucide-react";
import { Link } from "react-router-dom";
import OverviewCards from "../components/OverviewCards";

function DashboardPage() {
  return (
    <>
      <section className="daily-overview">
        <div className="greeting-block">
          <div className="greeting-icon">✳</div>
          <div>
            <p className="eyebrow">WEDNESDAY, DECEMBER 25</p>
            <h1>Good evening,<br />Amjad.</h1>
            <p className="greeting-note">A little progress each day adds up.</p>
          </div>
        </div>
        <div className="today-count">
          <p className="eyebrow">TODAY</p>
          <strong>4</strong>
          <span>Tasks left</span>
        </div>
        <div className="velocity-stat">
          <div className="stat-heading"><span>7-Day Velocity</span><span className="trend-mark">↗</span></div>
          <div className="mini-bars" aria-label="Weekly task activity">
            {[36, 55, 43, 70, 53, 88, 63].map((height, index) => (
              <div className="bar-column" key={index}>
                <span className={index === 5 ? "bar today" : "bar"} style={{ height: `${height}%` }} />
                <small>{["F", "S", "S", "M", "T", "W", "T"][index]}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="progress-stat">
          <div className="progress-stat-heading"><strong>67%</strong><span>Daily progress</span></div>
          <p>You're building a steady rhythm.</p>
          <div className="progress-track"><span /></div>
          <small>8 of 12 tasks completed</small>
        </div>
      </section>

      <div className="board-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h2>Today's focus</h2>
        </div>
        <Link className="view-all" to="/tasks">View all tasks <ChevronRight size={15} /></Link>
      </div>
      <OverviewCards />

      <footer className="dashboard-footer">
        <span><span className="online-dot" /> All caught up with your day</span>
        <button aria-label="Help center" type="button"><CircleHelp size={15} /> Help center</button>
      </footer>
    </>
  );
}

export default DashboardPage;
