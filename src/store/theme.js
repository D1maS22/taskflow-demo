import { defineStore } from 'pinia';

export const useThemeStore = defineStore('theme', {
  state: () => ({
    mode: 'dark', // 'dark' | 'light'
  }),

  getters: {
    isLight: (state) => state.mode === 'light',
    label: (state) => (state.mode === 'light' ? 'Світла тема' : 'Темна тема'),
  },

  actions: {
    applyTheme() {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('tf-theme-light', this.mode === 'light');
      }
    },

    setTheme(mode) {
      if (mode !== 'dark' && mode !== 'light') return;
      this.mode = mode;
      this.applyTheme();
    },

    toggleTheme() {
      this.mode = this.mode === 'dark' ? 'light' : 'dark';
      this.applyTheme();
    },
  },
});
