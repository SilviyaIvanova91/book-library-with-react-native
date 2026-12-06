import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { authApi, refreshSession } from "../../api/auth.api";
import { setAccessToken } from "../../api/api";
import useSecureState from "../../hooks/useSecureState";

export default function AuthProvider({ children }) {
  const [auth, setAuth, loading] = useSecureState("auth", null);
  const [isRestoringSession, setIsRestoringSession] = useState(true);

  useEffect(() => {
    if (loading) return;

    const restoreSession = async () => {
      try {
        if (!auth?.refresh_token) {
          setAuth(null);
          setAccessToken(null);
          return;
        }

        const newSession = await refreshSession(auth.refresh_token);

        if (!newSession?.access_token) {
          throw new Error("Invalid refreshed session.");
        }

        setAuth(newSession);
        setAccessToken(newSession.access_token);
      } catch (error) {
        console.log(
          "Session refresh failed:",
          error.response?.data || error.message,
        );

        setAuth(null);
        setAccessToken(null);
      } finally {
        setIsRestoringSession(false);
      }
    };

    restoreSession();
  }, [loading]);

  const register = async (email, password, fullName) => {
    const result = await authApi.register(email, password, fullName);

    if (result.access_token) {
      setAuth(result);
      setAccessToken(result.access_token);
    }

    return result;
  };

  const login = async (email, password) => {
    const result = await authApi.login(email, password);

    if (!result.access_token) {
      throw new Error("Supabase did not return an access token.");
    }

    setAuth(result);
    setAccessToken(result.access_token);

    return result;
  };

  const logout = () => {
    setAuth(null);
    setAccessToken(null);
  };

  const value = {
    auth,
    user: auth?.user || null,
    register,
    login,
    logout,
    loading: loading || isRestoringSession,
    isAuthenticated: !!auth?.access_token && !isRestoringSession && !loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
