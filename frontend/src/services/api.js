import axios from 'axios';

// For Netlify deployment, API_BASE is empty (uses same origin)
// For local development, use localhost:5000
const API_BASE = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => api.post(API_BASE ? '/auth/register' : '/.netlify/functions/auth-register', data),
  login: (data) => api.post(API_BASE ? '/auth/login' : '/.netlify/functions/auth-login', data),
  getCurrentUser: () => api.get(API_BASE ? '/auth/me' : '/.netlify/functions/auth-me'),
  updateProfile: (data) => api.put(API_BASE ? '/auth/profile' : '/.netlify/functions/auth-profile', data)
};

export const projectService = {
  getAll: () => api.get(API_BASE ? '/projects' : '/.netlify/functions/projects'),
  getFeatured: () => api.get(API_BASE ? '/projects/featured' : '/.netlify/functions/projects-featured'),
  getOne: (id) => api.get(API_BASE ? `/projects/${id}` : `/.netlify/functions/projects?id=${id}`),
  create: (data) => api.post(API_BASE ? '/projects' : '/.netlify/functions/projects', data),
  update: (id, data) => api.put(API_BASE ? `/projects/${id}` : `/.netlify/functions/projects?id=${id}`, data),
  delete: (id) => api.delete(API_BASE ? `/projects/${id}` : `/.netlify/functions/projects?id=${id}`)
};

export const blogService = {
  getAll: () => api.get(API_BASE ? '/blog' : '/.netlify/functions/blog'),
  getOne: (id) => api.get(API_BASE ? `/blog/${id}` : `/.netlify/functions/blog?id=${id}`),
  create: (data) => api.post(API_BASE ? '/blog' : '/.netlify/functions/blog', data),
  update: (id, data) => api.put(API_BASE ? `/blog/${id}` : `/.netlify/functions/blog?id=${id}`, data),
  delete: (id) => api.delete(API_BASE ? `/blog/${id}` : `/.netlify/functions/blog?id=${id}`)
};

export const contactService = {
  send: (data) => api.post(API_BASE ? '/contact' : '/.netlify/functions/contact', data),
  getAll: () => api.get(API_BASE ? '/contact' : '/.netlify/functions/contact'),
  markAsRead: (id) => api.patch(API_BASE ? `/contact/${id}/read` : `/.netlify/functions/contact?id=${id}&action=read`),
  delete: (id) => api.delete(API_BASE ? `/contact/${id}` : `/.netlify/functions/contact?id=${id}`)
};

export default api;
