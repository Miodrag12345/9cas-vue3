import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { defineRule } from 'vee-validate'
import { required, min, max } from '@vee-validate/rules'
import App from './App.vue'

defineRule('required', required)
defineRule('min', min)
defineRule('max', max)

createApp(App).use(createPinia()).mount('#app')