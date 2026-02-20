import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  // ሎጊን ወይም ሬጅስተር ሲሆን Token እንዳይላክ መከልከል
  const isAuthRequest = config.url?.includes('/api/auth/login') || config.url?.includes('/api/users/register');
  
  if (!isAuthRequest) {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;