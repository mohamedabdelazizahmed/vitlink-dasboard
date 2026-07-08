<template>
  <v-app>
    <AppSidebar 
      :drawer="drawer" 
      @update:drawer="drawer = $event"
      @logout="handleLogout" 
    />
    <AppTopbar 
      :mobile="mobile"
      @toggle-drawer="drawer = !drawer" 
      @logout="handleLogout" 
    />
    <v-main class="bg-background">
      <v-container fluid class="main-container">
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import AppTopbar from '@/components/layout/AppTopbar.vue';
import { useAuthStore } from '@/stores/auth';
import { useDisplay } from 'vuetify';

const authStore = useAuthStore();
const { mobile } = useDisplay();
const drawer = ref(mobile.value);

const handleLogout = async () => {
  await authStore.logout();
};
</script>

<style scoped>
.bg-background {
  background-color: rgb(var(--v-theme-background)) !important;
  transition: background-color 0.3s ease;
}

.main-container {
  padding: var(--space-2xl) !important;
}

@media (max-width: 600px) {
  .main-container {
    padding: var(--space-lg) !important;
  }
}
</style>
