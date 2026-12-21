import { useEffect, useState } from "react";
import { PreferencesContext } from "./preferencesContext";

const STORAGE_KEY = "dailytrack.preferences.v1";
const DEFAULT_PREFERENCES = { focusDurationMinutes: 25, taskPageSize: 10 };
const FOCUS_DURATIONS = [15, 25, 45, 60];
const PAGE_SIZES = [10, 20, 50];

function readPreferences() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      focusDurationMinutes: FOCUS_DURATIONS.includes(saved.focusDurationMinutes)
        ? saved.focusDurationMinutes
        : DEFAULT_PREFERENCES.focusDurationMinutes,
      taskPageSize: PAGE_SIZES.includes(saved.taskPageSize)
        ? saved.taskPageSize
        : DEFAULT_PREFERENCES.taskPageSize,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences]);

  function setFocusDurationMinutes(minutes) {
    if (FOCUS_DURATIONS.includes(minutes)) {
      setPreferences((current) => ({ ...current, focusDurationMinutes: minutes }));
    }
  }

  function setTaskPageSize(size) {
    if (PAGE_SIZES.includes(size)) {
      setPreferences((current) => ({ ...current, taskPageSize: size }));
    }
  }

  return (
    <PreferencesContext.Provider value={{ ...preferences, setFocusDurationMinutes, setTaskPageSize }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export default PreferencesProvider;
