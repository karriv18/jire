<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container mb-3">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Users <span class="text-muted">{{ teamName }}</span> </h5>
                    <button class="btn btn-dark" @click="showModal = true">+ </button>
                </div>
            </div>
            <div class="d-flex flex-wrap gap-2 justify-content-center align-items-center">
                <table class="table table-striped table-bordered ">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Team</th>
                            <th scope="col">Position</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody class="scrollable-content">
                        <tr v-for="(user, index) in listOfUsers" :key="index">
                            <td>{{ index + 1 }}</td>
                            <td>{{ user.name }}</td>
                            <td>{{ user.email }}</td>
                            <td>{{ user.team?.name }}</td>
                            <td>
                                {{ user.position?.name }}
                            </td>
                            <td>
                                <button class="border-0 dropdown-toggle" type="button" data-bs-toggle="dropdown"
                                    aria-expanded="false">
                                </button>
                                <ul class="dropdown-menu">
                                    <li>
                                        <button class="border-0 w-100 bg-transparent">
                                            <a class="dropdown-item" href="#">
                                                <i class="bi bi-trash"></i> Remove
                                            </a>
                                        </button>
                                    </li>
                                    <li>
                                        <button class="border-0 w-100 bg-transparent">
                                            <a class="dropdown-item" href="#">
                                                <i class="bi bi-pencil-square"></i> Modify
                                            </a>
                                        </button>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <UserCreate :show="showModal" header="Add User" @close="hideModal" @confirm="handleConfirm " />
        </div>
    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import api from '@/plugins/api';
import UserCreate from '@/components/users/UserCreate.vue';
const showModal = ref(false);
const route = useRoute();
const teamId = route.params.team_id;
const teamName = route.params.team_name ? '/ ' + route.params.team_name : '';

onMounted(() => {
    fetchUsers();
})

interface TeamInterface {
    id: number;
    name: string;
}

interface PositionInterface {
    id: number;
    name: string;
}
interface UserInterface {
    id: number;
    name: string;
    email: string;
    position?: PositionInterface;
    team?: TeamInterface;
}

let users = ref<UserInterface[]>([]);

const listOfUsers = computed(() => {
    return teamId ? users.value.filter((user: UserInterface) => user.team.id == teamId) : users.value
})

const fetchUsers = async () => {
    await api.get('/employee/index', {})
        .then(response => {
            let res = response.data.employee;
            console.log(res[0].team)
            users.value = res.map((user: UserInterface) => ({
                id: user.id,
                name: user.name,
                email: user.email,
                team: user.team,
                position: user.position
            }))
        })
        .catch(error => {
            console.error(error);
        })
}

const hideModal = () => {
    showModal.value = false;
}
// const showModalModify = (user: UserInterface) => {
//     console.log(user)
// }
const handleConfirm = () => {
    console.log("Hello")
}
</script>
<style scoped>
.scrollable-content {
    max-height: 80vh;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 0.5rem;

}
</style>