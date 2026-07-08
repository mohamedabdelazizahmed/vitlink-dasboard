<template>
  <v-card variant="flat" color="surface" rounded="xl" class="pa-4 border">
    <div class="d-flex flex-column flex-sm-row align-center justify-space-between gap-4">
      <div class="d-flex align-center gap-4 w-100">
        <v-avatar size="64" color="grey-lighten-3" class="border">
          <v-icon v-if="!company?.logo" size="32" color="grey-darken-1">mdi-domain</v-icon>
          <v-img v-else :src="company.logo" :alt="company.name" cover></v-img>
        </v-avatar>
        
        <div class="d-flex flex-column">
          <h1 class="text-h5 font-weight-bold mb-1">{{ company?.name || 'Unknown Company' }}</h1>
          <div class="d-flex flex-wrap align-center gap-2">
            <v-chip 
              :color="getStatusColor(company?.status)" 
              size="small" 
              variant="tonal" 
              class="font-weight-bold text-none"
            >
              {{ company?.status || 'Pending' }}
            </v-chip>
            <v-chip
              color="primary"
              size="small"
              variant="outlined"
              class="font-weight-medium text-none"
            >
              {{ company?.type || 'Supplier' }}
            </v-chip>
            <span class="text-caption text-medium-emphasis ms-2">
              ID: #{{ company?.id }}
            </span>
          </div>
        </div>
      </div>

      <div class="d-flex gap-2 ms-sm-auto shrink-0 mt-4 mt-sm-0">
        <v-btn 
          v-if="company?.status === 'Pending'" 
          color="success" 
          variant="elevated" 
          prepend-icon="mdi-check" 
          size="small" 
          rounded="lg" 
          class="text-none"
          @click="confirmAction('approve')"
        >
          Approve
        </v-btn>
        <v-btn 
          v-if="company?.status === 'Pending'" 
          color="error" 
          variant="outlined" 
          prepend-icon="mdi-close" 
          size="small" 
          rounded="lg" 
          class="text-none"
          @click="confirmAction('reject')"
        >
          Reject
        </v-btn>
        <v-btn 
          v-if="company?.status === 'Approved'" 
          color="warning" 
          variant="outlined" 
          prepend-icon="mdi-pause-circle" 
          size="small" 
          rounded="lg" 
          class="text-none"
          @click="confirmAction('suspend')"
        >
          Suspend
        </v-btn>
        <v-btn 
          v-if="company?.status === 'Suspended'" 
          color="success" 
          variant="outlined" 
          prepend-icon="mdi-play" 
          size="small" 
          rounded="lg" 
          class="text-none"
          @click="confirmAction('activate')"
        >
          Activate
        </v-btn>
      </div>
    </div>

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmDialog.show" max-width="400">
      <v-card rounded="xl">
        <v-card-title class="pa-6 text-h6">Confirm Action</v-card-title>
        <v-card-text class="px-6 pb-4 text-body-1 text-medium-emphasis">
          Are you sure you want to {{ confirmDialog.actionLabel }} this company? 
          This action cannot be easily undone.
        </v-card-text>
        <v-card-actions class="pa-6 pt-0">
          <v-spacer />
          <v-btn variant="text" @click="confirmDialog.show = false" class="text-none">Cancel</v-btn>
          <v-btn 
            color="primary" 
            variant="elevated" 
            rounded="lg" 
            class="text-none"
            @click="executeAction"
            :loading="isActionLoading"
          >
            Confirm
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script setup>
import { ref } from 'vue';
import { useCompaniesStore } from '@/stores/companies';
import { useNotificationStore } from '@/stores/notification';

const props = defineProps({
  company: {
    type: Object,
    required: true
  }
});

const companiesStore = useCompaniesStore();
const notificationStore = useNotificationStore();

const confirmDialog = ref({
  show: false,
  action: null,
  actionLabel: '',
});
const isActionLoading = ref(false);

const getStatusColor = (status) => {
  switch (status) {
    case 'Approved': return 'success';
    case 'Pending': return 'warning';
    case 'Suspended': return 'error';
    case 'Rejected': return 'grey';
    default: return 'info';
  }
};

const confirmAction = (action) => {
  const labels = {
    approve: 'approve',
    reject: 'reject',
    suspend: 'suspend',
    activate: 'activate',
  };
  confirmDialog.value = {
    show: true,
    action: action,
    actionLabel: labels[action],
  };
};

const executeAction = async () => {
  isActionLoading.value = true;
  const action = confirmDialog.value.action;
  try {
    await companiesStore.updateCompanyStatus(props.company.id, action);
    notificationStore.success(`Company has been ${action}d successfully`);
  } catch (e) {
    notificationStore.error('Action failed. Please try again.');
  } finally {
    isActionLoading.value = false;
    confirmDialog.value.show = false;
  }
};
</script>

<style scoped>
.gap-2 { gap: 8px; }
.gap-4 { gap: 16px; }
.shrink-0 { flex-shrink: 0; }
</style>
