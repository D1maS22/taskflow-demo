import { defineStore } from 'pinia';
import { useTasksStore } from './tasks';

// Окреме сховище для каталогу проєктів.
// Сховище лише в оперативній пам'яті: IndexedDB буде в наступній роботі (2-10).
export const useProjectsStore = defineStore('projects', {
  state: () => ({
    projects: [
      { id: 'general', title: 'Загальні' },
      { id: 'study', title: 'Навчання' },
      { id: 'personal', title: 'Особисті' },
    ],
    nextProjectId: 1,
  }),

  getters: {
    projectCount: (state) => state.projects.length,
    projectTitle: (state) => (id) =>
      state.projects.find((project) => project.id === id)?.title ?? 'Загальні',
    projectStats: (state) => {
      const taskStore = useTasksStore();
      return state.projects.map((project) => {
        const list = taskStore.tasks.filter((task) => task.projectId === project.id);
        const total = list.length;
        const completed = list.filter((task) => task.status === 'done').length;
        const pending = total - completed;
        const percent = total ? Math.round((completed / total) * 100) : 0;
        return {
          ...project,
          taskCount: total,
          completedCount: completed,
          pendingCount: pending,
          completionPercent: percent,
        };
      });
    },
  },

  actions: {
    addProject(rawTitle) {
      const title = String(rawTitle ?? '').trim();
      if (title.length < 3 || title.length > 40) return null;

      const duplicate = this.projects.some(
        (project) =>
          project.title.toLocaleLowerCase('uk-UA') === title.toLocaleLowerCase('uk-UA')
      );
      if (duplicate) return null;

      const project = { id: 'project-' + this.nextProjectId, title };
      this.nextProjectId += 1;
      this.projects.push(project);
      return project;
    },
  },
});
