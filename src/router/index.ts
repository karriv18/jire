import { createRouter, createWebHistory } from "vue-router";
import Login from "@/Pages/LoginPage.vue";
import SignUp from "@/Pages/SignUp.vue";
import TaskPage from "@/Pages/TaskPage.vue";

const routes = [
    { path: '/', component: Login },
    { path: '/login', component: Login },
    { path: '/task', component: TaskPage },
    { path: '/signup', component: SignUp }, 
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;