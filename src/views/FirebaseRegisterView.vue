<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-7 col-lg-5">
        <div class="card shadow-sm">
          <div class="card-body p-4">
            <h1 class="h2 mb-4">Create a Firebase Account</h1>

            <form @submit.prevent="register">
              <div class="mb-3">
                <label for="firebase-register-email" class="form-label">Email</label>
                <input
                  id="firebase-register-email"
                  v-model.trim="email"
                  type="email"
                  class="form-control"
                  autocomplete="email"
                  required
                >
              </div>

              <div class="mb-3">
                <label for="firebase-register-password" class="form-label">Password</label>
                <input
                  id="firebase-register-password"
                  v-model="password"
                  type="password"
                  class="form-control"
                  autocomplete="new-password"
                  minlength="6"
                  required
                >
                <div class="form-text">Use at least 6 characters.</div>
              </div>

              <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
                {{ errorMessage }}
              </div>

              <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                {{ isSubmitting ? 'Registering...' : 'Save to Firebase' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth'

const router = useRouter()
const auth = getAuth()
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const register = async () => {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    console.log('Firebase Register Successful!')
    await router.push('/FireLogin')
  } catch (error) {
    errorMessage.value = error.code
    console.error('Firebase registration failed:', error.code)
  } finally {
    isSubmitting.value = false
  }
}
</script>
