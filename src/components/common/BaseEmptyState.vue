<template>
  <div class="empty-state d-flex flex-column align-center justify-center py-12 text-center">
    <v-icon :icon="icon" size="80" color="grey-lighten-1" class="mb-4" />
    <h3 class="text-h5 font-weight-bold mb-2">{{ title }}</h3>
    <p class="text-body-1 text-medium-emphasis mb-6">{{ description }}</p>
    <slot name="action"></slot>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'No data available',
  },
  description: {
    type: String,
    default: 'It looks like there is nothing to show here yet.',
  },
  icon: {
    type: String,
    default: 'mdi-folder-open-outline',
  },
});
</script>

<style scoped>
.empty-state {
  min-height: 400px;
}
</style>
