<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-7 col-lg-5">
        <div class="card shadow-sm">
          <div class="card-body p-4">
            <h1 class="h2 mb-4">Firebase Logout</h1>

            <div v-if="isSignedIn" class="mb-4">
              <p class="mb-1"><strong>Current user:</strong> {{ currentEmail }}</p>
              <p class="mb-0"><strong>Role:</strong> {{ currentRole || 'Member' }}</p>
            </div>

            <div v-else class="alert alert-secondary" role="status">
              No Firebase user is currently signed in.
            </div>

            <div v-if="successMessage" class="alert alert-success" role="status">
              {{ successMessage }}
            </div>

            <div v-if="errorMessage" class="alert alert-danger" role="alert">
              {{ errorMessage }}
            </div>

            <button
              type="button"
              class="btn btn-danger me-2"
              :disabled="!isSignedIn || isSubmitting"
              @click="logout"
            >
              {{ isSubmitting ? 'Logging out...' : 'Log out from Firebase' }}
            </button>

            <RouterLink to="/FireLogin" class="btn btn-outline-primary">
              Firebase Login
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { onUnmounted, ref } from 'vue'
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'

const auth = getAuth()
const currentEmail = ref(auth.currentUser?.email ?? '')
const currentRole = ref(sessionStorage.getItem('firebaseRole') ?? '')
const isSignedIn = ref(Boolean(auth.currentUser))
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const stopWatchingAuth = onAuthStateChanged(auth, (user) => {
  currentEmail.value = user?.email ?? ''
  isSignedIn.value = Boolean(user)
})

onUnmounted(stopWatchingAuth)

const logout = async () => {
  successMessage.value = ''
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    await signOut(auth)
    sessionStorage.removeItem('firebaseRole')
    currentRole.value = ''
    successMessage.value = 'Firebase logout successful. The current user is now null.'
    console.log('Firebase current user after logout:', auth.currentUser)
  } catch (error) {
    errorMessage.value = error.code
    console.error('Firebase logout failed:', error.code)
  } finally {
    isSubmitting.value = false
  }
}
</script>
