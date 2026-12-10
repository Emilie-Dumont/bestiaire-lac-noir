import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
// Crée l'application, installe Pinia (store) et le routeur, puis l'accroche sur #app
createApp(App).use(createPinia()).use(router).mount('#app')
