<template>
  <main class="container py-5 text-center">
    <h1>WEATHER APP</h1>

    <div class="input-group mx-auto" style="max-width: 28rem">
      <input
        v-model.trim="city"
        type="text"
        class="form-control"
        placeholder="Enter city name"
      >
      <button type="button" class="btn btn-secondary" @click="searchByCity">
        Search
      </button>
    </div>

    <section v-if="weatherData" class="mt-4">
      <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
      <img :src="iconUrl" alt="Weather Icon">
      <p>{{ temperature }} °C</p>
      <span>{{ weatherData.weather[0].description }}</span>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import axios from 'axios'

const city = ref('')
const weatherData = ref(null)

const temperature = computed(() => weatherData.value?.main.temp ?? '')

const iconUrl = computed(() => {
  const icon = weatherData.value?.weather[0]?.icon
  return icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : ''
})

const requestWeather = async (params) => {
  try {
    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        ...params,
        appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
        units: 'metric'
      }
    })

    weatherData.value = response.data
  } catch (error) {
    console.error('Error loading weather data:', error)
  }
}

const loadCurrentLocation = () => {
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => requestWeather({ lat: coords.latitude, lon: coords.longitude }),
    (error) => console.error('Error getting current location:', error)
  )
}

const searchByCity = () => {
  if (!city.value) return
  requestWeather({ q: city.value })
}

onMounted(() => {
  loadCurrentLocation()
})
</script>
