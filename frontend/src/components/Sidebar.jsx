
import {
  LayoutDashboard,
  CheckSquare,
  BarChart3,
  Sparkles,
  Settings,
  CalendarDays
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Tasks", icon: CheckSquare },
    { name: "Calendar", icon: CalendarDays },
    { name: "Analytics", icon: BarChart3 },
    { name: "AI Coach", icon: Sparkles }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <CheckSquare size={22} />
        </div>
        <h2>DailyTrack</h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MENU</p>

        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className={`menu-item ${index === 0 ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <Settings size={19} />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
