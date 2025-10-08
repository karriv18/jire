import { createRouter, createWebHistory } from "vue-router";
import Login from "@/Pages/LoginPage.vue";
import SignUp from "@/Pages/SignUp.vue";
import TaskPage from "@/Pages/TaskPage.vue";
import DashBoard from "@/Pages/DashBoard.vue";
import CreateTask from "@/Pages/CreateTask.vue";
import TeamsPage from "@/Pages/TeamsPage.vue";
import Projects  from "@/Pages/Projects/IndexPage.vue";

const routes = [
    { path: '/', component: Login },
    { path: '/login', component: Login },
    { path: '/task', component: TaskPage },
    { path: '/signup', component: SignUp },
    { path: '/dashboard', component: DashBoard },
    { path: '/create-task', component: CreateTask },
    { path: '/teams', component: TeamsPage }, 
    { path: '/projects/index', component: Projects}
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;