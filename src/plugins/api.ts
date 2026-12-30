import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth";

const api = axios.create({
    baseURL: '',//import.meta.env.VUE_APP_API_URL,
    withCredentials: true,
})

api.interceptors.request.use((request: InternalAxiosRequestConfig): InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig> => {
    const authStore = useAuthStore();
    request.headers.Authorization = authStore.accessToken;
    return request;
}, (error) => {
    return Promise.reject(error);
})

export default api;