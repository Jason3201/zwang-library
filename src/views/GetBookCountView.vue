<template>
  <main class="container py-5 text-center">
    <section aria-labelledby="book-counter-title">
      <h1 id="book-counter-title">Book Counter</h1>
      <button type="button" class="btn btn-secondary" @click="getBookCount">
        Get Book Count
      </button>
      <p v-if="count !== null">Total number of books: {{ count }}</p>
      <p v-if="error">{{ error }}</p>
    </section>

    <hr class="my-5">

    <section aria-labelledby="isbn-lookup-title">
      <h2 id="isbn-lookup-title">Find Book by ISBN</h2>
      <form class="mx-auto" style="max-width: 24rem" @submit.prevent="findBook">
        <label for="isbn" class="form-label">ISBN:</label>
        <input
          id="isbn"
          v-model.trim="isbn"
          type="text"
          inputmode="numeric"
          class="form-control"
          required
        >
        <button type="submit" class="btn btn-primary mt-3">Find Book</button>
      </form>

      <p v-if="foundBook" class="mt-3">
        Book found: {{ foundBook.name }} - ISBN: {{ foundBook.isbn }}
      </p>
      <p v-if="lookupError" class="mt-3">{{ lookupError }}</p>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const count = ref(null)
const error = ref(null)
const isbn = ref('')
const foundBook = ref(null)
const lookupError = ref(null)

const countBooksUrl = 'https://us-central1-zwang-library.cloudfunctions.net/countBooks'
const findBookByIsbnUrl = 'https://us-central1-zwang-library.cloudfunctions.net/findBookByIsbn'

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

const findBook = async () => {
  foundBook.value = null
  lookupError.value = null

  try {
    const response = await axios.get(findBookByIsbnUrl, {
      params: { isbn: isbn.value }
    })

    foundBook.value = response.data.book
  } catch (requestError) {
    console.error('Error finding book:', requestError)
    lookupError.value = requestError.response?.data?.error || 'Error finding book'
  }
}
</script>
