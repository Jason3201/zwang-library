<template>
  <div class="app-shell">
    <header class="border-bottom bg-white">
      <nav class="container py-3" aria-label="Main navigation">
        <ul class="nav nav-pills justify-content-center align-items-center gap-1">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link" active-class="active">Home (Week 5)</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/about" class="nav-link" active-class="active">About</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/addbook" class="nav-link" active-class="active">Add Book</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/GetBookCount" class="nav-link" active-class="active">
              Get Book Count
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/WeatherCheck" class="nav-link" active-class="active">
              Get Weather
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/GetAllBookAPI" class="nav-link" active-class="active">
              GetAllBookAPI
            </RouterLink>
          </li>
          <li v-if="!isAuthenticated" class="nav-item">
            <RouterLink to="/login" class="nav-link" active-class="active">Login</RouterLink>
          </li>
          <li v-else class="nav-item">
            <button type="button" class="nav-link" @click="handleLogout">Logout</button>
          </li>
          <li class="nav-item">
            <RouterLink to="/FireRegister" class="nav-link" active-class="active">
              Firebase Register
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/FireLogin" class="nav-link" active-class="active">
              Firebase Login
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/FireLogout" class="nav-link" active-class="active">
              Firebase Logout
            </RouterLink>
          </li>
        </ul>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isAuthenticated, logout } from './state/auth'

const router = useRouter()

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>

<style>
body {
  min-width: 320px;
  min-height: 100vh;
  background: #ffffff;
  color: #212529;
}

.app-shell {
  min-height: 100vh;
}

.nav-link {
  border: 0;
}
</style>
