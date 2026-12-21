import { useState } from "react";
import { Check, Clock3, ListTodo, MonitorCog } from "lucide-react";
import usePreferences from "../context/usePreferences";
import "./SettingsPage.css";

const focusDurations = [15, 25, 45, 60];
const taskPageSizes = [10, 20, 50];

function SettingsPage() {
  const { focusDurationMinutes, taskPageSize, setFocusDurationMinutes, setTaskPageSize } = usePreferences();
  const [recentlySaved, setRecentlySaved] = useState(false);

  function updatePreference(update) {
    update();
    setRecentlySaved(true);
    window.setTimeout(() => setRecentlySaved(false), 1800);
  }

  return (
    <section className="settings-page">
      <header className="settings-heading">
        <p className="eyebrow">MAKE IT YOURS</p>
        <h1>Settings</h1>
        <p>Choose a couple of defaults for how you work.</p>
      </header>

      <div className="settings-groups">
        <section className="settings-group">
          <header className="settings-group-heading">
            <span className="settings-group-icon"><Clock3 size={17} /></span>
            <div><h2>Focus timer</h2><p>Set the length of a focus session.</p></div>
          </header>
          <fieldset className="settings-choice-group">
            <legend>Focus duration</legend>
            <div className="settings-choice-grid focus-choice-grid">
              {focusDurations.map((minutes) => (
                <label className={`settings-choice ${focusDurationMinutes === minutes ? "selected" : ""}`} key={minutes}>
                  <input
                    checked={focusDurationMinutes === minutes}
                    name="focus-duration"
                    onChange={() => updatePreference(() => setFocusDurationMinutes(minutes))}
                    type="radio"
                    value={minutes}
                  />
                  <span className="choice-check">{focusDurationMinutes === minutes && <Check size={12} />}</span>
                  <strong>{minutes}</strong><small>min</small>
                </label>
              ))}
            </div>
            <p className="settings-helper">This duration is used when you start or reset the sidebar timer.</p>
          </fieldset>
        </section>

        <section className="settings-group">
          <header className="settings-group-heading">
            <span className="settings-group-icon task-settings-icon"><ListTodo size={17} /></span>
            <div><h2>Task list</h2><p>Choose how many tasks appear on each page.</p></div>
          </header>
          <fieldset className="settings-choice-group">
            <legend>Tasks per page</legend>
            <div className="settings-choice-grid page-size-choice-grid">
              {taskPageSizes.map((size) => (
                <label className={`settings-choice ${taskPageSize === size ? "selected" : ""}`} key={size}>
                  <input
                    checked={taskPageSize === size}
                    name="task-page-size"
                    onChange={() => updatePreference(() => setTaskPageSize(size))}
                    type="radio"
                    value={size}
                  />
                  <span className="choice-check">{taskPageSize === size && <Check size={12} />}</span>
                  <strong>{size}</strong><small>tasks</small>
                </label>
              ))}
            </div>
            <p className="settings-helper">This preference stays within the backend’s supported page-size limit.</p>
          </fieldset>
        </section>

        <section className="settings-group appearance-settings">
          <header className="settings-group-heading">
            <span className="settings-group-icon appearance-settings-icon"><MonitorCog size={17} /></span>
            <div><h2>Appearance</h2><p>Your workspace theme.</p></div>
          </header>
          <div className="appearance-current"><span className="theme-swatch" /><span><strong>Warm and focused</strong><small>Cream, sage, and soft neutral tones</small></span><span className="appearance-current-label">CURRENT</span></div>
        </section>
      </div>

      <p className={`settings-save-status ${recentlySaved ? "visible" : ""}`} aria-live="polite">
        {recentlySaved ? "Preference saved on this device" : "Preferences save automatically on this device"}
      </p>
    </section>
  );
}

export default SettingsPage;
