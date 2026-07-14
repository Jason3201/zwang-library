<template>
  <main class="container py-5">
    <div class="row">
      <div class="col-12 col-lg-8 offset-lg-2">
        <header class="text-center mb-4">
          <h1>W5. Library Registration Form</h1>
          <p class="text-secondary mb-0">Let's build some more advanced features into our form.</p>
        </header>

        <form novalidate @submit.prevent="submitForm">
          <div class="row mb-3">
            <div class="col-12 col-md-6 mb-3 mb-md-0">
              <label for="username" class="form-label">Username</label>
              <input
                id="username"
                v-model="formData.username"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': errors.username }"
                :aria-invalid="Boolean(errors.username)"
                aria-describedby="username-error"
                @blur="validateUsername(true)"
                @input="validateUsername(false)"
              >
              <div v-if="errors.username" id="username-error" class="invalid-feedback">
                {{ errors.username }}
              </div>
            </div>

            <div class="col-12 col-md-6">
              <label for="gender" class="form-label">Gender</label>
              <select
                id="gender"
                v-model="formData.gender"
                class="form-select"
                :class="{ 'is-invalid': errors.gender }"
                :aria-invalid="Boolean(errors.gender)"
                aria-describedby="gender-error"
                @blur="validateGender(true)"
                @change="validateGender(true)"
              >
                <option value="">Please select</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
              <div v-if="errors.gender" id="gender-error" class="invalid-feedback">
                {{ errors.gender }}
              </div>
            </div>
          </div>

          <div class="row mb-3">
            <div class="col-12 col-md-6 mb-3 mb-md-0">
              <label for="password" class="form-label">Password</label>
              <input
                id="password"
                v-model="formData.password"
                type="password"
                class="form-control"
                :class="{ 'is-invalid': errors.password }"
                :aria-invalid="Boolean(errors.password)"
                aria-describedby="password-error"
                @blur="validatePassword(true)"
                @input="validatePassword(false)"
              >
              <div v-if="errors.password" id="password-error" class="invalid-feedback">
                {{ errors.password }}
              </div>
            </div>

            <div class="col-12 col-md-6">
              <label for="confirm-password" class="form-label">Confirm password</label>
              <input
                id="confirm-password"
                v-model="formData.confirmPassword"
                type="password"
                class="form-control"
                :class="{ 'is-invalid': errors.confirmPassword }"
                :aria-invalid="Boolean(errors.confirmPassword)"
                aria-describedby="confirm-password-error"
                @blur="validateConfirmPassword(true)"
              >
              <div
                v-if="errors.confirmPassword"
                id="confirm-password-error"
                class="invalid-feedback"
              >
                {{ errors.confirmPassword }}
              </div>
            </div>
          </div>

          <div class="mb-3">
            <div class="form-check">
              <input
                id="isAustralian"
                v-model="formData.isAustralian"
                type="checkbox"
                class="form-check-input"
                :class="{ 'is-invalid': errors.resident }"
                :aria-invalid="Boolean(errors.resident)"
                aria-describedby="resident-error"
                @change="validateResident(true)"
              >
              <label class="form-check-label" for="isAustralian">Australian Resident?</label>
              <div v-if="errors.resident" id="resident-error" class="invalid-feedback">
                {{ errors.resident }}
              </div>
            </div>
          </div>

          <div class="mb-3">
            <label for="reason" class="form-label">Reason for joining</label>
            <textarea
              id="reason"
              v-model="formData.reason"
              class="form-control"
              :class="{ 'is-invalid': errors.reason }"
              rows="3"
              :aria-invalid="Boolean(errors.reason)"
              aria-describedby="reason-feedback"
              @blur="validateReason(true)"
              @input="validateReason(false)"
            ></textarea>
            <div v-if="errors.reason" id="reason-feedback" class="invalid-feedback">
              {{ errors.reason }}
            </div>
            <div v-else-if="reasonHasFriend" id="reason-feedback" class="valid-feedback d-block">
              Great to have a friend
            </div>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
          </div>
        </form>
      </div>
    </div>

    <section v-if="submittedUsers.length" class="mt-5" aria-labelledby="submitted-users-title">
      <h2 id="submitted-users-title" class="h4 mb-3">This is a PrimeVue DataTable.</h2>
      <div class="table-shell">
        <DataTable
          :value="submittedUsers"
          data-key="id"
          striped-rows
          show-gridlines
          table-style="min-width: 50rem"
        >
          <Column field="username" header="Username" />
          <Column field="password" header="Password" />
          <Column header="Australian Resident">
            <template #body="slotProps">
              {{ slotProps.data.isAustralian ? 'Yes' : 'No' }}
            </template>
          </Column>
          <Column field="gender" header="Gender">
            <template #body="slotProps">
              {{ formatGender(slotProps.data.gender) }}
            </template>
          </Column>
          <Column field="reason" header="Reason" />
        </DataTable>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const emptyForm = () => ({
  username: '',
  gender: '',
  password: '',
  confirmPassword: '',
  isAustralian: false,
  reason: ''
})

const emptyErrors = () => ({
  username: null,
  gender: null,
  password: null,
  confirmPassword: null,
  resident: null,
  reason: null
})

const formData = ref(emptyForm())
const errors = ref(emptyErrors())
const submittedUsers = ref([])

const reasonHasFriend = computed(() => /\bfriend\b/i.test(formData.value.reason))

const setValidationError = (field, message, showError) => {
  if (message) {
    if (showError || errors.value[field]) errors.value[field] = message
    return false
  }

  errors.value[field] = null
  return true
}

const validateUsername = (showError) => {
  const message = formData.value.username.trim().length < 3
    ? 'Name must be at least 3 characters.'
    : null
  return setValidationError('username', message, showError)
}

const validateGender = (showError) => {
  const message = formData.value.gender ? null : 'Please select a gender.'
  return setValidationError('gender', message, showError)
}

const validatePassword = (showError) => {
  const password = formData.value.password
  let message = null

  if (password.length < 8) {
    message = 'Password must be at least 8 characters long.'
  } else if (!/[A-Z]/.test(password)) {
    message = 'Password must contain at least one uppercase letter.'
  } else if (!/[a-z]/.test(password)) {
    message = 'Password must contain at least one lowercase letter.'
  } else if (!/\d/.test(password)) {
    message = 'Password must contain at least one number.'
  } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    message = 'Password must contain at least one special character.'
  }

  if (formData.value.confirmPassword) validateConfirmPassword(false)
  return setValidationError('password', message, showError)
}

const validateConfirmPassword = (showError) => {
  let message = null

  if (!formData.value.confirmPassword) {
    message = 'Please confirm your password.'
  } else if (formData.value.password !== formData.value.confirmPassword) {
    message = 'Passwords do not match.'
  }

  return setValidationError('confirmPassword', message, showError)
}

const validateResident = (showError) => {
  const message = formData.value.isAustralian
    ? null
    : 'Please confirm that you are an Australian resident.'
  return setValidationError('resident', message, showError)
}

const validateReason = (showError) => {
  const reasonLength = formData.value.reason.trim().length
  let message = null

  if (reasonLength < 10) {
    message = 'Reason must be at least 10 characters.'
  } else if (reasonLength > 200) {
    message = 'Reason must be 200 characters or fewer.'
  }

  return setValidationError('reason', message, showError)
}

const submitForm = () => {
  const isValid = [
    validateUsername(true),
    validateGender(true),
    validatePassword(true),
    validateConfirmPassword(true),
    validateResident(true),
    validateReason(true)
  ].every(Boolean)

  if (!isValid) return

  submittedUsers.value.push({
    id: Date.now(),
    username: formData.value.username.trim(),
    password: formData.value.password,
    isAustralian: formData.value.isAustralian,
    gender: formData.value.gender,
    reason: formData.value.reason.trim()
  })

  clearForm()
}

const clearForm = () => {
  formData.value = emptyForm()
  errors.value = emptyErrors()
}

const formatGender = (gender) => gender.charAt(0).toUpperCase() + gender.slice(1)
</script>

<style scoped>
h1 {
  font-size: 2rem;
}

.table-shell {
  overflow-x: auto;
}

:deep(.p-datatable) {
  font-size: 0.95rem;
}

@media (max-width: 575.98px) {
  h1 {
    font-size: 1.6rem;
  }
}
</style>
