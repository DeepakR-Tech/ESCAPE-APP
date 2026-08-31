import { create } from 'zustand';
import axios from 'axios';
import { Platform, NativeModules } from 'react-native';

// Dynamically set API URL based on platform
const getApiUrl = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:5000/api';
  }
  
  try {
    const scriptURL = NativeModules.SourceCode?.scriptURL;
    if (scriptURL) {
      const address = scriptURL.split('://')[1].split('/')[0];
      const host = address.split(':')[0];
      if (host) {
        return `http://${host}:5000/api`;
      }
    }
  } catch (e) {
    console.warn("Could not determine developer IP: ", e);
  }
  
  // Using the computer's local IP address so physical devices can connect
  return 'http://10.53.22.91:5000/api';
};

export const API_URL = getApiUrl();

interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'GUIDE' | 'ADMIN';
  isApproved: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  sendOtp: (phoneNumber: string) => Promise<void>;
  verifyOtp: (phoneNumber: string, otp: string) => Promise<void>;
  logout: () => void;
  updateUser: (name: string, email: string, phoneNumber?: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      set({ 
        user: response.data.user, 
        token: response.data.token, 
        isLoading: false 
      });
    } catch (err: any) {
      set({ 
        error: err.response?.data?.error || 'Login failed', 
        isLoading: false 
      });
      throw err;
    }
  },

  register: async (name, email, password, role) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/auth/register`, { name, email, password, role });
      set({ 
        user: response.data.user, 
        token: response.data.token, 
        isLoading: false 
      });
    } catch (err: any) {
      set({ 
        error: err.response?.data?.error || 'Registration failed', 
        isLoading: false 
      });
      throw err;
    }
  },

  sendOtp: async (phoneNumber) => {
    set({ isLoading: true, error: null });
    try {
      await axios.post(`${API_URL}/auth/send-otp`, { phoneNumber });
      set({ isLoading: false });
    } catch (err: any) {
      set({ 
        error: err.response?.data?.error || 'Failed to send OTP', 
        isLoading: false 
      });
      throw err;
    }
  },

  verifyOtp: async (phoneNumber, otp) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/auth/verify-otp`, { phoneNumber, otp });
      set({ 
        user: response.data.user, 
        token: response.data.token, 
        isLoading: false 
      });
    } catch (err: any) {
      set({ 
        error: err.response?.data?.error || 'Invalid OTP', 
        isLoading: false 
      });
      throw err;
    }
  },

  logout: () => {
    set({ user: null, token: null });
  },

  updateUser: (name, email, phoneNumber) => {
    set((state) => ({
      user: state.user ? { ...state.user, name, email, phoneNumber } as any : null
    }));
  },

  isDarkMode: false,
  toggleDarkMode: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }));
  },
}));
