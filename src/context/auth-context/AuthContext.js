import { createContext } from "react";

const AuthContext = createContext({
  auth: null,
  user: null,
  isAuthenticated: false,
  loading: true,
  register: async () => {},
  login: async () => {},
  logout: () => {},
});

export default AuthContext;
