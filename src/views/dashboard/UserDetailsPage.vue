<template>
  <DashboardLayout>
    <BasePageHeader 
      :title="user?.name || 'User Details'" 
      subtitle="Manage user profile and access"
    />

    <!-- Action Toolbar -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card variant="flat" color="surface-variant" rounded="xl" class="pa-4">
          <div class="d-flex flex-column flex-sm-row align-center justify-space-between gap-4">
            <div class="d-flex align-center gap-3">
              <v-chip 
                :color="getStatusColor(user?.status)" 
                size="small" 
                variant="tonal" 
                class="font-weight-bold text-none"
              >
                {{ user?.status }}
              </v-chip>
              <span class="text-body-2 text-medium-emphasis">
                User ID: #{{ user?.id }}
              </span>
            </div>

            <div class="d-flex gap-2">
              <v-btn 
                v-if="user?.status === 'Suspended'" 
                color="success" 
                variant="elevated" 
                prepend-icon="mdi-play" 
                size="small" 
                rounded="lg" 
                @click="confirmAction('activate')"
              >
                Activate
              </v-btn>
              <v-btn 
                v-if="user?.status === 'Active'" 
                color="warning" 
                variant="outlined" 
                prepend-icon="mdi-pause-circle" 
                size="small" 
                rounded="lg" 
                @click="confirmAction('suspend')"
              >
                Suspend
              </v-btn>
            </div>
          </div>
        </v-card>
      </v-row>

      <!-- Detail Tabs -->
      <v-card variant="flat" color="surface" rounded="xl" border>
        <v-tabs v-model="activeTab" color="primary" align-tabs="start" class="px-4">
          <v-tab value="profile">Profile</v-tab>
          <v-tab value="company">Company</v-tab>
          <v-tab value="activity">Activity</v-tab>
        </v-tabs>

        <v-card-text class="pa-6">
          <v-tabs-window v-model="activeTab">
            <!-- Profile Tab -->
            <v-tabs-window-item value="profile">
              <v-row>
                <v-col cols="12" md="6">
                  <div class="mb-6">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">Full Name</div>
                    <div class="text-body-1">{{ user?.name }}</div>
                  </div>
                  <div class="mb-6">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">Email Address</div>
                    <div class="text-body-1">{{ user?.email }}</div>
                  </div>
                </v-col>
                <v-col cols="12" md="6">
                  <div class="mb-6">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">Role</div>
                    <div class="text-body-1">{{ user?.role }}</div>
                  </div>
                  <div class="mb-6">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">Joined Date</div>
                    <div class="text-body-1">{{ user?.joined_at }}</div>
                  </div>
                </v-col>
              </v-row>
            </v-tabs-window-item>

            <!-- Company Tab -->
            <v-tabs-window-item value="company">
              <v-row>
                <v-col cols="12" md="6">
                  <div class="mb-6">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">Company Name</div>
                    <div class="text-body-1">{{ user?.company?.name || 'N/A' }}</div>
                  </div>
                </v-col>
                <v-col cols="12" md="6">
                  <div class="mb-6">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">Company Status</div>
                    <div class="text-body-1">{{ user?.company?.status || 'N/A' }}</div>
                  </div>
                </v-col>
              </v-row>
            </v-tabs-window-item>

            <!-- Activity Tab -->
            <v-tabs-window-item value="activity">
              <v-timeline side="end" align="start" density="compact">
                <v-timeline-item 
                  v-for="log in activityLogs" 
                  :key="log.id" 
                  :dot-color="log.color"
                >
                  <div class="text-caption text-medium-emphasis mb-1">{{ log.timestamp }}</div>
                  <div class="text-body-2 font-weight-bold">{{ log.action }}</div>
                  <div class="text-caption text-medium-emphasis">{{ log.details }}</div>
                </v-timeline-item>
              </v-timeline>
            </v-tabs-window-item>
          </v-tabs-window>
        </v-card-text>
      </v-card>
    </v-row>

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmDialog.show" max-width="400">
      <v-card rounded="xl">
        <v-card-title class="pa-6 text-h6">
          Confirm Action
        </v-card-title>
        <v-card-text class="px-6 pb-4 text-body-1 text-medium-emphasis">
          Are you sure you want to {{ confirmDialog.actionLabel }} this user?
        </v-card-text>
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn variant="text" @click="confirmDialog.show = false">Cancel</v-btn>
          <v-btn 
            color="primary" 
            variant="elevated" 
            rounded="lg" 
            @click="executeAction"
          >
            Confirm
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useNotificationStore } from '@/stores/notification';
import DashboardLayout from '@/layouts/dashboard/DashboardLayout.vue';
import BasePageHeader from '@/components/common/BasePageHeader.vue';
import { useUsersStore } from '@/stores/users';

const route = useRoute();
const notificationStore = useNotificationStore();
const usersStore = useUsersStore();

const activeTab = ref('profile');
const userId = route.params.id;

const user = computed(() => usersStore.userDetails);

const activityLogs = ref([
  { id: 1, action: 'User Registered', details: 'User account created', timestamp: '2024-01-12 10:00', color: 'info' },
  { id: 2, action: 'Logged In', details: 'User signed in', timestamp: '2024-01-13 14:20', color: 'primary' },
]);

const confirmDialog = ref({
  show: false,
  action: null,
  actionLabel: '',
});

const getStatusColor = (status) => {
  switch (status) {
    case 'Active': return 'success';
    case 'Suspended': return 'error';
    default: return 'info';
  }
};

const confirmAction = (action) => {
  confirmDialog.value = {
    show: true,
    action: action,
    actionLabel: action,
  };
};

const executeAction = async () => {
  const action = confirmDialog.value.action;
  try {
    await usersStore.updateUserStatus(userId, action);
    notificationStore.success(`User has been ${action}d successfully`);
  } catch (e) {
    notificationStore.error('Action failed. Please try again.');
  } finally {
    confirmDialog.value.show = false;
  }
};

onMounted(async () => {
  await usersStore.fetchUserById(userId);
});
</script>

<style scoped>
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.gap-4 { gap: 16px; }
</style>
