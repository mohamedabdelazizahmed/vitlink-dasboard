<template>
  <v-btn
    icon
    variant="tonal"
    color="primary"
    @click="toggleTheme"
    class="theme-switcher-btn"
  >
    <v-icon>{{ theme === 'light' ? 'mdi-weather-night' : 'mdi-weather-sunny' }}</v-icon>
  </v-btn>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useTheme } from 'vuetify';

const theme = useTheme();
const currentTheme = ref(theme.global.name.value);

onMounted(() => {
  currentTheme.value = theme.global.name.value;
});

const toggleTheme = () => {
  const newTheme = currentTheme.value === 'light' ? 'dark' : 'light';
  theme.global.name.value = newTheme;
  localStorage.setItem('theme', newTheme);
  currentTheme.value = newTheme;
};
</script>

<style scoped>
.theme-switcher-btn {
  border-radius: 12px;
  transition: all 0.3s ease;
}
</style>
