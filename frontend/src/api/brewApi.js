import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
  // Surface a clear error early instead of silently pointing at the wrong host.
  // eslint-disable-next-line no-console
  console.error('VITE_API_BASE_URL is not set. Copy .env.example to .env.');
}

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

const unwrapError = (error) => {
  const data = error?.response?.data;
  if (data?.fieldErrors) {
    return {
      message: data.message || 'Validation failed',
      fieldErrors: data.fieldErrors,
      status: error.response.status,
    };
  }
  return {
    message: data?.message || error.message || 'Something went wrong',
    fieldErrors: null,
    status: error?.response?.status ?? 0,
  };
};

export const brewApi = {
  list: async ({ brewMethod, sort } = {}) => {
    const params = {};
    if (brewMethod && brewMethod !== 'All') params.brewMethod = brewMethod;
    if (sort) params.sort = sort;
    try {
      const { data } = await api.get('/api/brews', { params });
      return data;
    } catch (err) {
      throw unwrapError(err);
    }
  },

  getById: async (id) => {
    try {
      const { data } = await api.get(`/api/brews/${id}`);
      return data;
    } catch (err) {
      throw unwrapError(err);
    }
  },

  create: async (payload) => {
    try {
      const { data } = await api.post('/api/brews', payload);
      return data;
    } catch (err) {
      throw unwrapError(err);
    }
  },

  update: async (id, payload) => {
    try {
      const { data } = await api.put(`/api/brews/${id}`, payload);
      return data;
    } catch (err) {
      throw unwrapError(err);
    }
  },

  remove: async (id) => {
    try {
      await api.delete(`/api/brews/${id}`);
    } catch (err) {
      throw unwrapError(err);
    }
  },
};

export default api;
