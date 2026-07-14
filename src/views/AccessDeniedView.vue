<template>
  <main class="container py-5">
    <div class="row">
      <div class="col-12 col-md-8 col-lg-6 offset-md-2 offset-lg-3 text-center">
        <p class="text-uppercase text-secondary fw-semibold mb-2">Members only</p>
        <h1 class="mb-3">Access Denied</h1>
        <p class="lead mb-4">You must be logged in to view the About page.</p>
        <RouterLink :to="loginDestination" class="btn btn-primary">Go to Login</RouterLink>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const loginDestination = computed(() => ({
  name: 'Login',
  query: {
    redirect: typeof route.query.redirect === 'string' ? route.query.redirect : '/about',
    denied: 'true'
  }
}))
</script>
