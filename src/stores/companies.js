import { defineStore } from 'pinia';
import apiClient from '@/api';

export const useCompaniesStore = defineStore('companies', {
  state: () => ({
    companies: [],
    companyDetails: null,
    total: 0,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchCompanies(params = { 
      page: 1, 
      itemsPerPage: 10, 
      search: '', 
      verificationStatus: 'All', 
      companyType: 'All',
      createdAt: 'All'
    }) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.get('/companies', { params });
        this.companies = data.data || data;
        this.total = data.meta?.total || data.total || this.companies.length;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch companies';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async fetchCompanyById(id) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.get(`/companies/${id}`);
        this.companyDetails = data.data || data;
        return this.companyDetails;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch company details';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async updateCompanyStatus(id, action) {
      // action could be 'approve', 'reject', 'suspend', 'activate'
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.post(`/companies/${id}/${action}`);
        if (this.companyDetails && this.companyDetails.id === id) {
          // Update local details status
          this.companyDetails.status = data.status || this.companyDetails.status;
        }
        return data;
      } catch (err) {
        this.error = err.response?.data?.message || `Failed to ${action} company`;
        throw err;
      } finally {
        this.loading = false;
      }
    }
  },
});
