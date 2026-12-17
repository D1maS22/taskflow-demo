<script setup>
import { storeToRefs } from 'pinia';
import AppTabbar from '../components/AppTabbar.vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import { useThemeStore } from '../store/theme';
import { useTasksStore } from '../store/tasks';
import { useProjectsStore } from '../store/projects';
import '../css/task-components.css';
import '../css/task-list.css';

const themeStore = useThemeStore();
const taskStore = useTasksStore();
const projectStore = useProjectsStore();

const { isLight, label: themeLabel } = storeToRefs(themeStore);
const { totalTasks, completedTasks } = storeToRefs(taskStore);
const { projectCount } = storeToRefs(projectStore);
</script>

<template>
  <f7-page name="about" class="tf3-page">
    <f7-navbar title="Про застосунок">
      <f7-nav-right>
        <ThemeToggle />
      </f7-nav-right>
    </f7-navbar>

    <div class="tf3-container">
      <section class="tf3-hero">
        <div class="tf3-eyebrow">TASKFLOW / ABOUT</div>
        <h1>Про TaskFlow</h1>
        <p>
          Кросплатформовий прогресивний вебзастосунок (PWA) для організації завдань,
          проєктів, пріоритетів та відстеження прогресу виконання.
        </p>
      </section>

      <section class="tf5-panel">
        <h2>Оформлення інтерфейсу</h2>
        <div class="tf-about-row">
          <div>
            <strong>Поточна тема: {{ themeLabel }}</strong>
            <p class="tf-about-muted">
              Єдине налаштування кольорової схеми для всіх сторінок через сховище Pinia.
            </p>
          </div>
          <div class="tf5-actions">
            <button
              type="button"
              class="tf5-btn"
              :class="{ 'tf5-btn--primary': !isLight }"
              @click="themeStore.setTheme('dark')"
            >
              Темна
            </button>
            <button
              type="button"
              class="tf5-btn"
              :class="{ 'tf5-btn--primary': isLight }"
              @click="themeStore.setTheme('light')"
            >
              Світла
            </button>
          </div>
        </div>
      </section>

      <section class="tf5-panel">
        <h2>Технологічний стек</h2>
        <div class="tf6-project-list">
          <span class="tf6-project-pill">Vue 3 (Composition API)</span>
          <span class="tf6-project-pill">Framework7</span>
          <span class="tf6-project-pill">Pinia</span>
          <span class="tf6-project-pill">Vite</span>
          <span class="tf6-project-pill">PWA / Workbox</span>
          <span class="tf6-project-pill">Cloudflare Workers</span>
        </div>
        <p class="tf-about-muted">
          Поточний стан у пам’яті: завдань — {{ totalTasks }} (виконано {{ completedTasks }}),
          проєктів — {{ projectCount }}. Версія 2.0 (Pinia).
        </p>
      </section>

      <section class="tf5-panel">
        <h2>Довідка та навігація</h2>
        <p class="tf-about-muted">
          Ознайомтеся з короткими правилами роботи із проєктами, фільтрами, сортуванням і темами.
        </p>
        <div class="tf5-actions" style="margin-top: 14px">
          <f7-button outline href="/help/">Відкрити довідку</f7-button>
          <f7-button fill href="/tasks/">Перейти до завдань</f7-button>
        </div>
      </section>
    </div>

    <AppTabbar active="about" />
  </f7-page>
</template>
