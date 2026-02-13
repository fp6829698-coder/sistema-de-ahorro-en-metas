import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const savingsService = {
  getAllGoals: async () => {
    return await api.get('/savings');
  },

  getGoalById: async (id) => {
    return await api.get(`/savings/${id}`);
  },

  getGoalTransactions: async (id) => {
    return await api.get(`/savings/${id}/transactions`);
  },

  createGoal: async (goalData) => {
    return await api.post('/savings', goalData);
  },

  updateGoal: async (id, goalData) => {
    return await api.put(`/savings/${id}`, goalData);
  },

  deleteGoal: async (id) => {
    return await api.delete(`/savings/${id}`);
  },

  depositToGoal: async (id, depositData) => {
    return await api.post(`/savings/${id}/deposit`, depositData);
  },

  withdrawFromGoal: async (id, withdrawData) => {
    return await api.post(`/savings/${id}/withdraw`, withdrawData);
  }
};

export default savingsService;
