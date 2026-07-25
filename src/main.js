import { createApp } from 'vue'
import './firebase/init.js'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'

// import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

const app = createApp(App)

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})
app.use(router)

app.mount('#app')
