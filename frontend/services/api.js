import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// In emulator 10.0.2.2 points to localhost. For physical device or expo web use your ip.
const api = axios.create({
  baseURL: 'http://10.0.2.2:5000/api',
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
