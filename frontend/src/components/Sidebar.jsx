import {
  BarChart3,
  CalendarDays,
  Check,
  CheckSquare,
  Clock3,
  Flame,
  LayoutDashboard,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import useFocusTimer from "../hooks/useFocusTimer";
import useTasks from "../context/useTasks";
import "./Sidebar.css";

const primaryItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
  { name: "My Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Calendar", path: "/calendar", icon: CalendarDays },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "AI Coach", path: "/ai-coach", icon: Sparkles },
];

function Sidebar() {
  const timer = useFocusTimer();
  const { tasks } = useTasks();
  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <aside className="sidebar">
      <Link className="sidebar-brand" to="/" aria-label="DailyTrack home">
        <span className="brand-icon"><Check size={16} strokeWidth={3} /></span>
        <span>Daily<span>Track</span></span>
      </Link>

      <div className="sidebar-scroll">
        <p className="menu-heading">WORKSPACE</p>
        <nav className="sidebar-menu" aria-label="Main navigation">
          {primaryItems.map(({ name, path, icon: Icon, end }) => (
            <NavLink
              key={name}
              to={path}
              end={end}
              aria-label={name}
              className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{name}</span>
              {name === "My Tasks" && pendingCount > 0 && <span className="menu-badge">{pendingCount}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-divider" />

        <div className="timer-title"><Clock3 size={15} /><span>Focus timer</span></div>
        <div className="timer-card">
          <div className="timer-meta">
            <span>{timer.isComplete ? "COMPLETE" : timer.isRunning ? "FOCUSING" : "READY"}</span>
            <span><Flame size={12} /> {timer.focusDurationMinutes} MIN</span>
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
      </div>

      <div className="sidebar-bottom">
        <NavLink aria-label="Settings" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`} to="/settings">
          <Settings size={16} /><span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
