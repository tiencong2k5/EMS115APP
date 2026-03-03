import axios from 'axios';

const axiosInstance  = axios.create({
  baseURL: 'http://YOUR_BACKEND_URL',
  timeout: 10000,
});

axiosInstance .interceptors.request.use(config => {
  // gắn token sau này
  return config;
});

export default axiosInstance ;