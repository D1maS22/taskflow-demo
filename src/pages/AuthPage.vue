<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth.js';

const auth = useAuthStore();
const mode = ref('login');
const email = ref('');
const password = ref('');
const error = ref('');
const busy = ref(false);

async function submit() {
  error.value = '';
  busy.value = true;
  try {
    await auth.authenticate(mode.value, email.value, password.value);
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
    password.value = '';
  }
}
</script>

<template>
  <div class="auth-wrap">
    <f7-block-title>{{ mode === 'login' ? 'Вхід' : 'Реєстрація' }}</f7-block-title>
    <f7-block strong inset>
      <p v-if="auth.notice" role="status" class="auth-notice">{{ auth.notice }}</p>
      <form @submit.prevent="submit">
        <p>
          <label>
            Email
            <input
              v-model="email"
              type="email"
              autocomplete="email"
              required
              maxlength="254"
              placeholder="test-a@example.test"
            />
          </label>
        </p>
        <p>
          <label>
            Пароль (від 12 символів)
            <input
              v-model="password"
              type="password"
              :autocomplete="mode === 'login' ? 'current-password' : 'new-password'"
              required
              minlength="12"
              maxlength="128"
            />
          </label>
        </p>
        <p v-if="error" role="alert" class="auth-error">{{ error }}</p>
        <button class="button button-fill" :disabled="busy" type="submit">
          {{ busy ? 'Зачекайте...' : mode === 'login' ? 'Увійти' : 'Створити акаунт' }}
        </button>
      </form>
      <f7-button
        class="auth-switch"
        :disabled="busy"
        @click="mode = mode === 'login' ? 'register' : 'login'; error = ''"
      >
        {{ mode === 'login' ? 'Реєстрація' : 'Вже маю акаунт' }}
      </f7-button>
    </f7-block>
  </div>
</template>

<style scoped>
.auth-wrap {
  max-width: 520px;
  margin: 24px auto;
}
input {
  display: block;
  width: 100%;
  border: 1px solid #999;
  padding: 9px 10px;
  margin-top: 4px;
  border-radius: 6px;
  box-sizing: border-box;
}
.auth-switch {
  margin-top: 12px;
}
.auth-error {
  color: #dc2626;
  font-weight: 600;
}
.auth-notice {
  padding: 8px 10px;
  border-radius: 6px;
  background: #fef3c7;
  color: #92400e;
}
</style>
