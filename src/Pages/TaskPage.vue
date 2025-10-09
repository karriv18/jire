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
                            <div class="drag-el card" v-for="item in listToDo" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)">
                                <TaskCard :item="item" />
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
                            <div class="drag-el card" v-for="item in listInProgress" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)">
                                <TaskCard :item="item" />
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
                            <div class="drag-el card" v-for="item in listDone" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)">
                                <TaskCard :item="item" />
                            </div>
                        </div>
                        <BaseModalInput :show="showModal" title="Add New Task" @confirm="handleConfirm"
                            @close="handleClose" />
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import SideBar from '../components/SideBar.vue';
// import { useAuthStore } from '@/stores/auth';
import api from '@/plugins/api';
// import axios from 'axios';
import jwtDecode from 'jwt-decode';
// import router from '@/router';
import BaseModalInput from '@/components/common/BaseModalInput.vue';
import TaskCard from '@/components/tasks/TaskCard.vue';
onMounted(() => {
    fetchData();
    // isValidToken();
});

interface TaskInterface {
    id: Number;
    title: String;
    status: String;
    name: String;
    description: String;
    storyPoints: Number;
    days: Number;
    comments?: String;
}

let items = ref<TaskInterface[]>([
    {
        id: 0,
        title: 'Item A',
        status: 'todo',
        name: 'Sample',
        description: 'Maangas',
        storyPoints: 1,
        days: 12,
        comments: 'Nice work'

    },
    {
        id: 1,
        title: 'Item B',
        status: 'todo',
        name: 'Sample',
        description: 'Maangas',
        storyPoints: 1,
        days: 12,
        comments: 'Nice work'
    },
    {
        id: 2,
        title: 'Item C',
        status: 'todo',
        name: 'Sample',
        description: 'Maangas',
        storyPoints: 1,
        days: 12,
        comments: 'Nice work'
    },
]);
// const authStore = useAuthStore();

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

    // api.post("/tasks/updateStatus", {
    //     id: item.id,
    //     status: item.status,
    // })
    //     .then(response => {
    //         console.log(response);
    //     })
    //     .catch(error => {
    //         console.error(error)
    //     })
}

// const isValidToken = () => {
//     const token = authStore.token;
//     if (!token) router.push("/");
// }

const fetchData = async () => {
    let t0 = api.defaults.headers.common['Authorization']?.split(' ')[1];

    let t1 = jwtDecode(t0);
    api.get(`/tasks/getTaskAllByEmployeeId/${t1?.sub}`)
        .then(response => {
            let res = response.data.tasks;
            items.value = res.map((task) => ({
                id: task.id,
                name: task.name,
                description: task.description,
                status: task.status
            }));
        })
        .catch(error => {
            error = "Error fetching data: " + error.message;
            console.log("Error fetch data: " + error);
        })
}


const showModal = ref(false);

const handleConfirm = () => {
    showModal.value = false;
}

const handleClose = () => {
    showModal.value = false;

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

.drag-el {
    /* background-color: #fff;
    margin-bottom: 10px;
    padding: 5px;
    height: 30%;
    display: flex;
    align-items: center;
    justify-content: center; */
}
</style>