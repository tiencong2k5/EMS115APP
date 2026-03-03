import  axiosInstance  from './api/axiosInstance';
import { LoginRequest, LoginResponse } from '../types/auth/type';

export const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const res = await axiosInstance.post('/auth/login', data);
    return res.data;
  },
};