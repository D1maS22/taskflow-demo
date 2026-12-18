<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../services/secureApi.js';
import { useAuthStore } from '../stores/auth.js';

const auth = useAuthStore();
const kind = ref('tasks');
const rows = ref([]);
const projects = ref([]);
const editing = ref(null);
const title = ref('');
const status = ref('todo');
const priority = ref('medium');
const description = ref('');
const projectId = ref(null);
const error = ref('');
const busy = ref(false);

function reset() {
  editing.value = null;
  title.value = '';
  description.value = '';
  status.value = 'todo';
  priority.value = 'medium';
  projectId.value = null;
}

async function load() {
  projects.value = await api('/projects');
  rows.value = kind.value === 'projects' ? projects.value : await api('/tasks');
}

async function run(action) {
  if (busy.value) return;
  busy.value = true;
  error.value = '';
  try {
    await action();
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}

function edit(row) {
  editing.value = row.id;
  title.value = row.title ?? row.name;
  description.value = row.description ?? '';
  status.value = row.status ?? 'todo';
  priority.value = row.priority ?? 'medium';
  projectId.value = row.project_id ?? null;
}

function save() {
  return run(async () => {
    const data =
      kind.value === 'projects'
        ? { name: title.value }
        : {
            title: title.value,
            description: description.value,
            status: status.value,
            priority: priority.value,
            project_id: projectId.value,
          };
    const base = '/' + kind.value;
    await api(
      editing.value === null ? base : base + '/' + editing.value,
      editing.value === null ? 'POST' : 'PUT',
      data
    );
    reset();
    await load();
  });
}

function remove(id) {
  return run(async () => {
    await api('/' + kind.value + '/' + id, 'DELETE');
    reset();
    await load();
  });
}

onMounted(() => run(load));
</script>

<template>
  <div class="ws-wrap">
    <f7-block strong inset>
      <div class="ws-top">
        <strong>Обліковий запис: {{ auth.user.email }}</strong>
        <f7-button outline small :disabled="busy" @click="run(() => auth.logout())">
          Вийти
        </f7-button>
      </div>

      <p>
        <label>
          Розділ
          <select v-model="kind" :disabled="busy" @change="reset(); run(load)">
            <option value="tasks">Завдання</option>
            <option value="projects">Проєкти</option>
          </select>
        </label>
      </p>

      <form @submit.prevent="save">
        <fieldset :disabled="busy" class="ws-fieldset">
          <p>
            <label>
              Назва
              <input v-model="title" required maxlength="120" />
            </label>
          </p>

          <template v-if="kind === 'tasks'">
            <p>
              <label>
                Опис
                <textarea v-model="description" maxlength="2000" rows="2"></textarea>
              </label>
            </p>
            <div class="ws-row">
              <label>
                Статус
                <select v-model="status">
                  <option value="todo">Нове</option>
                  <option value="in_progress">У процесі</option>
                  <option value="done">Виконано</option>
                </select>
              </label>
              <label>
                Пріоритет
                <select v-model="priority">
                  <option value="low">Низький</option>
                  <option value="medium">Середній</option>
                  <option value="high">Високий</option>
                </select>
              </label>
              <label>
                Проєкт
                <select v-model="projectId">
                  <option :value="null">Без проєкту</option>
                  <option v-for="p in projects" :key="p.id" :value="p.id">
                    {{ p.name }}
                  </option>
                </select>
              </label>
            </div>
          </template>

          <div class="ws-actions">
            <button class="button button-fill" type="submit">
              {{ editing === null ? 'Створити' : 'Зберегти' }}
            </button>
            <button class="button button-outline" type="button" @click="reset">
              Скасувати
            </button>
          </div>
        </fieldset>
      </form>

      <p v-if="error" role="alert" class="ws-error">{{ error }}</p>
      <p v-if="!rows.length" class="ws-empty">Немає записів</p>
    </f7-block>

    <f7-list strong inset dividers-ios>
      <f7-list-item
        v-for="row in rows"
        :key="row.id"
        :title="row.title ?? row.name"
        :footer="
          kind === 'tasks'
            ? (row.status + ' · ' + row.priority + (row.description ? ' — ' + row.description : ''))
            : 'ID проєкту: ' + row.id
        "
      >
        <template #after>
          <div class="ws-item-btns">
            <f7-button small outline :disabled="busy" @click="edit(row)">Ред.</f7-button>
            <f7-button small color="red" outline :disabled="busy" @click="remove(row.id)">
              Вид.
            </f7-button>
          </div>
        </template>
      </f7-list-item>
    </f7-list>
  </div>
</template>

<style scoped>
.ws-wrap {
  max-width: 780px;
  margin: 0 auto;
}
.ws-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.ws-fieldset {
  border: 0;
  padding: 0;
  margin: 0;
}
input,
textarea,
select {
  display: block;
  width: 100%;
  border: 1px solid #94a3b8;
  padding: 8px 10px;
  margin-top: 4px;
  border-radius: 6px;
  box-sizing: border-box;
  background: #fff;
  color: #0f172a;
}
.ws-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}
.ws-actions,
.ws-item-btns {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.ws-item-btns {
  margin-top: 0;
}
.ws-error {
  color: #dc2626;
  font-weight: 600;
}
.ws-empty {
  color: #64748b;
}
</style>
