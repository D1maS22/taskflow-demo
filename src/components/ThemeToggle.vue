<script setup>
import { storeToRefs } from 'pinia';
import { useThemeStore } from '../store/theme';

const themeStore = useThemeStore();
const { isLight } = storeToRefs(themeStore);
</script>

<template>
  <button
    type="button"
    class="tf-theme-btn"
    :aria-label="isLight ? 'Увімкнути темну тему' : 'Увімкнути світлу тему'"
    :title="isLight ? 'Увімкнути темну тему' : 'Увімкнути світлу тему'"
    @click="themeStore.toggleTheme"
  >
    <f7-icon :f7="isLight ? 'moon_fill' : 'sun_max_fill'" />
    <span>{{ isLight ? 'Темна' : 'Світла' }}</span>
  </button>
</template>
