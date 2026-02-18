import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me')
};

// Companies API
export const companiesAPI = {
  getAll: (params) => api.get('/companies', { params }),
  getById: (id) => api.get(`/companies/${id}`),
  save: (id) => api.post(`/companies/${id}/save`)
};

// Blogs API
export const blogsAPI = {
  getAll: (params) => api.get('/blogs', { params }),
  getById: (id) => api.get(`/blogs/${id}`),
  create: (data) => api.post('/blogs', data),
  like: (id) => api.post(`/blogs/${id}/like`),
  comment: (id, text) => api.post(`/blogs/${id}/comment`, { text })
};

// Questions API
export const questionsAPI = {
  getAll: (params) => api.get('/questions', { params }),
  getById: (id) => api.get(`/questions/${id}`),
  create: (data) => api.post('/questions', data),
  update: (id, data) => api.put(`/questions/${id}`, data),
  delete: (id) => api.delete(`/questions/${id}`)
};

// Practice API
export const practiceAPI = {
  start: (data) => api.post('/practice/start', data),
  submitAnswer: (data) => api.post('/practice/submit-answer', data),
  complete: (sessionId) => api.post('/practice/complete', { sessionId }),
  getHistory: () => api.get('/practice/history'),
  getSession: (id) => api.get(`/practice/${id}`)
};

// Social Feed API
export const socialFeedAPI = {
  getAll: (params) => api.get('/social-feed', { params }),
  getById: (id) => api.get(`/social-feed/${id}`)
};

// Admin API
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  createCompany: (data) => api.post('/admin/companies', data),
  updateCompany: (id, data) => api.put(`/admin/companies/${id}`, data),
  deleteCompany: (id) => api.delete(`/admin/companies/${id}`),
  getUsers: () => api.get('/admin/users'),
  createSocialPost: (data) => api.post('/admin/social-feed', data)
};

// Users API
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data)
};

export default api;
