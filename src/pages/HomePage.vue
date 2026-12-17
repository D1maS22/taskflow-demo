<script setup>
import { storeToRefs } from 'pinia';
import AppTabbar from '../components/AppTabbar.vue';
import TaskCard from '../components/TaskCard.vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import { useTasksStore } from '../store/tasks';
import { useProjectsStore } from '../store/projects';
import '../css/task-components.css';
import '../css/task-list.css';

const taskStore = useTasksStore();
const projectStore = useProjectsStore();

const { totalTasks, completedTasks, progressTasks, activeTasks } = storeToRefs(taskStore);
const { projectCount, projectStats } = storeToRefs(projectStore);

function projectTitleFor(task) {
  return projectStore.projectTitle(task.projectId);
}
</script>

<template>
  <f7-page name="home" class="tf3-page">
    <f7-navbar title="TaskFlow">
      <f7-nav-right>
        <ThemeToggle />
      </f7-nav-right>
    </f7-navbar>

    <div class="tf3-container">
      <section class="tf3-hero">
        <div class="tf3-eyebrow">TASKFLOW / DASHBOARD</div>
        <h1>Панель керування</h1>
        <p>Контролюйте виконання завдань і пріоритети. Проєктів: {{ projectCount }}.</p>
      </section>

      <section class="tf3-stat-grid tf6-stat-grid">
        <div class="tf3-stat">
          <span class="tf3-stat-label">Усього завдань</span>
          <strong>{{ totalTasks }}</strong>
        </div>
        <div class="tf3-stat">
          <span class="tf3-stat-label">У роботі</span>
          <strong>{{ progressTasks }}</strong>
        </div>
        <div class="tf3-stat">
          <span class="tf3-stat-label">Виконано</span>
          <strong>{{ completedTasks }}</strong>
        </div>
      </section>

      <section class="tf5-panel tf6-overview-panel" aria-label="Стан проєктів">
        <div class="tf3-section-heading">
          <div>
            <div class="tf3-eyebrow">PROJECTS OVERVIEW</div>
            <h2>Прогрес за проєктами</h2>
          </div>
          <f7-button href="/tasks/" outline small>Керувати проєктами</f7-button>
        </div>
        <div class="tf6-project-cards">
          <div v-for="project in projectStats" :key="project.id" class="tf6-project-card">
            <div class="tf6-project-card-top">
              <strong>{{ project.title }}</strong>
              <span class="tf6-project-percent">{{ project.completionPercent }}%</span>
            </div>
            <div class="tf6-project-meta">
              Невиконаних: {{ project.pendingCount }} · Усього: {{ project.taskCount }}
            </div>
            <div class="tf6-progress-bar">
              <div
                class="tf6-progress-fill"
                :style="{ width: project.completionPercent + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </section>

      <section class="tf3-section">
        <div class="tf3-section-heading">
          <div>
            <div class="tf3-eyebrow">PRIORITY TASKS</div>
            <h2>Актуальні завдання</h2>
          </div>
          <f7-button href="/tasks/" outline small>Переглянути всі</f7-button>
        </div>

        <div v-if="activeTasks.length" class="tf3-task-grid">
          <TaskCard
            v-for="task in activeTasks"
            :key="task.id"
            :task="task"
            :project-title="projectTitleFor(task)"
            :show-management-actions="false"
            @status-change="taskStore.setTaskStatus"
            @priority-change="taskStore.setTaskPriority"
          />
        </div>
        <div v-else class="tf3-empty">Наразі всі завдання виконані.</div>
      </section>
    </div>

    <AppTabbar active="home" />
  </f7-page>
</template>
