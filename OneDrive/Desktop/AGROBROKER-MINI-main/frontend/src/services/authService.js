import API from '../api/axios.js';

/**
 * Functional decoupling wrapper managing centralized security interactions with the API
 */
export const authService = {
  async login(email, password) {
    const response = await API.post('/auth/login', { email, password });

    if (response.data?.success && response.data?.data?.token) {
      localStorage.setItem(
        'agrobroker_token',
        response.data.data.token
      );

      localStorage.setItem(
        'agrobroker_user',
        JSON.stringify(response.data.data.user)
      );
    }

    return response.data;
  },

  async register(name, email, password, role = 'BROKER') {
    const response = await API.post('/auth/register', {
      name,
      email,
      password,
      role,
    });

    return response.data;
  },

  // ✅ ADD THIS FUNCTION
  async forgotPassword(email) {
    const response = await API.post('/auth/forgot-password', {
      email,
    });

    return response.data;
  },

  async logout() {
    localStorage.removeItem('agrobroker_token');
    localStorage.removeItem('agrobroker_user');

    return {
      success: true,
      message: 'Session dropped gracefully.',
    };
  },

  async getProfile() {
    const response = await API.get('/auth/profile');
    return response.data;
  },

  async changePassword(currentPassword, newPassword) {
    const response = await API.put('/auth/change-password', {
      currentPassword,
      newPassword,
    });

    return response.data;
  },

  getCurrentUser() {
    const user = localStorage.getItem('agrobroker_user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem('agrobroker_token');
  },
};