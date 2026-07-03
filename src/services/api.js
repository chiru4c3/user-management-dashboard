import axios from 'axios';
import { MESSAGES } from '../constants';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const handleApiError = (error) => {
  if (error.code === 'ECONNABORTED') {
    throw new Error(MESSAGES.ERROR_TIMEOUT);
  }
  if (!error.response) {
    throw new Error(MESSAGES.ERROR_NETWORK);
  }
  if (error.response.status >= 500) {
    throw new Error(`Server error (${error.response.status}). Please try again later.`);
  }
  throw new Error(error.response.data?.message || 'An unexpected error occurred.');
};

export const fetchUsers = async () => {
  try {
    const response = await apiClient.get('/users');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const createUser = async (userData) => {
  try {
    const response = await apiClient.post('/users', userData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const updateUser = async (id, userData) => {
  try {
    const response = await apiClient.put(`/users/${id}`, userData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await apiClient.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export default apiClient;
