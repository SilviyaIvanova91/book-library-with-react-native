import AuthContext from "./AuthContext";
import { authApi } from "../../api/auth.api";
import useSecureState from "../../hooks/useSecureState";

export default function AuthProvider({ children }) {
  const [auth, setAuth, loading] = useSecureState("auth", null);

  const register = async (email, password, fullName) => {
    try {
      const result = await authApi.register(email, password, fullName);

      if (result.session) {
        setAuth(result.session);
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

      if (!result.access_token) {
        throw new Error("Supabase did not return an access token.");
      }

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
    loading,
    isAuthenticated: !!auth?.access_token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
