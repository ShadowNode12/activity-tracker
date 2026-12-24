import { CircleHelp } from "lucide-react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import PreferencesProvider from "./context/PreferencesProvider.jsx";
import TaskProvider from "./context/TaskProvider.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import ProgressProvider from "./context/ProgressProvider.jsx";
import AICoachPage from "./pages/AICoachPage.jsx";
import AnalyticsPage from "./pages/AnalyticsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import SectionPage from "./pages/SectionPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProgressProvider>
          <PreferencesProvider>
            <TaskProvider>
              <Routes>
              <Route path="login" element={<LoginPage />} />
              <Route path="signup" element={<SignupPage />} />
              <Route element={<ProtectedRoute />}>
                <Route element={<App />}>
                  <Route index element={<DashboardPage />} />
                  <Route path="tasks" element={<TasksPage />} />
                  <Route path="calendar" element={<CalendarPage />} />
                  <Route path="analytics" element={<AnalyticsPage />} />
                  <Route path="ai-coach" element={<AICoachPage />} />
                  <Route path="settings" element={<SettingsPage />} />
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
              </Route>
              </Routes>
            </TaskProvider>
          </PreferencesProvider>
        </ProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default AppRoutes;
