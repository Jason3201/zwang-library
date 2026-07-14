import { ref } from 'vue'

export const isAuthenticated = ref(false)

const DEMO_USERNAME = 'library'
const DEMO_PASSWORD = 'Library123!'

export const login = (username, password) => {
  const isValid = username === DEMO_USERNAME && password === DEMO_PASSWORD
  isAuthenticated.value = isValid
  return isValid
}

export const logout = () => {
  isAuthenticated.value = false
}
