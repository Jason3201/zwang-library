<template>
  <main class="container py-5">
    <div class="row">
      <div class="col-12 col-sm-10 col-md-6 col-lg-4 offset-sm-1 offset-md-3 offset-lg-4">
        <h1 class="h2 mb-4">Library Member Login</h1>

        <div v-if="route.query.denied" class="alert alert-warning" role="alert">
          Access denied. Sign in to continue to the protected page.
        </div>

        <form novalidate @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label for="login-username" class="form-label">Username</label>
            <input
              id="login-username"
              v-model.trim="username"
              type="text"
              class="form-control"
              autocomplete="username"
            >
          </div>

          <div class="mb-3">
            <label for="login-password" class="form-label">Password</label>
            <input
              id="login-password"
              v-model="password"
              type="password"
              class="form-control"
              autocomplete="current-password"
            >
          </div>

          <div v-if="error" class="alert alert-danger py-2" role="alert">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary">Sign in</button>
        </form>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../state/auth'

const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')

const handleSubmit = () => {
  if (!login(username.value, password.value)) {
    error.value = 'Invalid username or password.'
    return
  }

  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/about'
  router.push(redirect)
}
</script>
