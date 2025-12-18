import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth";

const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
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