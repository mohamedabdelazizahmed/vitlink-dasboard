<template>
  <v-app>
    <v-main class="auth-wrapper">
      <v-container fluid class="fill-height">
        <v-row justify="center" align="center" class="fill-height">
          <v-col cols="12" sm="8" md="6" lg="5" class="pa-6">
            <div class="auth-card-container">
              <slot />
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.auth-wrapper {
  background: radial-gradient(circle at top left, rgba(var(--v-theme-primary), 0.05), transparent),
              radial-gradient(circle at bottom right, rgba(var(--v-theme-secondary), 0.05), transparent),
              rgb(var(--v-theme-background)) !important;
  transition: background 0.3s ease;
}

.auth-card-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
}
</style>
