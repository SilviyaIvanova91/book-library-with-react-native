import axios from "axios";
import { fetch as expoFetch } from "expo/fetch";
import { File } from "expo-file-system";

export const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

const defaultHeaders = {
  apikey: supabaseKey,
  Authorization: `Bearer ${supabaseKey}`,
  "Content-Type": "application/json",
};

export const api = axios.create({
  baseURL: `${supabaseUrl}/rest/v1`,
  headers: { ...defaultHeaders },
});

export const authClient = axios.create({
  baseURL: `${supabaseUrl}/auth/v1`,
  headers: { ...defaultHeaders },
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

const addAuthToken = (config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
};

api.interceptors.request.use(addAuthToken);

export async function uploadStorageObject(bucket, path, uri, contentType) {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase URL or API key is not configured.");
  }

  const objectPath = path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  const response = await expoFetch(
    `${supabaseUrl}/storage/v1/object/${encodeURIComponent(bucket)}/${objectPath}`,
    {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${accessToken || supabaseKey}`,
        "Content-Type": contentType,
        "x-upsert": "false",
      },
      body: new File(uri),
    },
  );

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      `Image upload failed (${response.status}): ${details || response.statusText}`,
    );
  }

  return response.json();
}
