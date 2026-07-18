import axios from "axios";

const API = axios.create({
  baseURL: "https://ecowatt-ai-backend.onrender.com",
});

export default API;