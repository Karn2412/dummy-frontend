import axios from "axios";

const api = axios.create({
  baseURL: "https://dummy-backend-2.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

