<template>
  <main class="container py-5">
    <h1>Add Book</h1>

    <form @submit.prevent="addBook">
      <div class="mb-3">
        <label for="isbn" class="form-label">ISBN:</label>
        <input id="isbn" v-model="isbn" type="text" class="form-control" required>
      </div>

      <div class="mb-3">
        <label for="name" class="form-label">Name:</label>
        <input id="name" v-model="name" type="text" class="form-control" required>
      </div>

      <button type="submit" class="btn btn-primary">Add Book</button>
    </form>

    <BookList />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'
import BookList from '../components/BookList.vue'
import db from '../firebase/init.js'

const isbn = ref('')
const name = ref('')

const addBook = async () => {
  try {
    const isbnNumber = Number(isbn.value)

    if (isNaN(isbnNumber)) {
      alert('ISBN must be a valid number')
      return
    }

    await addDoc(collection(db, 'books'), {
      isbn: isbnNumber,
      name: name.value
    })

    isbn.value = ''
    name.value = ''
    alert('Book added successfully!')
  } catch (error) {
    console.error('Error adding book: ', error)
  }
}
</script>
