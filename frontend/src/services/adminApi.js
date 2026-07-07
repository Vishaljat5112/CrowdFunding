import axios from "axios";

const adminApi = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true, // 🔥 MOST IMPORTANT
});

export default adminApi;

