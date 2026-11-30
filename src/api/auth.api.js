import { auth } from "./api";

export const authApi = {
  register: async (email, password, fullName) => {
    const response = await auth.post("/signup", {
      email,
      password,
      data: {
        full_name: fullName,
      },
    });

    return response.data;
  },

  login: async (email, password) => {
    const response = await auth.post("/token?grant_type=password", {
      email,
      password,
    });

    return response.data;
  },
};
