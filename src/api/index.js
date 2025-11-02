import axios from 'axios';
import config from '../config';

const api = axios.create({
  baseURL: config.apiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('user');
  if (token) config.headers.authorization = token;
  return config;
});

export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);
export const getContacts = () => api.get('/user/');
export const addContacts = (data) => api.post('/user/add', data);
export const deleteContacts = (data) => api.post('/user/delete', data);
export const updateContact = (userId, contactId, data) => api.patch(`/user/${userId}/contact/${contactId}`, data);

export default api;
