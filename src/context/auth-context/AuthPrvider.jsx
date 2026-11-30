import { useState } from "react";

import { authApi } from "../../api/auth.api";
import AuthContext from "./AuthContext";
import useSecureState from "../../hooks/useSecureState";

export default function AuthProvider({ children }) {
  const [auth, setAuth, loading] = useSecureState("auth", null);

  const register = async (email, password, fullName) => {
    try {
      const result = await authApi.register(email, password, fullName);

      if (result.session) {
        setAuth(result);
      }

      return result;
    } catch (error) {
      console.error(
        "Registration failed:",
        error.response?.data || error.message,
      );
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const result = await authApi.login(email, password);

      setAuth(result);

      return result;
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      throw error;
    }
  };

  const logout = () => {
    setAuth(null);
  };

  const value = {
    auth,
    user: auth?.user || null,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
