import { defineStore } from "pinia";
import { ref } from 'vue'
export const useAuthStore = defineStore('auth', () => {
    const user = ref(null);
    const token = ref(null);
    const isAuthenticated = ref(false);

    const setUser = (userData) => {
        user.value = userData;
    }

    const setToken = (authToken) => {
        token.value = authToken;
        isAuthenticated.value = !!authToken;
    }

    const logout = () => {
        user.value = null;
        token.value = null;
        isAuthenticated.value = false;
    }

    return { user, token, isAuthenticated, setUser, setToken, logout };
})
