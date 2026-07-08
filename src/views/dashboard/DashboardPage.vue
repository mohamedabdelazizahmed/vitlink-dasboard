<template>
  <DashboardLayout>
    <BasePageHeader 
      title="Dashboard" 
      subtitle="Operational overview and critical queues"
      :date="currentDate"
      badge="Operational"
    />
    
    <!-- Loading State: Skeleton Screens -->
    <div v-if="isLoading" class="pa-4">
      <v-row>
        <v-col v-for="n in 4" :key="n" cols="12" sm="6" md="3">
          <v-skeleton-loader 
            type="card" 
            height="120" 
            rounded="xl" 
          />
        </v-col>
      </v-row>
      <v-row class="mt-6">
        <v-col cols="12" md="8">
          <v-skeleton-loader type="card" height="400" rounded="xl" />
        </v-col>
        <v-col cols="12" md="4">
          <v-skeleton-loader type="card" height="400" rounded="xl" />
        </v-col>
      </v-row>
    </div>

    <template v-else>
      <!-- Operational Metrics: Top Row -->
      <v-row class="mb-10">
        <v-col cols="12" sm="6" md="3">
          <BaseStatCard 
            label="Pending Companies" 
            :value="stats.pendingCompanies" 
            icon="mdi-office-building-marker" 
            accent-color="warning"
            trend="+12% this month"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <BaseStatCard 
            label="Approved Companies" 
            :value="stats.approvedCompanies" 
            icon="mdi-check-decagram" 
            accent-color="success"
            trend="+5% this month"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <BaseStatCard 
            label="Pending Products" 
            :value="stats.pendingProducts" 
            icon="mdi-package-variant-closed" 
            accent-color="info"
            trend="-2% this month"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <BaseStatCard 
            label="Total Users" 
            :value="stats.totalUsers" 
            icon="mdi-account-group" 
            accent-color="primary"
            trend="+18% this month"
          />
        </v-col>
      </v-row>
      
      <!-- Operational Focus: Critical Queue -->
      <v-row>
        <v-col cols="12" md="8">
          <BaseCard title="Priority Approvals" subtitle="Requires immediate attention">
            <!-- Desktop Table -->
            <v-table 
              v-if="approvals.length > 0" 
              fixed-header 
              density="compact" 
              class="d-none d-md-table premium-table"
            >
              <thead>
                <tr>
                  <th class="text-left font-weight-bold">Supplier</th>
                  <th class="text-left font-weight-bold">Document</th>
                  <th class="text-left font-weight-bold">Submitted</th>
                  <th class="text-center font-weight-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="approval in approvals" :key="approval.id" class="hover-row">
                  <td class="truncate-cell">{{ approval.supplier }}</td>
                  <td class="truncate-cell">{{ approval.document }}</td>
                  <td>{{ approval.submitted }}</td>
                  <td class="text-center">
                    <v-btn 
                      size="small" 
                      color="primary" 
                      variant="flat" 
                      rounded="pill" 
                      class="text-none px-4" 
                      aria-label="Review approval request"
                    >
                      Review
                    </v-btn>
                  </td>
                </tr>
              </tbody>
            </v-table>
            
            <!-- Mobile Card List -->
            <div v-if="approvals.length > 0" class="d-flex flex-column gap-md d-md-none">
              <div v-for="approval in approvals" :key="approval.id" class="approval-mobile-card">
                <div class="d-flex justify-space-between align-start mb-2">
                  <div class="font-weight-bold text-body-1 truncate wrap-break">{{ approval.supplier }}</div>
                  <v-btn size="small" color="primary" variant="flat" rounded="pill" class="text-none px-4" aria-label="Review approval request">Review</v-btn>
                </div>
                <div class="text-body-2 text-medium-emphasis mb-1 truncate">{{ approval.document }}</div>
                <div class="text-caption text-disabled">Submitted {{ approval.submitted }}</div>
              </div>
            </div>
            
            <!-- Empty State -->
            <div v-else class="d-flex flex-column align-center justify-center py-12 text-center">
              <v-icon size="48" color="grey-lighten-2">mdi-check-circle-outline</v-icon>
              <h2 class="text-h6 mt-4 font-weight-bold">All caught up!</h2>
              <div class="text-body-2 text-medium-emphasis">No priority approvals pending at this time.</div>
            </div>
          </BaseCard>
        </v-col>
        
        <v-col cols="12" md="4">
          <div class="d-flex flex-column gap-lg">
            <BaseCard title="System Activity">
              <v-list v-if="activities.length > 0" lines="two" class="pa-0">
                <v-list-item
                  v-for="activity in activities"
                  :key="activity.id"
                  :prepend-icon="activity.icon"
                  :title="activity.title"
                  :subtitle="activity.subtitle"
                  class="border-bottom"
                >
                  <template v-slot:append>
                    <span class="text-caption text-medium-emphasis">{{ activity.time }}</span>
                  </template>
                </v-list-item>
              </v-list>
              <div v-else class="d-flex flex-column align-center justify-center py-12 text-center">
                <v-icon size="48" color="grey-lighten-2">mdi-history</v-icon>
                <h2 class="text-h6 mt-4 font-weight-bold">No activity</h2>
                <div class="text-body-2 text-medium-emphasis">Your system activity feed is currently empty.</div>
              </div>
            </BaseCard>
          </div>
        </v-col>
      </v-row>
    </template>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import DashboardLayout from '@/layouts/dashboard/DashboardLayout.vue';
import BasePageHeader from '@/components/common/BasePageHeader.vue';
import BaseCard from '@/components/common/BaseCard.vue';
import BaseStatCard from '@/components/common/BaseStatCard.vue';

const isLoading = ref(true);
const stats = ref({
  pendingCompanies: 0,
  approvedCompanies: 0,
  pendingProducts: 0,
  totalUsers: 0,
});

const approvals = ref([]);
const activities = ref([]);

const currentDate = computed(() => {
  return new Intl.DateTimeFormat('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  }).format(new Date());
});

const loadDashboardData = async () => {
  isLoading.value = true;
  try {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    stats.value = {
      pendingCompanies: 12,
      approvedCompanies: 142,
      pendingProducts: 45,
      totalUsers: 892,
    };
    
    approvals.value = [
      { id: 1, supplier: 'VetSupply Co. International Distribution', document: 'License Renewal 2026', submitted: '2 hours ago' },
      { id: 2, supplier: 'Global Vet Pharm', document: 'Product Safety Sheet', submitted: '5 hours ago' },
      { id: 3, supplier: 'Local Vet Clinic', document: 'Business Registration', submitted: '1 day ago' },
    ];
    
    activities.value = [
      { id: 1, icon: 'mdi-package-variant-closed', title: 'Product Approval', subtitle: 'Admin User updated the Product registry entry.', time: '10m ago' },
      { id: 2, icon: 'mdi-account-plus', title: 'New Supplier', subtitle: 'A new supplier application has been submitted for review.', time: '1h ago' },
      { id: 3, icon: 'mdi-file-check', title: 'Document Verified', subtitle: 'The License Renewal for VetSupply Co. has been verified.', time: '3h ago' },
    ];
  } catch (err) {
    console.error('Failed to load dashboard data', err);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadDashboardData();
});
</script>

<style scoped>
.gap-md {
  gap: var(--space-md);
}
.gap-lg {
  gap: var(--space-lg);
}
.border-bottom {
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}
.border-bottom:last-child {
  border-bottom: none;
}

.premium-table :deep(thead) {
  background-color: rgba(var(--v-theme-on-surface), 0.03);
}

.hover-row {
  transition: background-color 0.2s ease;
}

.hover-row:hover {
  background-color: rgba(var(--v-theme-on-surface), 0.02) !important;
}

.truncate-cell {
  max-width: 250px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (min-width: 960px) {
  .truncate-cell {
    max-width: 400px;
  }
}

.approval-mobile-card {
  padding: var(--space-md);
  background-color: var(--color-surface-muted);
  border: 1px solid var(--color-border-subtle);
  border-radius: 12px;
  transition: all 0.2s ease;
}
.approval-mobile-card:hover {
  background-color: var(--color-surface-variant);
  border-color: var(--color-border-muted);
  box-shadow: 0 2px 8px var(--color-surface-variant);
}
.approval-mobile-card:active {
  background-color: var(--color-surface-variant);
  box-shadow: 0 2px 8px var(--color-surface-variant);
  transform: scale(0.98);
}
</style>
