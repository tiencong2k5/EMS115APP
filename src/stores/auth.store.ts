import { create } from 'zustand';
import { authService } from '../services/auth.service';
import { authStorage } from '../types/auth/storage';

interface AuthState {
  user: any;
  token: string | null;
  loading: boolean;

  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  bootstrap: () => Promise<void>;
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  token: null,
  loading: true,

  bootstrap: async () => {
    const token = await authStorage.getAccessToken();
    const user = await authStorage.getUser();

    set({
      token,
      user,
      loading: false,
    });
  },

  login: async (username, password) => {
    set({ loading: true });

    const res = await authService.login({ username, password });

    await authStorage.setToken(res.accessToken, res.refreshToken);
    await authStorage.setUser(res.user);

    set({
      token: res.accessToken,
      user: res.user,
      loading: false,
    });
  },

  logout: async () => {
    await authStorage.clear();
    set({ token: null, user: null });
  },
}));