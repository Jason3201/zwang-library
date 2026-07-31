<template>
  <main class="container py-5 text-center">
    <h1>Book Counter</h1>
    <button type="button" class="btn btn-secondary" @click="getBookCount">
      Get Book Count
    </button>
    <p v-if="count !== null">Total number of books: {{ count }}</p>
    <p v-if="error">{{ error }}</p>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const count = ref(null)
const error = ref(null)
const countBooksUrl = 'https://us-central1-zwang-library.cloudfunctions.net/countBooks'

const getBookCount = async () => {
  try {
    const response = await axios.get(countBooksUrl)
    count.value = response.data.count
    error.value = null
  } catch (requestError) {
    console.error('Error fetching book count:', requestError)
    error.value = 'error'
    count.value = null
  }
}
</script>
