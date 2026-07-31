const { onRequest } = require('firebase-functions/v2/https')
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')
const cors = require('cors')({ origin: true })

initializeApp()

const db = getFirestore()

exports.countBooks = onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const booksCollection = db.collection('books')
      const snapshot = await booksCollection.get()
      const count = snapshot.size

      res.status(200).send({ count })
    } catch (error) {
      console.error('Error counting books:', error.message)
      res.status(500).send('Error counting books')
    }
  })
})

exports.findBookByIsbn = onRequest((req, res) => {
  cors(req, res, async () => {
    const rawIsbn = typeof req.query.isbn === 'string'
      ? req.query.isbn.trim()
      : ''

    if (!/^\d+$/.test(rawIsbn)) {
      res.status(400).send({ error: 'A valid ISBN is required' })
      return
    }

    const isbn = Number(rawIsbn)

    if (!Number.isSafeInteger(isbn) || isbn <= 0) {
      res.status(400).send({ error: 'A valid ISBN is required' })
      return
    }

    try {
      const snapshot = await db
        .collection('books')
        .where('isbn', '==', isbn)
        .limit(1)
        .get()

      if (snapshot.empty) {
        res.status(404).send({ error: 'Book not found' })
        return
      }

      const book = snapshot.docs[0].data()

      res.status(200).send({
        book: {
          name: book.name,
          isbn: book.isbn
        }
      })
    } catch (error) {
      console.error('Error finding book:', error.message)
      res.status(500).send({ error: 'Error finding book' })
    }
  })
})
