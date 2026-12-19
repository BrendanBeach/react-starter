import axios from "axios";

const DEFAULT_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    ...DEFAULT_HEADERS,
  },
  timeout: 5000,
});
