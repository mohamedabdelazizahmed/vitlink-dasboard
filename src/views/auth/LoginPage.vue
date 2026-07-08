<template>
  <v-main class="bg-surface-container-low">
    <v-container fluid class="fill-height pa-0">
      <v-row no-gutters class="fill-height">
        <!-- Left Side: Authentication Area -->
        <v-col 
          cols="12" 
          md="5" 
          lg="4" 
          class="d-flex justify-center align-start pa-6 pa-md-12 pa-lg-16"
          style="height: 100vh; overflow-y: auto;"
        >
          <div class="login-content-wrapper w-100 d-flex justify-center">
            <v-card 
              class="login-card ma-auto mt-12 mt-md-16" 
              elevation="8" 
              rounded="28" 
              color="surface"
              variant="elevated"
            >
              <div class="pa-8 pa-md-12">
                <!-- Brand Header -->
                <div class="mb-10">
                  <div class="d-flex align-center mb-2">
                    <v-icon color="primary" size="32" class="mr-2">mdi-stethoscope</v-icon>
                    <span class="text-h5 font-weight-bold text-on-surface">VetLink</span>
                  </div>
                  <p class="text-caption text-medium-emphasis mb-8">Veterinary Management Platform</p>
                  
                  <h1 class="text-h4 font-weight-bold text-on-surface mb-2">Welcome Back</h1>
                  <p class="text-body-medium text-medium-emphasis">Sign in to continue managing your business.</p>
                </div>

                <!-- Error Alert -->
                <v-alert 
                  v-if="authStore.error" 
                  type="error" 
                  variant="tonal" 
                  density="compact" 
                  class="mb-6"
                  closable
                  @click:close="authStore.error = null"
                >
                  {{ authStore.error }}
                </v-alert>

                <v-form ref="form" v-model="isValid" @submit.prevent="handleLogin">
                  <!-- Email Field -->
                  <v-text-field
                    v-model="email"
                    label="Email Address"
                    prepend-inner-icon="mdi-email-outline"
                    variant="outlined"
                    density="comfortable"
                    :rules="emailRules"
                    required
                    type="email"
                    placeholder="name@company.com"
                    rounded="16"
                    color="primary"
                    class="premium-input mb-4"
                    height="56"
                  />
                  
                  <!-- Password Field -->
                  <v-text-field
                    v-model="password"
                    label="Password"
                    prepend-inner-icon="mdi-lock-outline"
                    variant="outlined"
                    density="comfortable"
                    :rules="passwordRules"
                    :type="showPassword ? 'text' : 'password'"
                    append-inner-icon="mdi-eye-outline"
                    @click:append-inner="showPassword = !showPassword"
                    placeholder="••••••••"
                    rounded="16"
                    color="primary"
                    class="premium-input mb-2"
                    height="56"
                  />

                  <!-- Remember Me & Forgot Password Row -->
                  <div class="d-flex align-center justify-space-between mb-8">
                    <v-checkbox
                      v-model="rememberMe"
                      label="Remember me"
                      hide-details
                      density="compact"
                      color="primary"
                      class="remember-me"
                    />
                    <router-link 
                      to="/forgot-password" 
                      class="text-body-2 font-weight-semibold text-primary text-decoration-none hover-underline"
                    >
                      Forgot password?
                    </router-link>
                  </div>

                  <!-- Sign In Button -->
                  <v-btn 
                    type="submit" 
                    block 
                    size="x-large"
                    color="primary"
                    variant="flat"
                    rounded="16"
                    elevation="0"
                    :loading="authStore.loading"
                    class="text-none font-weight-bold login-btn"
                    height="52"
                  >
                    Sign In
                  </v-btn>
                </v-form>

                <!-- Divider -->
                <div class="d-flex align-center my-8">
                  <v-divider />
                  <span class="mx-4 text-caption text-medium-emphasis font-weight-medium">OR</span>
                  <v-divider />
                </div>

                <!-- Social Login -->
                <v-btn 
                  block 
                  size="x-large"
                  variant="outlined"
                  rounded="16"
                  class="text-none font-weight-medium google-btn"
                  height="52"
                >
                  <v-img 
                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
                    width="20" 
                    height="20" 
                    class="mr-3"
                  />
                  Continue with Google
                </v-btn>

                <!-- Footer -->
                <div class="text-center mt-10">
                  <p class="text-body-medium text-medium-emphasis">
                    Need an account? 
                    <router-link to="/register" class="text-primary font-weight-bold text-decoration-none hover-underline">
                      Create Account
                    </router-link>
                  </p>
                </div>
              </div>
            </v-card>
          </div>
        </v-col>

        <!-- Right Side: Immersive Hero Image -->
        <v-col 
          cols="12" 
          md="7" 
          lg="8" 
          class="d-none d-md-flex relative overflow-hidden hero-section"
        >
          <v-img
            src="https://images.unsplash.com/photo-1584132967334-106a89a9d75e?q=80&w=2070&auto=format&fit=crop"
            cover
            class="fill-height hero-image"
          >
            <!-- Overlay -->
            <div class="d-flex flex-column justify-end align-start fill-height pa-12 gradient-overlay">
              <div class="hero-text-content">
                <h2 class="text-h3 font-weight-bold text-white mb-4">Modern Veterinary Management</h2>
                <p class="text-h6 text-white-opacity">Manage clinics, appointments, inventory and customers from one dashboard.</p>
              </div>
            </div>
          </v-img>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const rememberMe = ref(false);
const showPassword = ref(false);
const isValid = ref(false);

const emailRules = [
  v => !!v || 'Email is required',
  v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
];
const passwordRules = [
  v => !!v || 'Password is required',
];

const handleLogin = async () => {
  if (!isValid.value) return;

  try {
    await authStore.login({ 
      email: email.value, 
      password: password.value,
      remember: rememberMe.value 
    });
    router.push('/dashboard');
  } catch (err) {
    // Error is handled by authStore.error
  }
};
</script>

<style scoped>
/* Layout & Container */
.login-content-wrapper {
  max-width: 600px;
  animation: fadeSlideUp 0.4s cubic-bezier(0.2, 0, 0, 1);
}

.login-card {
  width: 100%;
  max-width: 560px;
  transition: transform 0.25s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.25s cubic-bezier(0.2, 0, 0, 1);
}

.login-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.1) !important;
}

/* Hero Section */
.hero-section {
  border-top-left-radius: 40px;
  border-bottom-left-radius: 40px;
  z-index: 1;
}

.hero-image {
  transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1);
}

.hero-section:hover .hero-image {
  transform: scale(1.03);
}

.gradient-overlay {
  background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
}

.text-white-opacity {
  color: rgba(255, 255, 255, 0.85);
}

/* Premium Inputs */
.premium-input :deep(.v-field) {
  transition: all 0.2s ease;
  background-color: rgb(var(--v-theme-surface)) !important;
  height: 56px !important;
}

.premium-input :deep(.v-field--focused) {
  box-shadow: 0 0 0 2px rgba(var(--v-theme-primary), 0.1) !important;
}

/* Buttons */
.login-btn {
  transition: all 0.2s ease;
}

.google-btn {
  transition: all 0.2s ease;
  border-color: rgba(var(--v-theme-on-surface), 0.12) !important;
}

.google-btn:hover {
  background-color: rgba(var(--v-theme-on-surface), 0.04) !important;
}

/* Utility Classes */
.hover-underline {
  position: relative;
  transition: color 0.2s ease;
}

.hover-underline::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 1px;
  bottom: -2px;
  left: 0;
  background-color: currentColor;
  transition: transform 0.2s ease;
  transform: scaleX(0);
  transform-origin: left;
}

.hover-underline:hover::after {
  transform: scaleX(1);
}

.remember-me :deep(.v-selection-control) {
  border-radius: 6px;
}

/* Animations */
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Adjustments */
@media (max-width: 960px) {
  .hero-section {
    border-radius: 0;
  }
}
</style>
