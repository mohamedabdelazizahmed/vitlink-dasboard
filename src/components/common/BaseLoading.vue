<template>
  <div class="loading-overlay d-flex flex-column align-center justify-center">
    <v-progress-circular
      indeterminate
      color="primary"
      size="48"
      width="4"
    />
    <p v-if="message" class="mt-4 text-body-1 font-weight-medium">{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Loading...',
  },
});
</script>

<style scoped>
.loading-overlay {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
