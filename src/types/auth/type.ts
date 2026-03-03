export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  role: 'DISPATCHER' | 'AMBULANCE' | 'HOSPITAL';
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}