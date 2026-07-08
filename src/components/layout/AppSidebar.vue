<template>
  <v-navigation-drawer
    :model-value="drawer"
    @update:model-value="$emit('update:drawer', $event)"
    :rail="rail"
    permanent
    elevation="0"
    class="sidebar-drawer"
    width="280"
  >
    <div class="sidebar-header d-flex align-center px-6 py-6">
      <v-btn
        icon
        variant="text"
        @click="rail = !rail"
        class="rail-toggle mr-4"
      >
        <v-icon>{{ rail ? 'mdi-menu' : 'mdi-menu-open' }}</v-icon>
      </v-btn>
      <v-toolbar-title v-if="!rail" class="brand-title">
        VetLink
      </v-toolbar-title>
    </div>

    <v-divider class="border-subtle" />

    <v-list nav class="px-4 mt-4 navigation-list">
      <v-list-item
        v-for="item in navigation"
        :key="item.title"
        :value="item.path"
        :prepend-icon="item.icon"
        :title="item.title"
        :to="item.path"
        rounded="pill"
        class="nav-item mb-1"
        active-color="primary"
      />

      <v-list-item
        prepend-icon="mdi-office-building-outline"
        title="Companies"
        to="/companies"
        rounded="pill"
        class="nav-item mb-1"
      />

      <v-list-item
        prepend-icon="mdi-truck-outline"
        title="Suppliers"
        to="/suppliers"
        rounded="pill"
        class="nav-item mb-1"
      />

      <!-- Products Group -->
      <v-list-group v-if="!rail" value="Products">
        <template v-slot:activator="{ props }">
          <v-list-item
            v-bind="props"
            prepend-icon="mdi-package-variant-closed"
            title="Products"
            rounded="pill"
            class="nav-item mb-1"
          />
        </template>
        <v-list-item
          v-for="sub in productSubs"
          :key="sub.title"
          :prepend-icon="sub.icon"
          :title="sub.title"
          :to="sub.path"
          rounded="pill"
          class="nav-item mb-1 ml-4"
        />
      </v-list-group>
      <v-list-item v-if="rail" prepend-icon="mdi-package-variant-closed" value="Products" rounded="pill" class="nav-item mb-1" />

      <v-list-item
        prepend-icon="mdi-cart-outline"
        title="Orders"
        to="/orders"
        rounded="pill"
        class="nav-item mb-1"
      />
      <v-list-item
        prepend-icon="mdi-account-group-outline"
        title="Customers"
        to="/customers"
        rounded="pill"
        class="nav-item mb-1"
      />
      <v-list-item
        prepend-icon="mdi-chart-bar"
        title="Reports"
        to="/reports"
        rounded="pill"
        class="nav-item mb-1"
      />
      <v-list-item
        prepend-icon="mdi-file-document-outline"
        title="Templates"
        to="/templates"
        rounded="pill"
        class="nav-item mb-1"
      />
      
      <v-divider class="my-4 border-subtle" />
      
      <v-list-item
        prepend-icon="mdi-cog-outline"
        title="Settings"
        to="/settings"
        rounded="pill"
        class="nav-item mb-1"
      />
      <v-list-item
        prepend-icon="mdi-help-circle-outline"
        title="Support"
        to="/support"
        rounded="pill"
        class="nav-item mb-1"
      />
    </v-list>

    <template v-slot:append>
      <div class="sidebar-footer px-6 py-6">
        <v-btn
          block
          variant="tonal"
          color="error"
          prepend-icon="mdi-logout"
          @click="$emit('logout')"
          rounded="pill"
          class="logout-btn text-none"
        >
          <span v-if="!rail">Logout</span>
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  drawer: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['update:drawer', 'logout']);

const rail = ref(false);

const navigation = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard-outline', path: '/dashboard' },
  { title: 'Profile', icon: 'mdi-account-outline', path: '/profile' },
];

const productSubs = [
  { title: 'Pending', icon: 'mdi-clock-outline', path: '/products/pending' },
  { title: 'Approved', icon: 'mdi-check-circle-outline', path: '/products/approved' },
  { title: 'Categories', icon: 'mdi-folder-outline', path: '/products/categories' },
];
</script>

<style scoped>
.sidebar-drawer {
  border-right: 1px solid rgba(var(--v-theme-on-surface), 0.12) !important;
  background-color: rgb(var(--v-theme-surface)) !important;
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.sidebar-header {
  height: 64px;
}

.brand-title {
  font-weight: 800 !important;
  letter-spacing: -0.5px;
  color: rgb(var(--v-theme-primary));
  font-size: 1.25rem !important;
}

.rail-toggle {
  border-radius: 12px !important;
}

.border-subtle {
  border-color: rgba(var(--v-theme-on-surface), 0.12) !important;
}

.navigation-list {
  flex-grow: 1;
}

.nav-item {
  transition: all 0.2s ease !important;
}

/* Material Design 3 Active State - Primary Container */
:deep(.v-list-item--active) {
  background-color: rgb(var(--v-theme-primary-container)) !important;
  color: rgb(var(--v-theme-on-primary-container)) !important;
  font-weight: 600 !important;
}

:deep(.v-list-item--active .v-icon) {
  color: rgb(var(--v-theme-on-primary-container)) !important;
}

.sidebar-footer {
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.logout-btn {
  text-transform: none !important;
  font-weight: 500;
  transition: all 0.2s ease;
}

.logout-btn:hover {
  background-color: rgba(var(--v-theme-error), 0.1) !important;
}
</style>
