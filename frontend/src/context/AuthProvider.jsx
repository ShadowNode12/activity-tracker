import { useCallback, useMemo, useState } from "react";
import { apiRequest } from "../api/apiRequest";
import { AuthContext } from "./authContext";

const STORAGE_KEY = "dailytrack.auth";

function readSavedAuth() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    return saved?.token && saved?.userDTO ? saved : null;
  } catch {
    return null;
  }
}

function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readSavedAuth);

  const login = useCallback(async (email, password) => {
    const response = await apiRequest("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });

    if (!response?.token || !response?.userDTO) {
      throw new Error("The backend returned an unexpected login response.");
    }

    const nextAuth = { token: response.token, userDTO: response.userDTO };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextAuth));
    setAuth(nextAuth);
    return nextAuth;
  }, []);

  const signup = useCallback((name, email, password) => (
    apiRequest("/api/auth/signup", {
      method: "POST",
      body: { name, email, password },
    })
  ), []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setAuth(null);
  }, []);

  const value = useMemo(
    () => ({ auth, login, signup, logout }),
    [auth, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
