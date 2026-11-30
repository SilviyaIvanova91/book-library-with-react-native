import axios from "axios";

const base = axios.create({
  baseURL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  headers: {
    apikey: process.env.EXPO_PUBLIC_SUPABASE_KEY,
    "Content-Type": "application/json",
  },
});

const api = axios.create({
  ...base.defaults,
  baseURL: `${base.defaults.baseURL}/rest/v1`,
});

export default api;
