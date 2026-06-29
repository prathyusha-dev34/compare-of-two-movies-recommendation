import axios from "axios";

const API = axios.create({
  baseURL: "https://collect-dd4h.onrender.com",
});

// Auto token attach
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;