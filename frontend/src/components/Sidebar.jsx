import { useState } from "react";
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
  Pencil,
  Settings,
  Sparkles,
} from "lucide-react";
import "./Sidebar.css";

const primaryItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare, badge: "3" },
  { name: "Calendar", icon: CalendarDays },
  { name: "Analytics", icon: BarChart3 },
  { name: "AI Coach", icon: Sparkles },
];

function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <aside className="sidebar">
      <a className="sidebar-brand" href="#dashboard" aria-label="DailyTrack home">
        <span className="brand-icon"><Check size={16} strokeWidth={3} /></span>
        <span>Daily<span>Track</span></span>
      </a>

      <div className="sidebar-scroll">
        <p className="menu-heading">WORKSPACE</p>
        <nav className="sidebar-menu" aria-label="Main navigation">
          {primaryItems.map(({ name, icon: Icon, badge }) => (
            <button
              key={name}
              className={`menu-item ${activeItem === name ? "active" : ""}`}
              onClick={() => setActiveItem(name)}
              type="button"
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{name}</span>
              {badge && <span className="menu-badge">{badge}</span>}
            </button>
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
          <div className="timer-meta"><span>FOCUS</span><span><Flame size={12} /> TODAY</span></div>
          <div className="timer-circle"><strong>25:00</strong><small>REMAINING</small></div>
          <div className="timer-controls"><button aria-label="Start focus timer" type="button">▶</button><button aria-label="Reset timer" type="button">↻</button></div>
        </div>

        <div className="energy-row"><span><Sparkles size={15} /> Energy</span><span className="energy-level"><i>●</i><i>●</i><i>●</i></span></div>
      </div>

      <div className="sidebar-bottom">
        <button className="menu-item" type="button"><Settings size={16} /><span>Settings</span></button>
        <button className="menu-item" type="button"><CircleHelp size={16} /><span>Help center</span></button>
        <div className="sidebar-profile"><span className="profile-avatar">A</span><span><strong>Amjad</strong><small>Personal space</small></span><ListTodo size={15} /></div>
      </div>
    </aside>
  );
}

export default Sidebar;
