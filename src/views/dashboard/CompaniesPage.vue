<template>
  <DashboardLayout>
    <BasePageHeader 
      title="Companies" 
      subtitle="Manage and verify veterinary suppliers and partners across the network"
    />

    <v-container fluid class="pa-0">
      <!-- Search & Filter Section -->
      <v-card variant="elevated" rounded="xl" class="mb-6 px-6 py-6">
        <v-row dense align="center">
          <!-- Search Field -->
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.search"
              prepend-inner-icon="mdi-magnify"
              label="Search by company name..."
              variant="outlined"
              density="comfortable"
              hide-details
              rounded="lg"
              placeholder="Enter company name..."
              @keyup.enter="applyFilters"
            />
          </v-col>

          <!-- Created At Filter -->
          <v-col cols="12" sm="4" md="2">
            <v-select
              v-model="filters.createdAt"
              :items="createdAtOptions"
              label="Created At"
              variant="outlined"
              density="comfortable"
              hide-details
              rounded="lg"
            />
          </v-col>

          <!-- Verification Status Filter -->
          <v-col cols="12" sm="4" md="2">
            <v-select
              v-model="filters.verificationStatus"
              :items="verificationOptions"
              label="Verification Status"
              variant="outlined"
              density="comfortable"
              hide-details
              rounded="lg"
            />
          </v-col>

          <!-- Company Type Filter -->
          <v-col cols="12" sm="4" md="2">
            <v-select
              v-model="filters.companyType"
              :items="typeOptions"
              label="Company Type"
              variant="outlined"
              density="comfortable"
              hide-details
              rounded="lg"
            />
          </v-col>

          <!-- Action Buttons -->
          <v-col cols="12" md="3" class="d-flex gap-sm justify-end">
            <v-btn 
              variant="text" 
              color="grey-darken-1" 
              rounded="pill" 
              class="text-none px-6"
              @click="resetFilters"
            >
              Reset Filters
            </v-btn>
            <v-btn 
              variant="elevated" 
              color="primary" 
              rounded="pill" 
              class="text-none px-6"
              @click="applyFilters"
            >
              Apply Filters
            </v-btn>
          </v-col>
        </v-row>
      </v-card>

      <!-- Companies Data Table Section -->
      <v-card variant="elevated" rounded="xl" class="overflow-hidden">
        <v-data-table-server
          v-model:options="options"
          :headers="headers"
          :items="companiesStore.companies"
          :items-length="companiesStore.total"
          :loading="companiesStore.loading"
          @update:options="fetchCompanies"
          hover
          class="companies-table"
        >
          <!-- Loading State: Skeleton Loader -->
          <template v-slot:loading>
            <v-skeleton-loader 
              type="table-row-divider@5" 
              class="ma-4"
            />
          </template>

          <!-- Empty State -->
          <template v-slot:no-data>
            <div class="d-flex flex-column align-center justify-center py-12">
              <v-icon 
                icon="mdi-office-building-marker-outline" 
                size="64" 
                color="grey-lighten-1" 
                class="mb-4"
              />
              <h3 class="text-h6 font-weight-bold text-grey-darken-2">No companies found</h3>
              <p class="text-body-2 text-grey-darken-1 text-center mx-auto" style="max-width: 400px">
                We couldn't find any companies matching your current search or filter criteria. 
                Try adjusting your keywords or resetting the filters.
              </p>
              <v-btn 
                variant="tonal" 
                color="primary" 
                rounded="pill" 
                class="mt-6 text-none"
                @click="resetFilters"
              >
                Clear All Filters
              </v-btn>
            </div>
          </template>

          <!-- Company Name Slot -->
          <template v-slot:item.name="{ item }">
            <span class="font-weight-bold text-high-emphasis">{{ item.name }}</span>
          </template>

          <!-- Verification Status Slot -->
          <template v-slot:item.verification_status="{ item }">
            <v-chip 
              :color="getVerificationColor(item.verification_status)" 
              size="x-small" 
              variant="tonal" 
              class="font-weight-bold text-none"
            >
              {{ item.verification_status }}
            </v-chip>
          </template>

          <!-- Created Date Slot -->
          <template v-slot:item.created_at="{ item }">
            <div class="d-flex flex-column">
              <span class="font-weight-medium">{{ formatDate(item.created_at) }}</span>
              <span class="text-caption text-grey">{{ formatTime(item.created_at) }}</span>
            </div>
          </template>

          <!-- Actions Slot -->
          <template v-slot:item.actions="{ item }">
            <div class="d-flex align-center justify-end gap-xs">
              <v-btn 
                icon 
                variant="text" 
                size="small" 
                color="primary" 
                title="View Details"
                @click="viewCompany(item.id)"
              >
                <v-icon>mdi-eye-outline</v-icon>
              </v-btn>
              
              <v-btn 
                icon 
                variant="text" 
                size="small" 
                color="secondary" 
                title="Review Company"
                @click="openReviewWorkflow(item.id)"
              >
                <v-icon>mdi-clipboard-text-outline</v-icon>
              </v-btn>

              <v-menu>
                <template v-slot:activator="{ props }">
                  <v-btn 
                    icon 
                    variant="text" 
                    size="small" 
                    v-bind="props" 
                    title="More Actions"
                  >
                    <v-icon>mdi-dots-vertical</v-icon>
                  </v-btn>
                </template>
                <v-list density="compact" rounded="lg" elevation="4">
                  <v-list-item 
                    prepend-icon="mdi-check-circle-outline" 
                    title="Approve" 
                    value="approve"
                    @click="updateStatus(item.id, 'approve')"
                  />
                  <v-list-item 
                    prepend-icon="mdi-close-circle-outline" 
                    title="Reject" 
                    value="reject"
                    @click="updateStatus(item.id, 'reject')"
                  />
                  <v-divider class="my-1" />
                  <v-list-item 
                    prepend-icon="mdi-alert-circle-outline" 
                    title="Suspend" 
                    value="suspend"
                    @click="updateStatus(item.id, 'suspend')"
                  />
                  <v-list-item 
                    prepend-icon="mdi-play-circle-outline" 
                    title="Activate" 
                    value="activate"
                    @click="updateStatus(item.id, 'activate')"
                  />
                </v-list>
              </v-menu>
            </div>
          </template>
        </v-data-table-server>
      </v-card>
    </v-container>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import DashboardLayout from '@/layouts/dashboard/DashboardLayout.vue';
import BasePageHeader from '@/components/common/BasePageHeader.vue';
import { useCompaniesStore } from '@/stores/companies';

const router = useRouter();
const companiesStore = useCompaniesStore();

// Filter State
const filters = ref({
  search: '',
  verificationStatus: 'All',
  companyType: 'All',
  createdAt: 'All',
});

// Option Lists
const createdAtOptions = ['All', 'Past 24 Hours', 'Past Week', 'Past Year'];
const verificationOptions = ['All', 'Draft', 'Pending Review', 'Approved', 'Rejected'];
const typeOptions = ['All', 'Manufacturer', 'Distributor', 'Supplier', 'Clinic', 'Veterinary Pharmacy', 'Other'];

// Table Options
const options = ref({
  page: 1,
  itemsPerPage: 10,
  sortBy: [],
});

const headers = [
  { title: 'Company Name', align: 'start', key: 'name', sortable: true },
  { title: 'Company Type', align: 'start', key: 'company_type', sortable: true },
  { title: 'Verification', align: 'center', key: 'verification_status', sortable: true },
  { title: 'Created At', align: 'center', key: 'created_at', sortable: true },
  { title: 'Actions', align: 'end', key: 'actions', sortable: false },
];

// Color Mappings
const getVerificationColor = (status) => {
  switch (status) {
    case 'Approved': return 'success';
    case 'Pending Review': return 'warning';
    case 'Rejected': return 'error';
    case 'Draft': return 'grey';
    default: return 'info';
  }
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
};

const formatTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).format(date);
};

// Data Fetching
const fetchCompanies = async () => {
  const params = {
    page: options.value.page,
    itemsPerPage: options.value.itemsPerPage,
    search: filters.value.search || undefined,
    verificationStatus: filters.value.verificationStatus === 'All' ? undefined : filters.value.verificationStatus,
    companyType: filters.value.companyType === 'All' ? undefined : filters.value.companyType,
    createdAt: filters.value.createdAt === 'All' ? undefined : filters.value.createdAt,
  };
  
  if (options.value.sortBy && options.value.sortBy.length) {
    params.sortBy = options.value.sortBy[0].key;
    params.sortDesc = options.value.sortBy[0].order === 'desc';
  }

  await companiesStore.fetchCompanies(params);
};

const applyFilters = () => {
  options.value.page = 1;
  fetchCompanies();
};

const resetFilters = () => {
  filters.value = {
    search: '',
    verificationStatus: 'All',
    companyType: 'All',
    createdAt: 'All',
  };
  options.value.page = 1;
  fetchCompanies();
};

const viewCompany = (id) => {
  router.push(`/companies/${id}`);
};

const openReviewWorkflow = (id) => {
  // Implement review workflow navigation or modal
  console.log('Opening review workflow for company:', id);
};

const updateStatus = async (id, action) => {
  try {
    await companiesStore.updateCompanyStatus(id, action);
    await fetchCompanies();
  } catch (err) {
    console.error('Failed to update status:', err);
  }
};

onMounted(() => {
  fetchCompanies();
});
</script>

<style scoped>
.companies-table :deep(.v-data-table-header) {
  background-color: rgba(var(--v-theme-on-surface), 0.03) !important;
}

.companies-table :deep(.v-data-table-footer) {
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12) !important;
}

.gap-xs {
  gap: 4px;
}
.gap-sm {
  gap: 8px;
}
.gap-md {
  gap: 16px;
}
</style>
