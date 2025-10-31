import axios from "axios";

const API = axios.create({
  baseURL: "http://https://backend-x1z7.onrender.com/api"
});

// Auth
export const signup = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);

// History
export const addHistory = (data, token) =>
  API.post("/history", data, { headers: { Authorization: `Bearer ${token}` } });

export const getHistory = (token) =>
  API.get("/history", { headers: { Authorization: `Bearer ${token}` } });
