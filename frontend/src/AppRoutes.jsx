import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  CircleHelp,
  Settings,
  Sparkles,
} from "lucide-react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import SectionPage from "./pages/SectionPage.jsx";

const sectionPages = [
  {
    path: "tasks",
    icon: CheckSquare,
    eyebrow: "YOUR WORK",
    title: "My Tasks",
    description: "Plan what matters and keep your day moving.",
    nextStep: "We’ll add task creation, completion, and editing here next.",
  },
  {
    path: "calendar",
    icon: CalendarDays,
    eyebrow: "YOUR SCHEDULE",
    title: "Calendar",
    description: "See your tasks and plans laid out over time.",
    nextStep: "We’ll shape a useful calendar view around your daily tasks.",
  },
  {
    path: "analytics",
    icon: BarChart3,
    eyebrow: "YOUR PROGRESS",
    title: "Analytics",
    description: "Understand your consistency and celebrate progress.",
    nextStep: "We’ll turn your completed tasks into clear progress insights.",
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
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<DashboardPage />} />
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
  );
}

export default AppRoutes;
