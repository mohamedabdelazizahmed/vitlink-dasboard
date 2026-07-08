<template>
  <DashboardLayout>
    <BasePageHeader 
      title="Users" 
      subtitle="Manage all system users and roles"
    />

    <v-row>
      <v-col cols="12">
        <BaseCard>
          <!-- Filters Toolbar -->
          <div class="d-flex flex-column flex-sm-row align-center gap-4 mb-6">
            <v-text-field
              v-model="search"
              prepend-inner-icon="mdi-magnify"
              label="Search users..."
              variant="outlined"
              density="comfortable"
              hide-details
              rounded="lg"
              clearable
              class="flex-grow-1"
              @update:model-value="fetchUsers"
            />
            
            <div class="d-flex gap-4">
              <v-select
                v-model="filters.status"
                :items="statusOptions"
                label="Status"
                variant="outlined"
                density="comfortable"
                hide-details
                rounded="lg"
                style="max-width: 200px"
                @update:model-value="fetchUsers"
              />
              <v-select
                v-model="filters.role"
                :items="roleOptions"
                label="Role"
                variant="outlined"
                density="comfortable"
                hide-details
                rounded="lg"
                style="max-width: 200px"
                @update:model-value="fetchUsers"
              />
            </div>
          </div>

          <!-- Server-side Data Table -->
          <v-data-table-server
            v-model:options="options"
            :headers="headers"
            :items="usersStore.users"
            :items-length="usersStore.total"
            :loading="usersStore.loading"
            @update:options="fetchUsers"
            hover
            class="users-table"
          >
            <!-- Status Chip Slot -->
            <template v-slot:item.status="{ item }">
              <v-chip 
                :color="getStatusColor(item.status)" 
                size="small" 
                variant="tonal" 
                class="font-weight-bold text-none"
              >
                {{ item.status }}
              </v-chip>
            </template>

            <!-- Actions Slot -->
            <template v-slot:item.actions="{ item }">
              <v-btn 
                icon 
                variant="text" 
                size="small" 
                color="primary" 
                @click="viewUser(item.id)"
              >
                <v-icon>mdi-eye-outline</v-icon>
              </v-btn>
            </template>
          </v-data-table-server>
        </BaseCard>
      </v-col>
    </v-row>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import DashboardLayout from '@/layouts/dashboard/DashboardLayout.vue';
import BasePageHeader from '@/components/common/BasePageHeader.vue';
import BaseCard from '@/components/common/BaseCard.vue';
import { useUsersStore } from '@/stores/users';

const router = useRouter();
const usersStore = useUsersStore();

const search = ref('');
const filters = ref({
  status: null,
  role: null,
});

const statusOptions = ['Active', 'Suspended'];
const roleOptions = ['Admin', 'Supplier', 'Clinic User', 'Reviewer'];

const options = ref({
  page: 1,
  itemsPerPage: 10,
  sortBy: [],
});

const headers = [
  { title: 'Name', align: 'start', key: 'name', sortable: true },
  { title: 'Email', align: 'start', key: 'email', sortable: true },
  { title: 'Role', align: 'start', key: 'role', sortable: true },
  { title: 'Status', align: 'center', key: 'status', sortable: true },
  { title: 'Joined', align: 'center', key: 'joined_at', sortable: true },
  { title: 'Actions', align: 'center', key: 'actions', sortable: false },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'Active': return 'success';
    case 'Suspended': return 'error';
    default: return 'info';
  }
};

const fetchUsers = async () => {
  const params = {
    page: options.value.page,
    itemsPerPage: options.value.itemsPerPage,
    search: search.value || undefined,
    status: filters.value.status || undefined,
    role: filters.value.role || undefined,
  };
  
  if (options.value.sortBy && options.value.sortBy.length) {
    params.sortBy = options.value.sortBy[0].key;
    params.sortDesc = options.value.sortBy[0].order === 'desc';
  }

  await usersStore.fetchUsers(params);
};

const viewUser = (id) => {
  router.push(`/users/${id}`);
};

onMounted(() => {
  fetchUsers();
});
</script>

<style scoped>
.users-table :deep(.v-data-table-header) {
  background-color: var(--color-surface-muted) !important;
}

.users-table :deep(.v-data-table-footer) {
  border-top: 1px solid var(--color-border-subtle) !important;
}

.gap-4 {
  gap: 16px;
}
</style>
