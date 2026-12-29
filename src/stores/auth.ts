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
    const id = ref<number | null>(null);

    const accessToken = ref<string | null>(null);
    const isAuthenticated = ref(false);

    let initializationPromise: Promise<boolean> | null = null;
    const isInitializing = ref(true);

    const setUser = (userData: User | null) => {
        user.value = userData;
    }


    const clearAuth = () => {
        user.value = null;
        id.value = null;
        accessToken.value = null;
        isAuthenticated.value = false;
    }

    const initializeAuth = async (): Promise<boolean> => {
        if (initializationPromise) {
            return initializationPromise;
        }

        initializationPromise = (async () => {
            isInitializing.value = true;

            try {
                const response = await api.post('/auth/refresh');

                const responseData = response.data.data ?? response.data;

                setAccessToken(responseData.accessToken);
                setUser(responseData.user);
                setId(responseData.user.id);

                return true;
            }
            catch (error) {
                clearAuth();
                return false;
            } finally {
                isInitializing.value = false;
                initializationPromise = null
            }
        })();

        return initializationPromise;
    }

    const setAccessToken = (authToken: string | null) => {
        accessToken.value = authToken;
        isAuthenticated.value = !!authToken;
    };


    const setId = (userId: number | null) => {
        id.value = userId;
    };


    const logout = () => {
        clearAuth();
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
    return { user, accessToken, isAuthenticated, initializeAuth, setUser, setAccessToken, setId, logout, getAccessToken, getUser, getId };
});
