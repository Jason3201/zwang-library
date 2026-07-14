<template>
  <main class="container py-5">
    <div class="row">
      <div class="col-12 col-md-8 offset-md-2">
        <h1 class="text-center mb-4">User Information Form</h1>

        <form novalidate @submit.prevent="submitForm">
          <div class="row mb-3">
            <div class="col-12 col-md-6 mb-3 mb-md-0">
              <label for="username" class="form-label">Username</label>
              <input
                id="username"
                type="text"
                v-model="formData.username"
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
              <label for="password" class="form-label">Password</label>
              <input
                id="password"
                type="password"
                v-model="formData.password"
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
          </div>

          <div class="row mb-3">
            <div class="col-12 col-md-6 mb-3 mb-md-0">
              <div class="form-check mt-md-4">
                <input
                  id="isAustralian"
                  type="checkbox"
                  v-model="formData.isAustralian"
                  class="form-check-input"
                  :class="{ 'is-invalid': errors.resident }"
                  :aria-invalid="Boolean(errors.resident)"
                  aria-describedby="resident-error"
                  @change="validateResident(true)"
                >
                <label class="form-check-label" for="isAustralian">
                  Australian Resident?
                </label>
                <div v-if="errors.resident" id="resident-error" class="invalid-feedback">
                  {{ errors.resident }}
                </div>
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

          <div class="mb-3">
            <label for="reason" class="form-label">Reason for joining</label>
            <textarea
              id="reason"
              v-model="formData.reason"
              class="form-control"
              :class="{ 'is-invalid': errors.reason }"
              rows="3"
              :aria-invalid="Boolean(errors.reason)"
              aria-describedby="reason-error"
              @blur="validateReason(true)"
              @input="validateReason(false)"
            ></textarea>
            <div v-if="errors.reason" id="reason-error" class="invalid-feedback">
              {{ errors.reason }}
            </div>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm">
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>

    <section v-if="submittedUsers.length" class="mt-5" aria-labelledby="submitted-users-title">
      <h2 id="submitted-users-title" class="h4 mb-3">Submitted User Information</h2>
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
import { ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const formData = ref({
  username: '',
  password: '',
  isAustralian: false,
  reason: '',
  gender: ''
})

const submittedUsers = ref([])

const errors = ref({
  username: null,
  password: null,
  resident: null,
  gender: null,
  reason: null
})

const validateUsername = (showError) => {
  const username = formData.value.username.trim()

  if (username.length < 3) {
    if (showError || errors.value.username) {
      errors.value.username = 'Name must be at least 3 characters.'
    }
    return false
  }

  errors.value.username = null
  return true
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

  if (message) {
    if (showError || errors.value.password) {
      errors.value.password = message
    }
    return false
  }

  errors.value.password = null
  return true
}

const validateResident = (showError) => {
  if (!formData.value.isAustralian) {
    if (showError || errors.value.resident) {
      errors.value.resident = 'Please confirm that you are an Australian resident.'
    }
    return false
  }

  errors.value.resident = null
  return true
}

const validateGender = (showError) => {
  if (!formData.value.gender) {
    if (showError || errors.value.gender) {
      errors.value.gender = 'Please select a gender.'
    }
    return false
  }

  errors.value.gender = null
  return true
}

const validateReason = (showError) => {
  const reason = formData.value.reason.trim()
  let message = null

  if (reason.length < 10) {
    message = 'Reason must be at least 10 characters.'
  } else if (reason.length > 200) {
    message = 'Reason must be 200 characters or fewer.'
  }

  if (message) {
    if (showError || errors.value.reason) {
      errors.value.reason = message
    }
    return false
  }

  errors.value.reason = null
  return true
}

const submitForm = () => {
  const isValid = [
    validateUsername(true),
    validatePassword(true),
    validateResident(true),
    validateGender(true),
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
  formData.value = {
    username: '',
    password: '',
    isAustralian: false,
    reason: '',
    gender: ''
  }

  errors.value = {
    username: null,
    password: null,
    resident: null,
    gender: null,
    reason: null
  }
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
