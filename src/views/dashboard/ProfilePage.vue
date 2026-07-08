<template>
  <DashboardLayout>
    <BasePageHeader 
      title="My Profile" 
      subtitle="Manage your account details and preferences"
    />
    
    <v-row>
      <v-col cols="12" md="4">
        <BaseCard title="Account Status">
          <div class="d-flex flex-column align-center py-6">
            <div class="avatar-container mb-6">
              <v-avatar size="110" class="profile-avatar" @click="triggerFileUpload" style="cursor: pointer">
                <v-img :src="avatarUrl" />
              </v-avatar>
              <v-file-input
                ref="fileInput"
                type="file"
                accept="image/*"
                style="display: none"
                @change="handleImageUpload"
              />
              <div class="avatar-overlay">
                <v-icon icon="mdi-camera" color="white"></v-icon>
              </div>
            </div>
            <h4 class="text-h5 font-weight-bold">{{ user?.name || 'Admin User' }}</h4>
            <p class="text-body-1 text-medium-emphasis mb-4">{{ user?.email || 'admin@vetlink.com' }}</p>
            <v-chip color="primary" variant="tonal" class="px-4 font-weight-bold">Administrator</v-chip>
          </div>
        </BaseCard>
      </v-col>
      
      <v-col cols="12" md="8">
        <BaseCard title="Personal Information">
          <v-form @submit.prevent="saveChanges" class="profile-form">
            <v-row>
              <v-col cols="12" sm="6" class="mb-2">
                <v-text-field 
                  v-model="formData.first_name"
                  label="First Name"
                  variant="outlined" 
                  density="comfortable" 
                  placeholder="John" 
                  class="premium-input" 
                />
              </v-col>
              <v-col cols="12" sm="6" class="mb-2">
                <v-text-field 
                  v-model="formData.last_name"
                  label="Last Name"
                  variant="outlined" 
                  density="comfortable" 
                  placeholder="Doe" 
                  class="premium-input" 
                />
              </v-col>
              <v-col cols="12" class="mb-2">
                <v-text-field 
                  v-model="formData.email"
                  label="Email Address"
                  type="email"
                  variant="outlined" 
                  density="comfortable" 
                  placeholder="john.doe@company.com" 
                  class="premium-input" 
                />
              </v-col>
              <v-col cols="12" class="mb-2">
                <v-text-field 
                  v-model="formData.phone"
                  label="Phone Number"
                  type="tel"
                  variant="outlined" 
                  density="comfortable" 
                  placeholder="+1 (555) 000-0000" 
                  class="premium-input" 
                />
              </v-col>
            </v-row>
            <div class="d-flex justify-end mt-6">
              <BaseButton 
                type="submit"
                color="primary" 
                size="large" 
                class="px-8"
                :loading="authStore.loading"
              >
                Save Changes
              </BaseButton>
            </div>
          </v-form>
        </BaseCard>
      </v-col>
    </v-row>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import DashboardLayout from '@/layouts/dashboard/DashboardLayout.vue';
import BasePageHeader from '@/components/common/BasePageHeader.vue';
import BaseCard from '@/components/common/BaseCard.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import { useAuthStore } from '@/stores/auth';
import defaultAvatar from '@/assets/avatar-default.svg';

const authStore = useAuthStore();
const user = computed(() => authStore.user);

const fileInput = ref(null);
const profileImage = ref(null);
const imagePreview = ref(null);

const formData = reactive({
  first_name: user.value?.first_name || '',
  last_name: user.value?.last_name || '',
  email: user.value?.email || '',
  phone: user.value?.phone || '',
});

const avatarUrl = computed(() => {
  if (imagePreview.value) return imagePreview.value;
  if (user.value?.avatar) return user.value.avatar;
  return defaultAvatar;
});

const triggerFileUpload = () => {
  fileInput.value.click();
};

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    profileImage.value = file;
    imagePreview.value = URL.createObjectURL(file);
  }
};

const saveChanges = async () => {
  try {
    const profileData = { 
      ...formData,
      avatar: profileImage.value 
    };
    await authStore.updateProfile(profileData);
    // Success notification could be added here via notificationStore
  } catch (error) {
    console.error('Failed to update profile:', error);
  }
};
</script>

<style scoped>
.avatar-container {
  position: relative;
  width: 110px;
  height: 110px;
}

.profile-avatar {
  border: 4px solid rgb(var(--v-theme-surface));
  box-shadow: 0 0 0 3px rgba(var(--v-theme-primary), 0.2), 
              0 8px 24px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.profile-avatar:hover {
  transform: scale(1.05);
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  right: 0;
  background: var(--v-theme-primary);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
  cursor: pointer;
  transition: background 0.3s ease;
}

.avatar-overlay:hover {
  background: var(--v-theme-primary-darken-1);
}

.profile-form {
  padding: 8px 0;
}

.premium-input :deep(.v-field) {
  border-radius: 12px !important;
}
</style>
