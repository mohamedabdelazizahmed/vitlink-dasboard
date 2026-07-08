import { defineStore } from 'pinia';
import apiClient from '@/api';

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    userDetails: null,
    total: 0,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchUsers(params = { page: 1, itemsPerPage: 10 }) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.get('/users', { params });
        this.users = data.data || data;
        this.total = data.meta?.total || data.total || this.users.length;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch users';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async fetchUserById(id) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.get(`/users/${id}`);
        this.userDetails = data.data || data;
        return this.userDetails;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch user details';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async updateUserStatus(id, action) {
      // action could be 'activate', 'suspend'
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.post(`/users/${id}/${action}`);
        if (this.userDetails && this.userDetails.id === id) {
          // Update local details status
          this.userDetails.status = data.status || this.userDetails.status;
        }
        return data;
      } catch (err) {
        this.error = err.response?.data?.message || `Failed to ${action} user`;
        throw err;
      } finally {
        this.loading = false;
      }
    }
  },
});
