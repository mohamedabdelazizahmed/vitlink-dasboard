<template>
  <v-card 
    :variant="variant" 
    :color="color"
    class="base-card" 
    rounded="24"
    :elevation="elevation"
  >
    <slot name="prepend">
      <div v-if="title" class="card-header">
        <div class="header-title">
          <h2 class="text-title-large font-weight-bold text-on-surface">{{ title }}</h2>
        </div>
        <div class="header-action">
          <slot name="action"></slot>
        </div>
      </div>
    </slot>
    
    <v-card-text class="card-content">
      <slot />
    </v-card-text>
    
    <v-divider v-if="$slots.append" class="card-divider" />
    <v-card-actions v-if="$slots.append" class="card-actions">
      <slot name="append"></slot>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'elevated',
  },
  color: {
    type: String,
    default: 'surface-container',
  },
  elevation: {
    type: [String, Number],
    default: 1,
  },
  customClass: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.base-card {
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.base-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 24px 0 24px;
}

.card-content {
  padding: 24px !important;
}

.card-divider {
  opacity: 0.6;
}

.card-actions {
  padding: 12px 24px !important;
}
</style>
