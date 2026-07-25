import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAGQBQiWui3H2TjoCZVpEIfCN080sgSbiU',
  authDomain: 'zwang-library.firebaseapp.com',
  projectId: 'zwang-library',
  storageBucket: 'zwang-library.firebasestorage.app',
  messagingSenderId: '1035044376945',
  appId: '1:1035044376945:web:1790cde0cc80665a1726d0'
}

initializeApp(firebaseConfig)

const db = getFirestore()

export default db
