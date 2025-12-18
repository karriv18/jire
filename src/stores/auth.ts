import { defineStore } from "pinia";
import { ref } from 'vue';
import api from "@/plugins/api";

interface User {
    id: number;
    name: string;
    email: string
}

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null);
    const id = ref<Number | null>(null);

    const accessToken = ref<string | null>(null);
    const isAuthenticated = ref(false);
    const refToken = ref<string | null>(null);

    let pendingRequest: Array<any> = [];
    let isRefresh: Boolean = false;

    const setUser = (userData: User | null) => {
        user.value = userData;
    }

    const setAccessToken = (authToken: string | null) => {
        if (!authToken) {
            return;
        }
        accessToken.value = authToken;
        isAuthenticated.value = !!authToken;
    }

    const setRefreshToken = (token: string) => { 
        refToken.value = token; 
        isAuthenticated.value = !!token;
    }

    const refreshToken = async () => {
        if (isRefresh) {
            return new Promise(resolve => {
                pendingRequest.push(resolve);
            })
        }

        isRefresh = true;

        try {
            const response = await api.post('/authentication/refresh-token'); 
            setRefreshToken(response.data.accessToken);
            isRefresh = false; 
            pendingRequest.forEach(resolve => resolve());
            pendingRequest = [];

            return response.data.accessToken;
        }
        catch (error) {
            isRefresh = true;
            pendingRequest.forEach(resolve => resolve(Promise.reject(error)));
            pendingRequest = [];

            logout(); 
            throw error;
        }
    }

    const setId = (Id: Number | null) => {
        if (!Id) {
            return;
        }
        id.value = Id;
    }

    const getRefreshToken = () => { 
        refreshToken();
        return refToken.value;
    }

    const logout = () => {
        user.value = null;
        accessToken.value = null;
        isAuthenticated.value = false;
        setAccessToken(null);
        return;
    }

    const getAccessToken = () => {
        return accessToken.value;
    }

    const getUser = () => {
        return user.value;
    }

    const getId = () => {
        return id.value;
    }
    return { user, accessToken, isAuthenticated, setUser, setAccessToken, setRefreshToken, setId, logout, getAccessToken, getRefreshToken, getUser, getId };
});
