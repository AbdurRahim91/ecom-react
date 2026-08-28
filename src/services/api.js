import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    // In a real app, get token from store or local storage
    const token = localStorage.getItem('ecom-auth-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Global error handling can be enhanced here
    if (error.response) {
      if (error.response.status === 401) {
        // Handle unauthorized (e.g. logout user)
        console.warn('Unauthorized access - potentially clear token and redirect');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
