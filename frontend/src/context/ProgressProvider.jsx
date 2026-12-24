import { useCallback, useEffect, useRef, useState } from "react";
import { apiRequest } from "../api/apiRequest";
import useAuth from "./useAuth";
import { ProgressContext } from "./progressContext";

function ProgressProvider({ children }) {
  const { auth, logout } = useAuth();
  const token = auth?.token;
  const [progress, setProgress] = useState(null);
  const [progressToken, setProgressToken] = useState(null);
  const [progressError, setProgressError] = useState({ token: null, message: "" });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const requestVersion = useRef(0);

  const refreshProgress = useCallback(async () => {
    if (!token) return false;

    const currentRequest = ++requestVersion.current;
    setIsRefreshing(true);
    setProgressError({ token: null, message: "" });

    try {
      const result = await apiRequest("/api/progress", { token });
      if (currentRequest === requestVersion.current) {
        setProgress(result);
        setProgressToken(token);
      }
      return true;
    } catch (requestError) {
      if (currentRequest === requestVersion.current) {
        if (requestError.status === 401) logout();
        setProgressError({ token, message: requestError.message });
      }
      return false;
    } finally {
      if (currentRequest === requestVersion.current) {
        setIsRefreshing(false);
      }
    }
  }, [token, logout]);

  useEffect(() => {
    if (!token) return undefined;

    const currentRequest = ++requestVersion.current;
    apiRequest("/api/progress", { token })
      .then((result) => {
        if (currentRequest === requestVersion.current) {
          setProgress(result);
          setProgressToken(token);
          setProgressError({ token: null, message: "" });
        }
      })
      .catch((requestError) => {
        if (currentRequest === requestVersion.current) {
          if (requestError.status === 401) logout();
          setProgressError({ token, message: requestError.message });
        }
      });

    return () => {
      if (currentRequest === requestVersion.current) {
        requestVersion.current += 1;
      }
    };
  }, [token, logout]);

  const currentProgress = progressToken === token ? progress : null;
  const error = progressError.token === token ? progressError.message : "";
  const isLoading = isRefreshing || Boolean(token && !currentProgress && !error);

  return (
    <ProgressContext.Provider value={{
      progress: currentProgress,
      isLoading,
      error,
      refreshProgress,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export default ProgressProvider;
