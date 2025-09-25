import axios from "axios";

const API_BASE_URL = "http://localhost:3001/api/v1"; // Update if deployed

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
