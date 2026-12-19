import {
  CalendarDays,
  CircleHelp,
  Settings,
  Sparkles,
} from "lucide-react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import AnalyticsPage from "./pages/AnalyticsPage.jsx";
import SectionPage from "./pages/SectionPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import TaskProvider from "./context/TaskProvider.jsx";

const sectionPages = [
  {
    path: "calendar",
    icon: CalendarDays,
    eyebrow: "YOUR SCHEDULE",
    title: "Calendar",
    description: "See your tasks and plans laid out over time.",
    nextStep: "We’ll shape a useful calendar view around your daily tasks.",
  },
  {
    path: "ai-coach",
    icon: Sparkles,
    eyebrow: "PERSONAL GUIDANCE",
    title: "AI Coach",
    description: "Get thoughtful prompts to help you stay on track.",
    nextStep: "We’ll design the coaching experience after the core task flow.",
  },
  {
    path: "settings",
    icon: Settings,
    eyebrow: "YOUR PREFERENCES",
    title: "Settings",
    description: "Make DailyTrack feel comfortable for your routine.",
    nextStep: "We’ll add useful personal preferences as the app takes shape.",
  },
];

function AppRoutes() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<App />}>
            <Route index element={<DashboardPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            {sectionPages.map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<SectionPage {...page} />}
              />
            ))}
            <Route
              path="*"
              element={(
                <SectionPage
                  icon={CircleHelp}
                  eyebrow="NOT FOUND"
                  title="Page not found"
                  description="That address doesn’t match one of the app pages."
                  nextStep="Use the sidebar to return to a page in DailyTrack."
                />
              )}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default AppRoutes;
