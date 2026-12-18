// taskflow/src/services/taskflowApi.js
// Окремий клієнт HTTP API з підтримкою таймауту через AbortController.
// Pinia та IndexedDB поки не змінюємо.

const API_BASE_URL =
  import.meta.env.VITE_TASKFLOW_API_URL || 'http://localhost:8787';

async function apiRequest(path, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(API_BASE_URL + path, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch (err) {
    if (err.name === 'AbortError') {
      const timeoutError = new Error('Перевищено час очікування відповіді API.');
      timeoutError.status = 408;
      throw timeoutError;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || data?.error || 'Помилка API');
    error.status = response.status;
    error.details = data;
    throw error;
  }

  return data;
}

export function getHealth() {
  return apiRequest('/api/health');
}

export function getStats() {
  return apiRequest('/api/stats');
}

export function getTasks({ status = '', priority = '', search = '' } = {}) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (priority) params.set('priority', priority);
  if (search) params.set('q', search);
  const query = params.toString();
  return apiRequest('/api/tasks' + (query ? '?' + query : ''));
}

export function getTask(id) {
  return apiRequest('/api/tasks/' + encodeURIComponent(id));
}

export function validateTask(task) {
  return apiRequest('/api/tasks/validate', {
    method: 'POST',
    body: JSON.stringify(task),
  });
}
