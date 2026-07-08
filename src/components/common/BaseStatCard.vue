<template>
  <v-card 
    variant="flat" 
    color="surface-container" 
    class="base-stat-card" 
    rounded="24"
    elevation="1"
  >
    <div class="d-flex align-center justify-space-between pa-6">
      <div class="d-flex flex-column">
        <span class="text-caption font-weight-medium text-medium-emphasis mb-1">
          {{ label }}
        </span>
        <div class="text-h4 font-weight-bold mb-1">
          {{ value }}
        </div>
        <div v-if="trend" class="d-flex align-center text-caption" :class="trendValue >= 0 ? 'text-success' : 'text-error'">
          <v-icon size="14" class="mr-1">{{ trendValue >= 0 ? 'mdi-trending-up' : 'mdi-trending-down' }}</v-icon>
          {{ trend }}
        </div>
      </div>
      <v-avatar 
        size="56" 
        :color="accentColor || 'primary'" 
        variant="tonal" 
        rounded="lg"
      >
        <v-icon size="28">{{ icon }}</v-icon>
      </v-avatar>
    </div>
  </v-card>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  icon: {
    type: String,
    default: 'mdi-circle',
  },
  accentColor: {
    type: String,
    default: 'primary',
  },
  trend: {
    type: String,
    default: '',
  },
});

const trendValue = computed(() => {
  if (!props.trend) return 0;
  return parseFloat(props.trend.replace(/[+%]/g, '')) || 0;
});
</script>

<style scoped>
.base-stat-card {
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.base-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
  elevation: 3;
}
</style>
