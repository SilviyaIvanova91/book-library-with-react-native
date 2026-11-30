import { Alert } from "react-native";

import { authApi } from "../../api";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useSecureState("auth", null);

  const login = async (email, password) => {
    try {
      const result = await authApi.login(email, password);
      console.log("Login successful:", result);
      setAuth(result);
    } catch (error) {
      console.error("Login failed:", getErrorMessage(error));
      Alert.alert("Login failed:", getErrorMessage(error));
    }
  };

  const value = {
    auth,
    login,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
