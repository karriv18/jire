import { createRouter, createWebHistory } from "vue-router";
import Login from "@/Pages/LoginPage.vue";
import SignUp from "@/Pages/SignUp.vue";
import TaskPage from "@/Pages/TaskPage.vue";
import DashboardPage from "@/Pages/DashboardPage.vue";
import CreateTask from "@/Pages/CreateTask.vue";
import TeamsPage from "@/Pages/TeamsPage.vue";
import Projects from "@/Pages/Projects/IndexPage.vue";
import Sprint from "@/Pages/Sprint/IndexPage.vue";
import Teams from "@/Pages/Teams/IndexPage.vue";
import Inbox from "@/Pages/Inbox/IndexPage.vue";
import Settings from "@/Pages/Settings/IndexPage.vue";
import Users from "@/Pages/Users/UsersPage.vue";
import Profile from "@/Pages/Profile/ProfilePage.vue"

const routes = [
    { path: '/', component: Login },
    { path: '/login', component: Login },
    { path: '/task/:sprint_id?', component: TaskPage },
    { path: '/signup', component: SignUp },
    { path: '/dashboard', component: DashboardPage },
    { path: '/create-task', component: CreateTask },
    { path: '/teams', component: TeamsPage },
    { path: '/projects/index', component: Projects },
    { path: '/sprint/index', component: Sprint },
    { path: '/teams/index', component: Teams },
    { path: '/inbox/index', component: Inbox },
    { path: '/settings/index', component: Settings },
    { path: '/users/index/:team_id/:team_name?', component: Users },
    { path: '/profile/index', component: Profile }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;
