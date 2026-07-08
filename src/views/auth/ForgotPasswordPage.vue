<template>
  <AuthLayout>
    <BaseCard title="Forgot Password">
      <div class="text-body-1 text-medium-emphasis mb-6">
        Enter your email address and we'll send you a link to reset your password.
      </div>
      
      <v-form @submit.prevent="handleRequest">
        <v-text-field
          label="Email Address"
          prepend-inner-icon="mdi-email-outline"
          variant="outlined"
          density="comfortable"
        />
        
        <BaseButton block @click="handleRequest">
          Send Reset Link
        </BaseButton>
        
        <div class="text-center mt-6">
          <router-link to="/login" class="text-primary text-decoration-none font-weight-medium">
            Back to Login
          </router-link>
        </div>
      </v-form>
    </BaseCard>
  </AuthLayout>
</template>

<script setup>
import AuthLayout from '@/layouts/auth/AuthLayout.vue';
import BaseCard from '@/components/common/BaseCard.vue';
import BaseButton from '@/components/common/BaseButton.vue';

const handleRequest = () => {
  alert('Request sent!');
};
</script>
