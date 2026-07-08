import axios from 'axios';
import { useNotificationStore } from '@/stores/notification';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request Interceptor: Attach Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401s and Errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const notificationStore = useNotificationStore();
    const status = error.response?.status;
    const message = error.response?.data?.message || 'An unexpected error occurred';

    if (status === 401) {
      if (error.config?.url?.includes('/auth/login')) {
        notificationStore.error(message || 'Invalid credentials.');
      } else {
        // Token expired or invalid
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        notificationStore.error('Session expired. Please sign in again.');
        
        // Force redirect to login to clear Pinia state
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    } else if (status === 403) {
      notificationStore.error('You do not have permission to perform this action.');
    } else if (status === 500) {
      notificationStore.error('Internal server error. Our team has been notified.');
    } else if (status !== 401) {
      // Generic error for other non-401 statuses
      notificationStore.error(message);
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
