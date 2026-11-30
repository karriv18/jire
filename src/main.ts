import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from '@/router';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "bootstrap-icons/font/bootstrap-icons.css";
import './plugins/api';
import './assets/css/main.css'
const cors = require('cors');
const pinia = createPinia();

const app = createApp(App);

app.use(cors);
app.use(pinia)
app.use(router)
app.mount('#app')
