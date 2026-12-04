import { useEffect } from "react";
import AuthContext from "./AuthContext";
import { authApi, refreshSession } from "../../api/auth.api";
import { setAccessToken } from "../../api/api";
import useSecureState from "../../hooks/useSecureState";

export default function AuthProvider({ children }) {
  const [auth, setAuth, loading] = useSecureState("auth", null);

  useEffect(() => {
    const restoreSession = async () => {
      if (!auth?.refresh_token) {
        setAccessToken(null);
        return;
      }

      try {
        const newSession = await refreshSession(auth.refresh_token);

        setAuth(newSession);
        setAccessToken(newSession.access_token);
      } catch (error) {
        console.log(
          "Session refresh failed:",
          error.response?.data || error.message,
        );

        setAccessToken(null);
      }
    };

    if (!loading) {
      restoreSession();
    }
  }, [loading]);

  const register = async (email, password, fullName) => {
    try {
      const result = await authApi.register(email, password, fullName);

      if (result.access_token) {
        setAuth(result);
        setAccessToken(result.access_token);
      }

      return result;
    } catch (error) {
      console.log(
        "Registration failed:",
        error.response?.data || error.message,
      );
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const result = await authApi.login(email, password);
      console.log("AUTH PROVIDER STARTED");
      console.log("AUTH SESSION:", auth);
      console.log("AUTH USER:", auth?.user);
      if (!result.access_token) {
        throw new Error("Supabase did not return an access token.");
      }

      setAuth(result);
      setAccessToken(result.access_token);

      return result;
    } catch (error) {
      console.log("Login failed:", error.response?.data || error.message);
      throw error;
    }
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
    loading,
    isAuthenticated: !!auth?.access_token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
