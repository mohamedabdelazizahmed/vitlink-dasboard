<template>
  <div class="page-header d-flex align-center justify-space-between mb-8">
    <div class="header-text">
      <div class="d-flex align-center gap-2 mb-1">
        <h1 class="text-h4 font-weight-bold text-on-surface">{{ title }}</h1>
        <v-chip v-if="badge" size="small" color="primary" variant="tonal" class="ml-2">{{ badge }}</v-chip>
      </div>
      <div class="d-flex align-center gap-x-2">
        <p v-if="subtitle" class="text-body-large text-medium-emphasis mb-0">{{ subtitle }}</p>
        <span v-if="date" class="text-body-medium text-disabled mx-2">•</span>
        <span v-if="date" class="text-body-medium text-disabled">{{ date }}</span>
      </div>
    </div>
    <div class="header-actions">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  date: {
    type: String,
    default: '',
  },
  badge: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.page-header {
  padding: 8px 0;
}

.header-text {
  line-height: 1.4;
}

.gap-x-2 {
  gap: 8px;
}

.header-actions {
  display: flex;
  gap: 12px;
}
</style>
