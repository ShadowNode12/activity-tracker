import { Plus, Search, UserRound } from "lucide-react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/tasks?q=${encodeURIComponent(query)}` : "/tasks");
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <form className="search-box" onSubmit={submitSearch} role="search">
            <Search aria-hidden="true" size={16} />
            <input
              aria-label="Search tasks"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search tasks..."
              type="search"
              value={searchTerm}
            />
            <button className="search-submit" type="submit">Go</button>
          </form>
          <div className="topbar-actions">
            <Link className="user-chip" aria-label="Sign in" to="/login">
              <span className="mini-avatar"><UserRound size={13} /></span><span>Sign in</span>
            </Link>
            <Link className="quick-capture" to="/tasks?new=1"><Plus size={15} /> Quick Capture</Link>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default App;
