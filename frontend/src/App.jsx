import { LogOut, Search } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import useAuth from "./context/useAuth";
import useTasks from "./context/useTasks";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { auth, logout } = useAuth();
  const { error, isLoading } = useTasks();

  function submitSearch(event) {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? "/tasks?q=" + encodeURIComponent(query) : "/tasks");
  }

  function signOut() {
    logout();
    navigate("/login", { replace: true });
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
            <span className="signed-in-user" title={auth?.userDTO?.email}>
              <span className="signed-in-avatar" aria-hidden="true">{auth?.userDTO?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}</span>
              <span className="signed-in-name">{auth?.userDTO?.name || "Account"}</span>
            </span>
            <button aria-label="Sign out of DailyTrack" className="user-chip" onClick={signOut} type="button">
              <LogOut aria-hidden="true" size={15} />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {isLoading && <p className="data-status" role="status">Loading your tasks…</p>}
        {error && <p className="data-status error" role="alert">{error}</p>}
        <Outlet />
      </main>
    </div>
  );
}

export default App;
