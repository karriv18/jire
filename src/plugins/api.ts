import axios, { InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth";

const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
})

api.interceptors.request.use((config: InternalAxiosRequestConfig) => { 
    const authStore = useAuthStore();

    if (authStore.token){ 
        config.headers = config.headers || null;
        config.headers.Authorization = `Bearer ${authStore.token ? authStore.token : localStorage.getItem("token")}`; 
    }
    return config;
})

export default api;