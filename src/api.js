import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api/auth", // ✅ match backend port
});

export const signup = (data) => API.post("/signup", data);
export const login = (data) => API.post("/login", data);
