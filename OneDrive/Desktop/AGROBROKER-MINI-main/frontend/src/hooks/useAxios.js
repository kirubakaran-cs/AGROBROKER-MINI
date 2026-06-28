import { useEffect } from 'react';
import API from '../api/axios.js';
import { useAuth } from './useAuth.js';
import { useNavigate } from 'react-router-dom';

/**
 * Custom hook to manage lifecycle interceptors for Axios requests and responses dynamically.
 * Synchronizes with authentication context to handle session expirations transparently.
 */
export const useAxios = () => {
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Intercept outbound requests to structurally inject the active Bearer token
    const requestInterceptor = API.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('agrobroker_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Intercept inbound responses to safely isolate authorization faults
    const responseInterceptor = API.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response && error.response.status === 401) {
          await logoutUser();
          navigate('/login?session=expired');
        }
        return Promise.reject(error);
      }
    );

    // Destructure interceptors cleanly during component teardown transitions
    return () => {
      API.interceptors.request.eject(requestInterceptor);
      API.interceptors.response.eject(responseInterceptor);
    };
  }, [logoutUser, navigate]);

  return API;
};