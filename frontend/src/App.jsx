import {
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Command,
  Filter,
  Plus,
  Search,
} from "lucide-react";
import Sidebar from "./components/Sidebar";
import OverviewCards from "./components/OverviewCards";
import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <label className="search-box">
            <Search size={16} />
            <input aria-label="Search tasks" placeholder="Search tasks..." />
            <kbd><Command size={11} /> K</kbd>
          </label>
          <div className="topbar-actions">
            <button className="quiet-button sort-button">Sort by <ChevronDown size={14} /></button>
            <button className="quiet-button"><Filter size={15} /> Filters</button>
            <button className="user-chip" aria-label="Account menu">
              <span className="mini-avatar">A</span><span>Amjad</span><ChevronDown size={13} />
            </button>
            <button className="quick-capture"><Plus size={15} /> Quick Capture</button>
          </div>
        </header>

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
          <button className="view-all">View all tasks <ChevronRight size={15} /></button>
        </div>
        <OverviewCards />

        <footer className="dashboard-footer">
          <span><span className="online-dot" /> All caught up with your day</span>
          <button aria-label="Help"><CircleHelp size={15} /> Help center</button>
        </footer>
      </main>
    </div>
  );
}

export default App;
