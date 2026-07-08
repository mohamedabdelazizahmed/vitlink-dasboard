<template>
  <v-app>
    <router-view v-slot="{ Component }">
      <v-fade-transition mode="out-in">
        <component :is="Component" />
      </v-fade-transition>
    </router-view>
    
    <!-- Global Loading Overlay -->
    <v-overlay
      v-model="isLoading"
      class="align-center justify-center"
      persistent
      scrim="black"
    >
      <BaseLoading message="Processing request..." />
    </v-overlay>

    <!-- Global Notification Snackbar -->
    <v-snackbar
      v-model="notificationStore.show"
      :color="notificationStore.color"
      :timeout="notificationStore.timeout"
      location="top right"
      rounded="lg"
    >
      {{ notificationStore.message }}
      
      <template v-slot:actions>
        <v-btn variant="text" @click="notificationStore.close">Close</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useNotificationStore } from '@/stores/notification';
import BaseLoading from '@/components/common/BaseLoading.vue';

const authStore = useAuthStore();
const notificationStore = useNotificationStore();
const isLoading = computed(() => authStore.loading);
</script>
