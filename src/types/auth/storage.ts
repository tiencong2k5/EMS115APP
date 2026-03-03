import AsyncStorage from '@react-native-async-storage/async-storage'; // AsyncStorage để lưu token

const TOKEN_KEY = 'ACCESS_TOKEN';
const REFRESH_TOKEN = 'REFRESH_TOKEN';
const USER_KEY = 'AUTH_USER';

export const authStorage = {
  async setToken(token: string, refresh : string) {
    await AsyncStorage.setItem(TOKEN_KEY, token);
    await AsyncStorage.setItem(REFRESH_TOKEN, refresh);
  },

  async getAccessToken() {
    return AsyncStorage.getItem(TOKEN_KEY);
  },

  async getRefreshToken() {
    return AsyncStorage.getItem(REFRESH_TOKEN);
  },

  async setUser(user: any) {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  async getUser() {
    const data = await AsyncStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  async clear() {
    await Promise.all([
      AsyncStorage.removeItem(TOKEN_KEY),
      AsyncStorage.removeItem(REFRESH_TOKEN),
      AsyncStorage.removeItem(USER_KEY),
    ]);
  },
};