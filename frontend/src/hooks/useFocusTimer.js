import { useEffect, useState } from "react";

const FOCUS_DURATION_SECONDS = 25 * 60;

function useFocusTimer() {
  const [remainingSeconds, setRemainingSeconds] = useState(FOCUS_DURATION_SECONDS);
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
    if (isComplete || remainingSeconds === 0) {
      setRemainingSeconds(FOCUS_DURATION_SECONDS);
      setEndTime(Date.now() + FOCUS_DURATION_SECONDS * 1000);
      setIsComplete(false);
    } else {
      setEndTime(Date.now() + remainingSeconds * 1000);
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
    setRemainingSeconds(FOCUS_DURATION_SECONDS);
  }

  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");

  return {
    displayTime: `${minutes}:${seconds}`,
    isRunning,
    isComplete,
    startOrResume,
    pause,
    reset,
  };
}

export default useFocusTimer;
