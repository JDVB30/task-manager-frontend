import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

// Instancia de axios para peticiones sin token (login, registro)
const publicAxios = axios.create({
  baseURL: API_URL
});

// Instancia de axios para peticiones protegidas con token
const authAxios = axios.create({
  baseURL: API_URL
});

authAxios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

export const authService = {
  login: (credentials) => publicAxios.post('/auth/login', credentials),
  register: (userData) => publicAxios.post('/auth/register', userData)
};

export const taskService = {
  getTasks: () => authAxios.get('/tasks'),
  createTask: (taskData) => authAxios.post('/tasks', taskData),
  // ... otros endpoints de tareas
};