import axios from 'axios';

// Instantiate isolation client for standardized backend communication
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Outbound request lifecycle interceptor to attach active session tokens
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('agrobroker_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Inbound response handler to centralize application token expiration enforcement
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Automatically evict unauthorized routing states if token becomes stale or invalid
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('agrobroker_token');
      localStorage.removeItem('agrobroker_user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login?session=expired';
      }
    }
    return Promise.reject(error);
  }
);

export default API;