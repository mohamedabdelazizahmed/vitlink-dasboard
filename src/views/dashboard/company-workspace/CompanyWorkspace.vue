<template>
  <DashboardLayout>
    <div v-if="isLoading" class="d-flex justify-center align-center h-100 py-12">
      <v-progress-circular indeterminate color="primary"></v-progress-circular>
    </div>
    <div v-else-if="company">
      <CompanyWorkspaceHeader :company="company" />
      
      <v-card variant="flat" color="surface" rounded="xl" border class="mt-6">
        <v-tabs v-model="activeTab" color="primary" align-tabs="start" class="px-4">
          <v-tab value="overview">Overview</v-tab>
          <v-tab value="products">Products</v-tab>
          <v-tab value="documents">Documents</v-tab>
          <v-tab value="users">Users</v-tab>
          <v-tab value="orders">Orders</v-tab>
          <v-tab value="activity">Activity</v-tab>
        </v-tabs>

        <v-card-text class="pa-0">
          <v-tabs-window v-model="activeTab">
            <v-tabs-window-item value="overview">
              <CompanyOverviewTab :company="company" />
            </v-tabs-window-item>

            <v-tabs-window-item value="products">
              <CompanyProductsTab :company-id="companyId" />
            </v-tabs-window-item>

            <v-tabs-window-item value="documents">
              <CompanyDocumentsTab :company-id="companyId" />
            </v-tabs-window-item>

            <v-tabs-window-item value="users">
              <CompanyUsersTab :company-id="companyId" />
            </v-tabs-window-item>

            <v-tabs-window-item value="orders">
              <CompanyOrdersTab :company-id="companyId" />
            </v-tabs-window-item>

            <v-tabs-window-item value="activity">
              <CompanyActivityTab :company-id="companyId" />
            </v-tabs-window-item>
          </v-tabs-window>
        </v-card-text>
      </v-card>
    </div>
    <div v-else class="py-12 text-center text-medium-emphasis">
      Company not found or failed to load.
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import DashboardLayout from '@/layouts/dashboard/DashboardLayout.vue';
import CompanyWorkspaceHeader from './components/CompanyWorkspaceHeader.vue';
import CompanyOverviewTab from './tabs/CompanyOverviewTab.vue';
import CompanyProductsTab from './tabs/CompanyProductsTab.vue';
import CompanyDocumentsTab from './tabs/CompanyDocumentsTab.vue';
import CompanyUsersTab from './tabs/CompanyUsersTab.vue';
import CompanyOrdersTab from './tabs/CompanyOrdersTab.vue';
import CompanyActivityTab from './tabs/CompanyActivityTab.vue';
import { useCompaniesStore } from '@/stores/companies';

const route = useRoute();
const router = useRouter();
const companiesStore = useCompaniesStore();

const companyId = computed(() => route.params.id);
const company = computed(() => companiesStore.companyDetails);
const isLoading = computed(() => companiesStore.loading);

// Default to overview, or read from query param
const activeTab = ref(route.query.tab || 'overview');

// Sync tab state with URL for shareability
watch(activeTab, (newTab) => {
  router.replace({ query: { ...route.query, tab: newTab } });
});

onMounted(async () => {
  await companiesStore.fetchCompanyById(companyId.value);
});
</script>
