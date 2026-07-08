<template>
  <v-btn
    :color="color"
    :variant="variant"
    :loading="loading"
    :disabled="disabled"
    :ripple="ripple"
    class="base-btn text-none font-weight-semibold"
    @click="$emit('click')"
  >
    <slot name="loader">
      <slot />
    </slot>
  </v-btn>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: 'primary',
  },
  variant: {
    type: String,
    default: 'elevated',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  ripple: {
    type: Boolean,
    default: true,
  },
});

defineEmits(['click']);
</script>

<style scoped>
.base-btn {
  border-radius: 12px !important;
  letter-spacing: 0.02em;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
  text-transform: none !important;
}

.base-btn:focus-visible {
  outline: 3px solid rgb(var(--v-theme-primary)) !important;
  outline-offset: 2px !important;
  box-shadow: 0 0 0 4px rgba(var(--v-theme-primary), 0.2) !important;
}

.base-btn:not(.v-btn--disabled):hover {
  filter: brightness(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
}

.base-btn:not(.v-btn--disabled):active {
  filter: brightness(0.95);
}
</style>
