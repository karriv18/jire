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
    const id = ref<Number | null>(null);
    const isAuthenticated = ref(false);

    const setUser = (userData: User | null) => {
        user.value = userData;
    }

    const setToken = (authToken: string | null) => {
        if (!authToken) {
            return;
        }
        token.value = authToken;
        isAuthenticated.value = !!authToken;
        localStorage.setItem("token", authToken);
    }

    const setId = (Id: Number | null) => {
        if (!Id) {
            return;
        }
        id.value = Id;
        localStorage.setItem("id", Id.toString());
    }

    const logout = () => {
        user.value = null;
        token.value = null;
        isAuthenticated.value = false;
        return;
    }

    const getToken = () => {
        return localStorage.getItem("token");
    }

    const getUser = () => {
        return user.value;
    }

    const getId = () => {
        return id.value || localStorage.getItem("id");
    }
    return { user, token, isAuthenticated, setUser, setToken, setId, logout, getToken, getUser, getId };
});
