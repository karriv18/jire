import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth";

const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
    withCredentials: true,
})

// api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
//     const authStore = useAuthStore();

//     if (authStore.token) {
//         config.headers = config.headers || null;
//         config.headers.Authorization = `Bearer ${authStore.token ? authStore.token : localStorage.getItem("token")}`;
//     }
//     return config;
// })

api.interceptors.response.use(resp => resp, async error => {
    console.log("Hello")
    if (error.response.status === 401) {
        const { status, data } = await api.post('/auth/refresh', {}); 

        if (status === 200) { 
            api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;

            return api(error.config);
        }
    }
    return error;
})
// api.interceptors.response.use(response => response, async (error: AxiosError) => {
//     const authStore = useAuthStore();
//     console.log(error.response && error.response.status === 401);
//     if (error.response && error.response.status === 401) {
//         try {
//             const { status, data } = await api.post('/auth/refresh', {});

//             // const newToken = (response.data as any).access_token;

//             // authStore.setToken(newToken);

//             // if (error.config) {
//             //     error.config.headers = error.config.headers || {};
//             //     error.config.headers.Authorization = `Bearer ${newToken}`;
//             //     return api.request(error.config);
//             // }
//             if (status === 200 && data.token) {
//                 api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;

//                 const originalConfig = error.config as AxiosRequestConfig;

//                 originalConfig.headers = originalConfig.headers || {};
//                 originalConfig.headers['Authorization'] = `Bearer ${data.token}`;

//                 return api(originalConfig);
//             }

//         }
//         catch (refreshError) {
//             authStore.logout();
//         }
//     }
//     return Promise.reject(error);
//     // if (error.response?.status === 401) {
//     //     const { status, data } = await axios.post('/auth/refresh/', {}, { withCredentials: true })

//     //     if (status === 200){ 
//     //         api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`; 
//     //         return api.request(error.config);
//     //     }
//     // }
// })

// api.interceptors.response.use(resp => resp, async error => {

//     if (error.response.status === 401) {
//         const { status, data } = await axios.post('/auth/refresh', {}, {
//             withCredentials: true,
//         });

//         if (status === 200) {
//             axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;

//             return axios(error.config);
//         }
//     }
// })

export default api;