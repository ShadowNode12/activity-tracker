import {
  ChevronDown,
  Command,
  Filter,
  Plus,
  Search,
} from "lucide-react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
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
            <button className="quiet-button sort-button" type="button">Sort by <ChevronDown size={14} /></button>
            <button className="quiet-button" type="button"><Filter size={15} /> Filters</button>
            <button className="user-chip" aria-label="Account menu" type="button">
              <span className="mini-avatar">A</span><span>Amjad</span><ChevronDown size={13} />
            </button>
            <button className="quick-capture" type="button"><Plus size={15} /> Quick Capture</button>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default App;
