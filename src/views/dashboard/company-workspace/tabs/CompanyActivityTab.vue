<template>
  <div class="pa-6">
    <v-timeline side="end" align="start" density="compact" v-if="!isLoading && activities.length">
      <v-timeline-item 
        v-for="activity in activities" 
        :key="activity.id" 
        :dot-color="activity.color"
        size="small"
      >
        <div class="d-flex flex-column mb-4">
          <div class="d-flex align-center justify-space-between mb-1">
            <strong class="text-body-1">{{ activity.action }}</strong>
            <span class="text-caption text-medium-emphasis">{{ activity.time_ago }}</span>
          </div>
          <div class="text-body-2 text-medium-emphasis">{{ activity.description }}</div>
          <div class="text-caption text-grey mt-1">{{ activity.timestamp }}</div>
        </div>
      </v-timeline-item>
    </v-timeline>

    <div v-else-if="isLoading" class="pa-12 text-center">
      <v-progress-circular indeterminate color="primary"></v-progress-circular>
    </div>

    <div v-else class="py-12 text-center text-medium-emphasis">
      No recent activity recorded for this company.
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  companyId: {
    type: [String, Number],
    required: true
  }
});

const activities = ref([]);
const isLoading = ref(true);

const fetchActivity = async () => {
  isLoading.value = true;
  setTimeout(() => {
    activities.value = [
      { id: 1, action: 'Product Approved', description: 'Admin approved product: Premium Dog Food', timestamp: '2025-02-21 14:30:00', time_ago: '2 hours ago', color: 'success' },
      { id: 2, action: 'User Suspended', description: 'Admin suspended user: Bob Wilson', timestamp: '2025-02-20 09:15:00', time_ago: '1 day ago', color: 'error' },
      { id: 3, action: 'Document Uploaded', description: 'Company uploaded ISO Certificate', timestamp: '2025-02-05 11:20:00', time_ago: '2 weeks ago', color: 'primary' },
      { id: 4, action: 'Company Approved', description: 'Admin completed KYC and approved company', timestamp: '2025-01-16 10:00:00', time_ago: '1 month ago', color: 'success' },
      { id: 5, action: 'Company Registered', description: 'Company created account via portal', timestamp: '2025-01-15 08:45:00', time_ago: '1 month ago', color: 'info' },
    ];
    isLoading.value = false;
  }, 400);
};

onMounted(() => {
  fetchActivity();
});
</script>
