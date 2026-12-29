import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from '@/router';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "bootstrap-icons/font/bootstrap-icons.css";
import './assets/css/main.css'
import { useAuthStore } from './stores/auth';

const pinia = createPinia();

const app = createApp(App);

app.use(pinia)

const authStore = useAuthStore(pinia);

async function bootstrap() {
    await authStore.initializeAuth();

    app.use(router);

    await router.isReady();

    app.mount('#app')
}

bootstrap()