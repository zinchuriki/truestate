import axios from 'axios';

// Create an axios instance with base configuration
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Function to get sales data with search, filter, sort, and pagination
export const getSalesData = async (params = {}) => {
  try {
    const response = await apiClient.get('/sales', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching sales data:', error);
    throw error;
  }
};

// Function to get sales statistics
export const getSalesStats = async () => {
  try {
    const response = await apiClient.get('/sales/stats');
    return response.data;
  } catch (error) {
    console.error('Error fetching sales stats:', error);
    throw error;
  }
};

export default apiClient;