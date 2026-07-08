<template>
  <AuthLayout>
    <BaseCard title="Reset Password">
      <div class="text-body-1 text-medium-emphasis mb-6">
        Please enter your new password below.
      </div>
      
      <v-form @submit.prevent="handleReset">
        <v-text-field
          label="New Password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          density="comfortable"
          type="password"
        />
        
        <v-text-field
          label="Confirm New Password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          density="comfortable"
          type="password"
        />
        
        <BaseButton block @click="handleReset">
          Update Password
        </BaseButton>
      </v-form>
    </BaseCard>
  </AuthLayout>
</template>

<script setup>
import AuthLayout from '@/layouts/auth/AuthLayout.vue';
import BaseCard from '@/components/common/BaseCard.vue';
import BaseButton from '@/components/common/BaseButton.vue';

const handleReset = () => {
  alert('Password updated!');
};
</script>
