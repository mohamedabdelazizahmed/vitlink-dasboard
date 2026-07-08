<template>
  <div class="pa-4">
    <v-card variant="flat" color="surface-variant" rounded="lg" class="mb-4 pa-3">
      <v-row dense align="center">
        <v-col cols="12" sm="4">
          <v-text-field
            v-model="searchQuery"
            prepend-inner-icon="mdi-magnify"
            label="Search users..."
            variant="outlined"
            density="compact"
            hide-details
            rounded="md"
          />
        </v-col>
        <v-col cols="12" sm="3">
          <v-select
            v-model="roleFilter"
            :items="['All', 'Admin', 'Manager', 'Staff']"
            label="Role"
            variant="outlined"
            density="compact"
            hide-details
            rounded="md"
          />
        </v-col>
        <v-col cols="12" sm="3">
          <v-select
            v-model="statusFilter"
            :items="['All', 'Active', 'Suspended']"
            label="Status"
            variant="outlined"
            density="compact"
            hide-details
            rounded="md"
          />
        </v-col>
        <v-col cols="12" sm="2" class="d-flex justify-end">
          <v-btn icon="mdi-refresh" variant="tonal" color="primary" @click="fetchUsers" :loading="isLoading" />
        </v-col>
      </v-row>
    </v-card>

    <v-card variant="outlined" rounded="lg" class="overflow-hidden">
      <v-data-table
        :headers="headers"
        :items="filteredUsers"
        :loading="isLoading"
        hover
      >
        <template v-slot:item.user="{ item }">
          <div class="d-flex align-center gap-3 py-2">
            <v-avatar color="primary" size="36">
              <span class="text-white text-caption">{{ item.name.charAt(0) }}</span>
            </v-avatar>
            <div>
              <div class="font-weight-medium">{{ item.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.email }}</div>
            </div>
          </div>
        </template>
        
        <template v-slot:item.status="{ item }">
          <v-chip
            :color="item.status === 'Active' ? 'success' : 'error'"
            size="small"
            variant="tonal"
          >
            {{ item.status }}
          </v-chip>
        </template>

        <template v-slot:item.actions="{ item }">
          <v-btn icon="mdi-eye-outline" variant="text" size="small" color="primary" title="View Profile" />
          <v-btn 
            :icon="item.status === 'Active' ? 'mdi-pause-circle-outline' : 'mdi-play-circle-outline'" 
            variant="text" 
            size="small" 
            :color="item.status === 'Active' ? 'warning' : 'success'" 
            :title="item.status === 'Active' ? 'Suspend' : 'Activate'"
            @click="toggleStatus(item)"
          />
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const props = defineProps({
  companyId: {
    type: [String, Number],
    required: true
  }
});

const users = ref([]);
const isLoading = ref(false);
const searchQuery = ref('');
const roleFilter = ref('All');
const statusFilter = ref('All');

const headers = [
  { title: 'User', key: 'user', sortable: true },
  { title: 'Role', key: 'role', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Created At', key: 'created_at', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
];

const filteredUsers = computed(() => {
  return users.value.filter(u => {
    if (roleFilter.value !== 'All' && u.role !== roleFilter.value) return false;
    if (statusFilter.value !== 'All' && u.status !== statusFilter.value) return false;
    if (searchQuery.value && !u.name.toLowerCase().includes(searchQuery.value.toLowerCase()) && !u.email.toLowerCase().includes(searchQuery.value.toLowerCase())) return false;
    return true;
  });
});

const fetchUsers = async () => {
  isLoading.value = true;
  setTimeout(() => {
    users.value = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', created_at: '2025-01-01' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', status: 'Active', created_at: '2025-01-15' },
      { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'Staff', status: 'Suspended', created_at: '2025-02-10' },
    ];
    isLoading.value = false;
  }, 500);
};

const toggleStatus = (user) => {
  user.status = user.status === 'Active' ? 'Suspended' : 'Active';
};

onMounted(() => {
  fetchUsers();
});
</script>

<style scoped>
.gap-3 { gap: 12px; }
</style>
