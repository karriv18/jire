<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <h5>Task</h5>
                <div class="container bg-white rounded border pt-2">
                    <h6 class="p-0 m-0">Overview</h6>
                    <small class="text-secondary p-0 m-0">Edit or modify all card as you want</small>
                    <div class="d-flex flex-row gap-2 align-items-start justify-content-start">
                        <div class="drop-zone d-flex flex-column rounded shadow-sm p-3 mb-5 rounded"
                            @drop="onDrop($event, 'todo')" @dragover.prevent @dragenter.prevent>
                            <div
                                class="container bg-white rounded d-flex align-items-center justify-content-center border border-dark mb-3">
                                <h6 class="p-0 m-0">To do</h6>
                            </div>
                            <button id="show-modal" @click="showModal = true"
                                class="border-0 bg-white rounded p-0 mb-2">+</button>
                            <div class="scrollable-container">
                                <div class="drag-el card" v-for="item in listToDo" :key="item.id" draggable="true"
                                    @dragstart="startDrag($event, item)">
                                    <TaskCard @viewDetails="showTask" :item="item" />
                                </div>
                            </div>

                        </div>

                        <div class="drop-zone d-flex flex-column rounded shadow-sm p-3 mb-5 rounded"
                            @drop="onDrop($event, 'in_progress')" @dragover.prevent @dragenter.prevent>
                            <div
                                class="container bg-white rounded d-flex align-items-center justify-content-center border border-dark mb-3">
                                <h6 class="p-0 m-0 ">In Progress</h6>
                            </div>
                            <button id="show-modal" @click="showModal = true"
                                class="border-0 bg-white rounded p-0 mb-2">+</button>
                            <div class="scrollable-container">
                                <div class="drag-el card" v-for="item in listInProgress" :key="item.id" draggable="true"
                                    @dragstart="startDrag($event, item)">
                                    <TaskCard @viewDetails="showTask" :item="item" />
                                </div>
                            </div>
                        </div>

                        <div class="drop-zone d-flex flex-column rounded shadow-sm p-3 mb-5 rounded"
                            @drop="onDrop($event, 'done')" @dragover.prevent @dragenter.prevent>
                            <div
                                class="container bg-white rounded d-flex align-items-center justify-content-center border border-dark mb-3">
                                <h6 class="p-0 m-0 ">Done</h6>
                            </div>
                            <button id="show-modal" @click="showModal = true"
                                class="border-0 bg-white rounded p-0 mb-2">+</button>
                            <div class="scrollable-container">
                                <div class="drag-el card" v-for="item in listDone" :key="item.id" draggable="true"
                                    @dragstart="startDrag($event, item)">
                                    <TaskCard @viewDetails="showTask" :item="item" />
                                </div>
                            </div>
                        </div>
                        <BaseModalInput :show="showModal" header="Form Task" @confirm="handleConfirm"
                            @close="handleClose" />
                        <BaseModalUpdate :task="selectedTask" :show="showModalUpdate" header="Update task"
                            @confirm="handleConfirmUpdate" @close="handleCloseUpdate" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import SideBar from '../components/SideBar.vue';
import api from '@/plugins/api';
import { useAuthStore } from '@/stores/auth';
// import router from '@/router';
// import jwtDecode from 'jwt-decode';
import BaseModalInput from '@/components/common/BaseModalInput.vue';
import BaseModalUpdate from '@/components/common/BaseModalUpdate.vue';
import TaskCard from '@/components/tasks/TaskCard.vue';
import { useRoute } from 'vue-router';
onMounted(() => {
    // isValidToken();
    fetchData();
});

interface TaskInterface {
    id: number;
    title?: string;
    status: string;
    name: string;
    storyPoints: number;
    description: string;
    comments?: string;
    user_type?: string;
    employee_id?: number;
}


const authStore = useAuthStore();
const route = useRoute();
const showModal = ref(false);
const showModalUpdate = ref(false);

const sprintId = route.params.sprint_id;
let items = ref<TaskInterface[]>([]);
const selectedTask = ref<TaskInterface | null>(null);

const handleClose = () => {
    showModal.value = false;
}

const handleCloseUpdate = () => {
    showModalUpdate.value = false;
}

const handleConfirmUpdate = async (data: TaskInterface) => {
    showModalUpdate.value = false;
    const employeeId = authStore.getId();

    await api.put(`tasks/updateTask/${data?.id}`, {
        description: data.description,
        name: data.name,
        status: data.status,
        story_points: data.storyPoints,
        employee_id: employeeId,
        title: data.title,
        user_type: 'Admin',
        comments: data.comments,
    })
        .then(response => {
            console.log(response)
        })
        .catch(error => {
            console.error(error)
        })
    await fetchData();

}

const listToDo = computed(() =>
    items.value.filter((item) => item.status === 'todo')
)

const listInProgress = computed(() =>
    items.value.filter((item) => item.status === 'in_progress')
)

const listDone = computed(() =>
    items.value.filter((item) => item.status === 'done')
)

const startDrag = (evt: any, item: TaskInterface) => {
    evt.dataTransfer.dropEffect = 'move'
    evt.dataTransfer.effectAllowed = 'move'
    evt.dataTransfer.setData('itemID', item.id)
}

const onDrop = (evt: any, status: string) => {
    const itemID = evt.dataTransfer.getData('itemID');
    const item = items.value.find((item) => item.id == itemID);

    if (!item) return;

    item.status = status;

    api.post("/tasks/updateStatus", {
        id: item.id,
        status: item.status,
    })
        .then(response => {
            console.log(response);
        })
        .catch(error => {
            console.error(error)
        })
}

// const isValidToken = () => {
//     const token = authStore.token;
//     if (!token) router.push("/");

// }
const showTask = (item: TaskInterface) => {
    showModalUpdate.value = true;
    selectedTask.value = item;
}

const handleConfirm = (data: { title: string; name: string; description: string; storyPoints: number }) => {
    showModal.value = false;

    const employeeId = authStore.getId();
    api.post('/tasks/create', {
        employee_id: employeeId,
        title: data.title,
        name: data.name,
        description: data.description,
        story_points: data.storyPoints,
        status: 'todo',
        user_type: "Admin",
        sprint_id: sprintId,
    })
        .then(response => {
            console.log('Task created successfully, ', response.data);
            fetchData();
        })
        .catch(error => {
            console.error(error)
        })
}

const fetchData = async () => {
    let employeeId = authStore.getId();

    api.post('/tasks/getTasksBySprint', {
        employee_id: employeeId,
        sprint_id: sprintId
    })
        .then(response => {
            let res = response.data.tasks;

            items.value = res.map((task: TaskInterface) => ({
                id: task.id,
                name: task.name,
                title: task.title,
                storyPoints: task.story_points,
                description: task.description,
                status: task.status,
                comments: task.comments
            }));
        })
        .catch(error => {
            error = "Error fetching data: " + error.message;
            console.error("Error fetch data: " + error);
        })
}

</script>
<style scoped>
.drop-zone {
    background-color: #eee;
    margin-bottom: 10px;
    padding: 10px;
    height: 100%;
    width: 25vw;
}

.scrollable-container {
    max-height: 60vh;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 0.5rem;
}
</style>