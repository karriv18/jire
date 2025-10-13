import { defineStore } from "pinia";
import { ref } from 'vue';

interface User {
    id: number;
    name: string;
    email: string
}

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null);
    const token = ref<string | null>(null);
    const isAuthenticated = ref(false);

    const setUser = (userData: User | null) => {
        user.value = userData;
    }

    const setToken = (authToken: string | null) => {
        token.value = authToken;
        isAuthenticated.value = !!authToken;

        if (!authToken) {
            return;
        }
        localStorage.setItem("token", authToken);
    }

    const logout = () => {
        user.value = null;
        token.value = null;
        isAuthenticated.value = false;
    }

    return { user, token, isAuthenticated, setUser, setToken, logout };
})
