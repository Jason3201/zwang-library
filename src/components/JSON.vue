<script setup>
import { computed, ref } from 'vue'
import authors from '../assets/json/authors.json'
import bookstores from '../assets/json/bookstores.json'

// Activity 2: Get Authors Born After 1850
const modernAuthors = computed(() =>
  authors.filter((author) => author.birthYear > 1850)
)

// Activity 3: Get All Famous Works
const allFamousWorks = computed(() =>
  authors.flatMap((author) => author.famousWorks.map((work) => work.title))
)

// Activity 4: Search author by name
const georgeOrwell = computed(() =>
  authors.find((author) => author.name === 'George Orwell')
)

// Activity 5: Search author by id
const authorWithIdOne = computed(() =>
  authors.find((author) => author.id === 1)
)

// Activity 13: v-if and v-else
const showMessage = ref(false)

// Task 2.2: author-highlight functionality
const highlightedAuthorName = 'George Orwell'

const isHighlightedAuthor = (author) => {
  return author.name === highlightedAuthorName
}

const getAuthorTitle = (author) => {
  return isHighlightedAuthor(author)
    ? 'Highlighted author: George Orwell'
    : `Author: ${author.name}`
}

const getAuthorStyle = (author) => {
  if (isHighlightedAuthor(author)) {
    return {
      backgroundColor: '#fff3cd',
      border: '2px solid #ff9800',
      color: '#8a4b00',
      fontWeight: 'bold'
    }
  }

  return {
    backgroundColor: '#f3f3f3',
    border: '1px solid #dddddd',
    color: '#333333'
  }
}
</script>

<template>
  <main class="container">
    <h1>Working with JSON Arrays</h1>

    <section class="card">
      <h2>Activity 1: Import JSON Files</h2>
      <p>authors.json and bookstores.json have been imported successfully.</p>
      <p>Total authors: {{ authors.length }}</p>
      <p>Total bookstores: {{ bookstores.length }}</p>
    </section>

    <section class="card">
      <h2>Activity 2: Computed Property - Authors Born After 1850</h2>
      <p>This computed property filters authors whose birth year is greater than 1850.</p>
      <p>Number of modern authors: {{ modernAuthors.length }}</p>
    </section>

    <section class="card">
      <h2>Activity 3: Computed Property - All Famous Works</h2>
      <p>This computed property maps all famous works from all authors.</p>
      <p>Number of famous works: {{ allFamousWorks.length }}</p>
    </section>

    <section class="card">
      <h2>Activity 4: Search Author by Name</h2>
      <p v-if="georgeOrwell">
        Found author: {{ georgeOrwell.name }} ({{ georgeOrwell.birthYear }})
      </p>
    </section>

    <section class="card">
      <h2>Activity 5: Search Author by ID</h2>
      <p v-if="authorWithIdOne">
        Author with ID 1: {{ authorWithIdOne.name }} ({{ authorWithIdOne.birthYear }})
      </p>
    </section>

    <section class="card">
      <h2>Activity 6: Iterating through Arrays</h2>
      <p>Author names and birth years:</p>

      <ul>
        <li v-for="author in authors" :key="author.id">
          {{ author.name }} ({{ author.birthYear }})
        </li>
      </ul>
    </section>

    <section class="card">
      <h2>Activity 7: Filtering Arrays</h2>
      <p>Authors born after 1850:</p>

      <ul>
        <li v-for="author in modernAuthors" :key="author.id">
          {{ author.name }} ({{ author.birthYear }})
        </li>
      </ul>
    </section>

    <section class="card">
      <h2>Activity 8: Mapping Arrays</h2>
      <p>Famous works:</p>

      <ul>
        <li v-for="(work, index) in allFamousWorks" :key="index">
          {{ work }}
        </li>
      </ul>
    </section>

    <section class="card">
      <h2>Activity 9: Render Bookstore List</h2>
      <p>Bookstore names and locations:</p>

      <ul>
        <li v-for="store in bookstores" :key="store.id">
          {{ store.name }} - {{ store.location }}
        </li>
      </ul>
    </section>

    <section class="card">
      <h2>Activity 10: Render Books Available in Bookstores</h2>

      <div v-for="store in bookstores" :key="store.id" class="bookstore">
        <h3>{{ store.name }}</h3>
        <ul>
          <li v-for="book in store.availableBooks" :key="book">
            {{ book }}
          </li>
        </ul>
      </div>
    </section>

    <section class="card">
      <h2>Activity 11: Render Authors and Their Famous Works</h2>

      <div v-for="author in authors" :key="author.id" class="author-block">
        <h3>{{ author.name }}</h3>
        <ul>
          <li v-for="work in author.famousWorks" :key="work.title">
            {{ work.title }}
          </li>
        </ul>
      </div>
    </section>

    <section class="card">
      <h2>Activity 12: Summary Information</h2>
      <p>Total authors: {{ authors.length }}</p>
      <p>Total modern authors: {{ modernAuthors.length }}</p>
      <p>Total famous works: {{ allFamousWorks.length }}</p>
      <p>Total bookstores: {{ bookstores.length }}</p>
    </section>

    <section class="card">
      <h2>Activity 13: v-if & v-else</h2>
      <p>Toggle visibility based on a condition.</p>

      <button @click="showMessage = !showMessage">Toggle Message</button>

      <p v-if="showMessage" class="message success">
        ✨ You're a Vue superstar! ✨
      </p>

      <p v-else class="message">
        Click the button to see a message.
      </p>
    </section>

    <section class="card">
      <h2>Task 2.2: Author Highlight Functionality</h2>
      <p>
        The author <strong>George Orwell</strong> is highlighted using attribute,
        class and style bindings.
      </p>

      <ul>
        <li
          v-for="author in authors"
          :key="author.id"
          :title="getAuthorTitle(author)"
          :class="{ highlighted: isHighlightedAuthor(author) }"
          :style="getAuthorStyle(author)"
          class="author-item"
        >
          {{ author.name }} ({{ author.birthYear }})
          <span v-if="isHighlightedAuthor(author)"> - Highlighted Author</span>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
  font-family: Arial, sans-serif;
}

.card {
  margin-bottom: 24px;
  padding: 20px;
  border: 1px solid #dddddd;
  border-radius: 8px;
  background-color: #ffffff;
}

.card h2 {
  margin-top: 0;
}

ul {
  padding-left: 24px;
}

li {
  margin-bottom: 8px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}

.message {
  margin-top: 16px;
  padding: 12px;
  border-radius: 6px;
  background-color: #eeeeee;
}

.success {
  background-color: #e6ffed;
  border: 1px solid #7bd88f;
}

.bookstore,
.author-block {
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f8f8f8;
  border-radius: 6px;
}

.author-item {
  margin-bottom: 10px;
  padding: 12px;
  border-radius: 6px;
  list-style-position: inside;
}

.highlighted {
  font-size: 18px;
  text-decoration: underline;
}
</style>