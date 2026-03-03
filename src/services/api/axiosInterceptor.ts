import axiosInstance from './axiosInstance';
import { authStorage } from '../../types/auth/storage';
import axios from 'axios';

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });

  failedQueue = [];
};

// ================= REQUEST =================
axiosInstance.interceptors.request.use(async config => {
  const token = await authStorage.getAccessToken();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ================= RESPONSE =================
axiosInstance.interceptors.response.use(
  res => res,
  async error => {
    const originalRequest = error.config;

    // nếu không phải 401 → reject luôn
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // tránh loop vô hạn
    if (originalRequest._retry) {
      await authStorage.clear();
      return Promise.reject(error);
    }

    // nếu đang refresh → queue request
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(axiosInstance(originalRequest));
          },
          reject,
        });
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshToken = await authStorage.getRefreshToken();

      const response = await axios.post(
        'http://your-api-url/auth/refresh',
        {
          refreshToken,
        },
      );

      const newAccessToken = response.data.accessToken;
      const newRefreshToken = response.data.refreshToken;

      await authStorage.setToken(newAccessToken, newRefreshToken);  

      processQueue(null, newAccessToken);

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      await authStorage.clear();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);