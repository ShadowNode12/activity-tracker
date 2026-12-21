import { useEffect, useState } from "react";
import usePreferences from "../context/usePreferences";

function useFocusTimer() {
  const { focusDurationMinutes } = usePreferences();
  const focusDurationSeconds = focusDurationMinutes * 60;
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isRunning || endTime === null) return undefined;

    function updateCountdown() {
      const secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setRemainingSeconds(secondsLeft);

      if (secondsLeft === 0) {
        setIsRunning(false);
        setEndTime(null);
        setIsComplete(true);
      }
    }

    const intervalId = window.setInterval(updateCountdown, 250);
    return () => window.clearInterval(intervalId);
  }, [endTime, isRunning]);

  function startOrResume() {
    const secondsToRun = remainingSeconds ?? focusDurationSeconds;
    if (isComplete || secondsToRun === 0) {
      setRemainingSeconds(focusDurationSeconds);
      setEndTime(Date.now() + focusDurationSeconds * 1000);
      setIsComplete(false);
    } else {
      setEndTime(Date.now() + secondsToRun * 1000);
    }
    setIsRunning(true);
  }

  function pause() {
    if (endTime !== null) {
      setRemainingSeconds(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)));
    }
    setIsRunning(false);
    setEndTime(null);
  }

  function reset() {
    setIsRunning(false);
    setIsComplete(false);
    setEndTime(null);
    setRemainingSeconds(null);
  }

  const displayedSeconds = remainingSeconds ?? focusDurationSeconds;
  const minutes = Math.floor(displayedSeconds / 60).toString().padStart(2, "0");
  const seconds = (displayedSeconds % 60).toString().padStart(2, "0");

  return {
    displayTime: `${minutes}:${seconds}`,
    focusDurationMinutes,
    isRunning,
    isComplete,
    startOrResume,
    pause,
    reset,
  };
}

export default useFocusTimer;
