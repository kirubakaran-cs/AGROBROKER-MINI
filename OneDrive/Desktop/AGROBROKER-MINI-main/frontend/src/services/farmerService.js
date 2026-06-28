import API from '../api/axios.js';

/**
 * Service block encapsulating decoupled data fetching pipelines for Farmer entities
 */
export const farmerService = {
  async getAll(page = 1, limit = 10, search = '') {
    const response = await API.get(`/farmers?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`);
    return response.data;
  },

  async getById(id) {
    const response = await API.get(`/farmers/${id}`);
    return response.data;
  },

  async create(farmerData) {
    const response = await API.post('/farmers', farmerData);
    return response.data;
  },

  async update(id, farmerData) {
    const response = await API.put(`/farmers/${id}`, farmerData);
    return response.data;
  },

  async delete(id) {
    const response = await API.delete(`/farmers/${id}`);
    return response.data;
  }
};