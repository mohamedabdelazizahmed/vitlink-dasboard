<template>
  <v-app-bar elevation="0" class="top-bar px-4">
    <!-- Hamburger Menu Button -->
    <v-tooltip text="Toggle navigation menu" location="bottom">
      <template v-slot:activator="{ props }">
        <v-btn 
          v-bind="props"
          icon 
          variant="text" 
          @click="$emit('toggle-drawer')"
          class="nav-icon"
          aria-label="Toggle navigation menu"
        >
          <v-icon>mdi-menu</v-icon>
        </v-btn>
      </template>
    </v-tooltip>
    
    <v-spacer />

    <div class="d-flex align-center gap-4">
      <ThemeSwitcher />
      
      <v-btn 
        icon 
        variant="text" 
        class="notification-btn mr-2"
        aria-label="Notifications"
      >
        <v-badge color="error" content="3" dot>
          <v-icon>mdi-bell-outline</v-icon>
        </v-badge>
      </v-btn>

      <v-menu transition="slide-y-transition">
        <template v-slot:activator="{ props }">
          <v-btn 
            v-bind="props" 
            variant="text" 
            class="user-menu-btn px-3"
            aria-label="User account menu"
          >
            <v-avatar size="40" class="mr-2">
              <!-- Professional Illustrated Default Avatar -->
              <template v-if="!userAvatar">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#e3f2fd" />
                      <stop offset="100%" style="stop-color:#bbdefb" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r="50" fill="url(#avatarGrad)" />
                  <path d="M50 30 C35 30 25 40 25 50 C25 60 35 70 50 70 C65 70 75 60 75 50 C75 40 65 30 50 30" fill="#90caf9" />
                  <circle cx="40" cy="45" r="4" fill="#546e7a" />
                  <circle cx="60" cy="45" r="4" fill="#546e7a" />
                  <path d="M40 60 Q50 65 60 60" stroke="#546e7a" stroke-width="3" fill="none" stroke-linecap="round" />
                </svg>
              </template>
              <v-img v-else :src="userAvatar" />
            </v-avatar>
            <span class="text-none font-weight-semibold d-none d-sm-flex">Admin User</span>
            <v-icon icon="mdi-chevron-down" size="small" class="ml-2" />
          </v-btn>
        </template>
        <v-list rounded="xl" class="premium-list">
          <v-list-item prepend-icon="mdi-account-outline" title="My Profile" to="/profile" />
          <v-list-item prepend-icon="mdi-cog-outline" title="Settings" />
          <v-divider />
          <v-list-item 
            prepend-icon="mdi-logout" 
            title="Logout" 
            @click="$emit('logout')" 
            color="error"
            class="logout-item"
          />
        </v-list>
      </v-menu>
    </div>
  </v-app-bar>
</template>

<script setup>
import ThemeSwitcher from './ThemeSwitcher.vue';
import { ref } from 'vue';

defineProps({
  mobile: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['toggle-drawer', 'logout']);

const userAvatar = ref(null); // Replace with actual user profile image logic
</script>

<style scoped>
.top-bar {
  background-color: rgb(var(--v-theme-surface)) !important;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12) !important;
  transition: all 0.3s ease;
}

.gap-4 {
  gap: 16px;
}

.user-menu-btn {
  border-radius: 12px;
  background-color: rgba(var(--v-theme-on-surface), 0.05);
  transition: all 0.2s ease;
}

.user-menu-btn:hover {
  background-color: rgba(var(--v-theme-on-surface), 0.1);
}

.premium-list {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.12) !important;
  box-shadow: 0 8px 24px rgba(0,0,0,0.12) !important;
  padding: 8px;
}

.logout-item {
  font-weight: 600;
}

.nav-icon {
  margin-left: 0;
}
</style>
