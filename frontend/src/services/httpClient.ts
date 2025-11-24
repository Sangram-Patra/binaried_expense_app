import axios from "axios";
import { useAuthStore } from "../store/authStore";

const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const httpClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

httpClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


