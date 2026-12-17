<template>
  <f7-page name="help">
    <f7-navbar title="Довідка" back-link="Назад" />

    <div class="app-content">
      <div class="page-heading">
        <h1>Правила використання TaskFlow</h1>
        <p>Коротка інструкція з навігації у застосунку</p>
      </div>

      <div class="info-card">
        <h3>1. Головна сторінка</h3>
        <p>
          Відображає зведену статистику за завданнями (усього, виконано, очікує виконання)
          та три останні записи.
        </p>
      </div>

      <div class="info-card">
        <h3>2. Розділ «Завдання»</h3>
        <p>
          Містить повний перелік поточних завдань із детальним описом і статусом виконання.
        </p>
      </div>

      <div class="info-card">
        <h3>3. Нижня панель навігації</h3>
        <p>
          Дозволяє миттєво перемикатися між розділами «Головна», «Завдання» та «Про застосунок»
          із підсвічуванням активної вкладки.
        </p>
      </div>
    </div>

    <AppTabbar active="about" />
  </f7-page>
</template>

<script setup>
import AppTabbar from '../components/AppTabbar.vue';
</script>
