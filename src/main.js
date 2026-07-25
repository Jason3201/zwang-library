import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import { initializeApp } from 'firebase/app'

// import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

const app = createApp(App)

const firebaseConfig = {
  apiKey: 'AIzaSyAGQBQiWui3H2TjoCZVpEIfCN080sgSbiU',
  authDomain: 'zwang-library.firebaseapp.com',
  projectId: 'zwang-library',
  storageBucket: 'zwang-library.firebasestorage.app',
  messagingSenderId: '1035044376945',
  appId: '1:1035044376945:web:1790cde0cc80665a1726d0'
}

initializeApp(firebaseConfig)

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})
app.use(router)

app.mount('#app')
