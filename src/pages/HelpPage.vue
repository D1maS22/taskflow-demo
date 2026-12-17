<script setup>
import AppTabbar from '../components/AppTabbar.vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import '../css/task-components.css';
import '../css/task-list.css';
</script>

<template>
  <f7-page name="help" class="tf3-page">
    <f7-navbar title="Довідка" back-link="Назад">
      <f7-nav-right>
        <ThemeToggle />
      </f7-nav-right>
    </f7-navbar>

    <div class="tf3-container">
      <section class="tf3-hero">
        <div class="tf3-eyebrow">TASKFLOW / HELP</div>
        <h1>Правила використання TaskFlow</h1>
        <p>Коротка інструкція з керування завданнями, проєктами та оформленням.</p>
      </section>

      <section class="tf5-panel">
        <h2>1. Панель керування («Головна»)</h2>
        <p class="tf-about-muted">
          Показує загальну статистику завдань, зведення прогресу за кожним проєктом у відсотках
          та три найпріоритетніші невиконані завдання. Зміна статусу чи пріоритету миттєво
          синхронізується з іншими вкладками через Pinia.
        </p>
      </section>

      <section class="tf5-panel">
        <h2>2. Проєкти та завдання («Мої завдання»)</h2>
        <p class="tf-about-muted">
          Створюйте власні проєкти (3–40 символів, без дублікатів), додавайте й редагуйте
          завдання з прив’язкою до проєкту, видаляйте записи з підтвердженням, шукайте за назвою
          й описом, комбінуйте фільтри та перемикайте режими сортування.
        </p>
      </section>

      <section class="tf5-panel">
        <h2>3. Темна та світла теми</h2>
        <p class="tf-about-muted">
          Кнопка у верхньому правому куті будь-якого екрана та перемикач у розділі «Про застосунок»
          миттєво змінюють кольорову тему всього інтерфейсу TaskFlow.
        </p>
      </section>
    </div>

    <AppTabbar active="about" />
  </f7-page>
</template>
