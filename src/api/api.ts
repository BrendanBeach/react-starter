import axios from "axios";

const DEFAULT_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

export const api = axios.create({
  baseURL: `https://pokeapi.co/api/v2/`,
  headers: {
    ...DEFAULT_HEADERS,
  },
  timeout: 5000,
});
