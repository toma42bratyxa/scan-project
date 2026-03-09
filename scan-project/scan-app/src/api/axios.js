import axios from 'axios';

const api = axios.create({
  baseURL: 'https://gateway.scan-interfax.ru', // Базовый URL API СКАН
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Автоматически добавляем токен в каждый запрос, если он есть
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;