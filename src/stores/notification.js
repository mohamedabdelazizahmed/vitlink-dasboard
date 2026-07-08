import { defineStore } from 'pinia';

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    show: false,
    message: '',
    color: 'info', // 'success', 'error', 'warning', 'info'
    timeout: 5000,
  }),

  actions: {
    notify(message, color = 'info', timeout = 5000) {
      this.message = message;
      this.color = color;
      this.timeout = timeout;
      this.show = true;
    },
    success(message, timeout = 5000) {
      this.notify(message, 'success', timeout);
    },
    error(message, timeout = 7000) {
      this.notify(message, 'error', timeout);
    },
    warning(message, timeout = 5000) {
      this.notify(message, 'warning', timeout);
    },
    info(message, timeout = 5000) {
      this.notify(message, 'info', timeout);
    },
    close() {
      this.show = false;
    }
  },
});
