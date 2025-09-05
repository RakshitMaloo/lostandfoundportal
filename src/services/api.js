import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api", // change to your backend base URL
});

// User APIs
export const fetchUsers = () => API.get("/user/");

// Item APIs
export const fetchItems = () => API.get("/items/");
export const fetchPublicItems = () => API.get("/items/public");
export const reportItem = (itemData) => API.post("/items/report", itemData);
export const approveItem = (id) => API.post(`/items/${id}/approve`);
export const denyItem = (id) => API.post(`/items/${id}/deny`);
