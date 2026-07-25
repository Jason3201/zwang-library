<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-7 col-lg-5">
        <div class="card shadow-sm">
          <div class="card-body p-4">
            <h1 class="h2 mb-4">Firebase Sign In</h1>

            <form @submit.prevent="signIn">
              <div class="mb-3">
                <label for="firebase-login-email" class="form-label">Email</label>
                <input
                  id="firebase-login-email"
                  v-model.trim="email"
                  type="email"
                  class="form-control"
                  autocomplete="email"
                  required
                >
              </div>

              <div class="mb-3">
                <label for="firebase-login-password" class="form-label">Password</label>
                <input
                  id="firebase-login-password"
                  v-model="password"
                  type="password"
                  class="form-control"
                  autocomplete="current-password"
                  required
                >
              </div>

              <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
                {{ errorMessage }}
              </div>

              <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                {{ isSubmitting ? 'Signing in...' : 'Sign in via Firebase' }}
              </button>
            </form>

            <div v-if="signedInEmail" class="alert alert-success mt-4 mb-0" role="status">
              <p class="mb-1"><strong>Signed in as:</strong> {{ signedInEmail }}</p>
              <p class="mb-3"><strong>Role:</strong> {{ signedInRole }}</p>
              <RouterLink to="/FireLogout" class="btn btn-outline-success btn-sm">
                Open Firebase Logout
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'

const rolesByEmail = {
  'hd.admin@example.com': 'Admin',
  'hd.member@example.com': 'Member'
}

const auth = getAuth()
const email = ref('')
const password = ref('')
const signedInEmail = ref('')
const signedInRole = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const signIn = async () => {
  errorMessage.value = ''
  signedInEmail.value = ''
  signedInRole.value = ''
  isSubmitting.value = true

  try {
    const data = await signInWithEmailAndPassword(auth, email.value, password.value)
    const userEmail = data.user.email?.toLowerCase() ?? ''
    const role = rolesByEmail[userEmail] ?? 'Member'

    signedInEmail.value = data.user.email ?? ''
    signedInRole.value = role
    sessionStorage.setItem('firebaseRole', role)

    console.log('Firebase Login Successful!')
    console.log(auth.currentUser)
    console.log('Current role:', role)
  } catch (error) {
    errorMessage.value = error.code
    console.error('Firebase sign in failed:', error.code)
  } finally {
    isSubmitting.value = false
  }
}
</script>
