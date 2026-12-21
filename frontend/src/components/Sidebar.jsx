import {
  BarChart3,
  CalendarDays,
  Check,
  CheckSquare,
  ChevronDown,
  CircleHelp,
  Clock3,
  Flame,
  LayoutDashboard,
  ListTodo,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import useFocusTimer from "../hooks/useFocusTimer";
import "./Sidebar.css";

const primaryItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
  { name: "My Tasks", path: "/tasks", icon: CheckSquare, badge: "3" },
  { name: "Calendar", path: "/calendar", icon: CalendarDays },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "AI Coach", path: "/ai-coach", icon: Sparkles },
];

function Sidebar() {
  const timer = useFocusTimer();

  return (
    <aside className="sidebar">
      <Link className="sidebar-brand" to="/" aria-label="DailyTrack home">
        <span className="brand-icon"><Check size={16} strokeWidth={3} /></span>
        <span>Daily<span>Track</span></span>
      </Link>

      <div className="sidebar-scroll">
        <p className="menu-heading">WORKSPACE</p>
        <nav className="sidebar-menu" aria-label="Main navigation">
          {primaryItems.map(({ name, path, icon: Icon, badge, end }) => (
            <NavLink
              key={name}
              to={path}
              end={end}
              className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{name}</span>
              {badge && <span className="menu-badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-divider" />

        <div className="side-section-title">
          <p className="menu-heading">DAILY RITUALS</p>
          <button aria-label="Edit daily rituals" type="button"><Pencil size={13} /></button>
        </div>
        <div className="ritual-icons" aria-label="Daily rituals">
          {["☼", "◉", "♧", "⌁", "✦"].map((ritual, index) => (
            <span className={index === 0 ? "ritual-done" : ""} key={ritual}>{ritual}</span>
          ))}
        </div>
        <div className="ritual-progress"><span>●</span> 0 / 5 done</div>

        <div className="sidebar-divider" />

        <button className="timer-title" type="button">
          <Clock3 size={15} /><span>Focus timer</span><ChevronDown size={13} />
        </button>
        <div className="timer-card">
          <div className="timer-meta">
            <span>{timer.isComplete ? "COMPLETE" : timer.isRunning ? "FOCUSING" : "READY"}</span>
            <span><Flame size={12} /> 25 MIN</span>
          </div>
          <div className="timer-circle" role="timer" aria-label={`${timer.displayTime} remaining`}>
            <strong>{timer.displayTime}</strong>
            <small>{timer.isComplete ? "SESSION DONE" : timer.isRunning ? "REMAINING" : "FOCUS TIME"}</small>
          </div>
          <div className="timer-controls">
            <button
              aria-label={timer.isRunning ? "Pause focus timer" : timer.isComplete ? "Start another focus session" : "Start focus timer"}
              onClick={timer.isRunning ? timer.pause : timer.startOrResume}
              type="button"
            >{timer.isRunning ? <Pause size={13} fill="currentColor" /> : <Play size={12} fill="currentColor" />}</button>
            <button aria-label="Reset focus timer" onClick={timer.reset} type="button"><RotateCcw size={13} /></button>
          </div>
          <span className="timer-action-hint" aria-live="polite">{timer.isRunning ? "Focus session in progress" : timer.isComplete ? "Nice work. Take a short break." : "Ready when you are"}</span>
        </div>

        <div className="energy-row"><span><Sparkles size={15} /> Energy</span><span className="energy-level"><i>●</i><i>●</i><i>●</i></span></div>
      </div>

      <div className="sidebar-bottom">
        <NavLink className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`} to="/settings"><Settings size={16} /><span>Settings</span></NavLink>
        <button className="menu-item" type="button"><CircleHelp size={16} /><span>Help center</span></button>
        <div className="sidebar-profile"><span className="profile-avatar">A</span><span><strong>Amjad</strong><small>Personal space</small></span><ListTodo size={15} /></div>
      </div>
    </aside>
  );
}

export default Sidebar;
