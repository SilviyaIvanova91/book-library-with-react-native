import { authClient } from "./api";

export const authApi = {
  register: async (email, password, fullName) => {
    const response = await authClient.post("/signup", {
      email,
      password,
      data: {
        full_name: fullName,
      },
    });

    return response.data;
  },

  login: async (email, password) => {
    const response = await authClient.post("/token?grant_type=password", {
      email,
      password,
    });

    return response.data;
  },
};

export async function refreshSession(refreshToken) {
  const response = await authClient.post("/token?grant_type=refresh_token", {
    refresh_token: refreshToken,
  });

  return response.data;
}
