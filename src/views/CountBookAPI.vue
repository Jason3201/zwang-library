<template>
  <div v-if="apiResponse" class="api-response">
    <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const apiResponse = ref(null)
const authorsUrl = new URL('../assets/json/authors.json', import.meta.url).href

const getApiData = async () => {
  try {
    const response = await fetch(authorsUrl)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const authors = await response.json()

    apiResponse.value = {
      success: true,
      data: {
        authorsCount: authors.length,
        totalBooks: authors.reduce((total, author) => total + author.famousWorks.length, 0),
        authors: authors.map((author) => ({
          name: author.name,
          bookCount: author.famousWorks.length,
          books: author.famousWorks
        }))
      },
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    console.error('Error loading authors data:', error)
  }
}

onMounted(() => {
  getApiData()
})
</script>
