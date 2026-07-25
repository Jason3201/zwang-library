<template>
  <div>
    <h1>Books with ISBN &gt; 1000</h1>
    <ul>
      <li v-for="book in books" :key="book.id">
        <form
          v-if="editingBookId === book.id"
          @submit.prevent="updateBook(book.id)"
        >
          <label :for="`edit-isbn-${book.id}`">ISBN:</label>
          <input
            :id="`edit-isbn-${book.id}`"
            v-model="editIsbn"
            type="text"
            required
          >

          <label :for="`edit-name-${book.id}`">Name:</label>
          <input
            :id="`edit-name-${book.id}`"
            v-model="editName"
            type="text"
            required
          >

          <button type="submit">Update</button>
          <button type="button" @click="cancelEdit">Cancel</button>
        </form>

        <template v-else>
          {{ book.name }} - ISBN: {{ book.isbn }}
          <button type="button" @click="startEdit(book)">Edit</button>
          <button type="button" @click="deleteBook(book.id)">Delete</button>
        </template>
      </li>
    </ul>
  </div>
</template>

<script>
import { onMounted, ref } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore'
import db from '../firebase/init.js'

export default {
  setup() {
    const books = ref([])
    const editingBookId = ref(null)
    const editIsbn = ref('')
    const editName = ref('')

    const fetchBooks = async () => {
      try {
        const q = query(
          collection(db, 'books'),
          where('isbn', '>', 1000),
          orderBy('isbn', 'asc'),
          limit(3)
        )
        const querySnapshot = await getDocs(q)
        const booksArray = []

        querySnapshot.forEach((doc) => {
          booksArray.push({ id: doc.id, ...doc.data() })
        })

        books.value = booksArray
      } catch (error) {
        console.error('Error fetching books: ', error)
      }
    }

    const startEdit = (book) => {
      editingBookId.value = book.id
      editIsbn.value = String(book.isbn)
      editName.value = book.name
    }

    const cancelEdit = () => {
      editingBookId.value = null
      editIsbn.value = ''
      editName.value = ''
    }

    const updateBook = async (bookId) => {
      const isbnNumber = Number(editIsbn.value)

      if (isNaN(isbnNumber)) {
        alert('ISBN must be a valid number')
        return
      }

      try {
        await updateDoc(doc(db, 'books', bookId), {
          isbn: isbnNumber,
          name: editName.value
        })

        cancelEdit()
        await fetchBooks()
        alert('Book updated successfully!')
      } catch (error) {
        console.error('Error updating book: ', error)
      }
    }

    const deleteBook = async (bookId) => {
      try {
        await deleteDoc(doc(db, 'books', bookId))
        await fetchBooks()
        alert('Book deleted successfully!')
      } catch (error) {
        console.error('Error deleting book: ', error)
      }
    }

    onMounted(() => {
      fetchBooks()
    })

    return {
      books,
      editingBookId,
      editIsbn,
      editName,
      startEdit,
      cancelEdit,
      updateBook,
      deleteBook
    }
  }
}
</script>
