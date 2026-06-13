import axios from 'axios';

const saApi = axios.create({
  baseURL: 'https://attendence.hrpilotpro.org/api/superadmin',
});

saApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default saApi;
