import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.PROD
    ? "https://truestate-26sc.onrender.com/api" 
    : "http://localhost:3000/api", 
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getSalesData = async (params = {}) => {
  try {
    const response = await apiClient.get("/sales", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching sales data:", error);
    throw error;
  }
};

export const getSalesStats = async () => {
  try {
    const response = await apiClient.get("/sales/stats");
    return response.data;
  } catch (error) {
    console.error("Error fetching sales stats:", error);
    throw error;
  }
};

export default apiClient;
