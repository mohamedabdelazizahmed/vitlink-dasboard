import { defineStore } from 'pinia';
import apiClient from '@/api';

export const useAuthStore = defineStore('auth', {
  state: () => {
    const savedUser = localStorage.getItem('auth_user');
    let user = null;
    
    try {
      // Ensure the value exists and is not the literal string "undefined"
      user = (savedUser && savedUser !== 'undefined') ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error("Auth store hydration failed:", e);
      localStorage.removeItem('auth_user');
    }
    
    return {
      user,
      token: localStorage.getItem('auth_token') || null,
      loading: false,
      error: null,
    };
  },

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'Admin' || state.user?.role === null, // Permissive for dev: allow null roles
  },

  actions: {
    async login(credentials) {
      this.loading = true;
      this.error = null;
      try {
        const response = await apiClient.post('/auth/login', credentials);
        const payload = response.data.data || response.data;
        
        if (!payload || !payload.token) {
          throw new Error('The server did not return an authentication token.');
        }

        this.token = payload.token;
        this.user = payload.user;

        localStorage.setItem('auth_token', this.token);
        if (this.user) {
          localStorage.setItem('auth_user', JSON.stringify(this.user));
        }
        
        return payload;
      } catch (err) {
        const errMsg = err.response?.data?.message || err.message || 'Login failed';
        this.error = errMsg;
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async logout() {
      try {
        await apiClient.post('/auth/logout');
      } catch (err) {
        console.error('Logout request failed', err);
      } finally {
        this.token = null;
        this.user = null;
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }
    },

    async fetchCurrentUser() {
      if (!this.token) return null;
      
      this.loading = true;
      try {
        const response = await apiClient.get('/auth/me');
        const payload = response.data.data || response.data;
        
        this.user = payload.user || payload;
        if (this.user) {
          localStorage.setItem('auth_user', JSON.stringify(this.user));
        }
        return this.user;
      } catch (err) {
        this.logout();
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async updateProfile(profileData) {
      this.loading = true;
      this.error = null;
      try {
        const formData = new FormData();
        
        // Append all text fields to FormData
        Object.keys(profileData).forEach(key => {
          if (profileData[key] !== null && profileData[key] !== undefined) {
            formData.append(key, profileData[key]);
          }
        });

        // Note: Using POST for profile updates as Laravel often requires POST for multipart/form-data
        const response = await apiClient.post('/auth/profile', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        const updatedUser = response.data.data?.user || response.data.data || response.data;
        this.user = updatedUser;
        localStorage.setItem('auth_user', JSON.stringify(this.user));
        
        return updatedUser;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update profile';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    setAuthError(msg) {

      this.error = msg;
    },
  },
});
