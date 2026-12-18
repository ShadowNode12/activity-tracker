
import Sidebar from "./components/Sidebar";
import OverviewCards from "./components/OverviewCards";
import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Let's make today productive.</p>
          </div>

          <div className="user-profile">
            <div className="user-avatar">A</div>
            <div>
              <h4>Amjad</h4>
              <span>Developer</span>
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <h2>Your productivity starts here.</h2>
          <p>Stay focused, complete your tasks and track your progress.</p>
        </section>

        <OverviewCards />

      </main>
    </div>
  );
}

export default App;
