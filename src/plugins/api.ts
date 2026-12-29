import axios from "axios";
import { useAuthStore } from "@/stores/auth";

const api = axios.create({
    baseURL: process.env.VUE_APP_API_URL,
    withCredentials: true,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((request) => {
    const authStore = useAuthStore();

    const isRefreshRequest = request.url?.includes(
        '/auth/refresh'
    )

    if (!isRefreshRequest && authStore.accessToken) {
        request.headers.Authorization = `Bearer ${authStore.accessToken}`;
    }

    return request;
})

export default api;