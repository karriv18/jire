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
                        <div class="drop-zone d-flex flex-column " @drop="onDrop($event, 'todo')" @dragover.prevent
                            @dragenter.prevent>
                            <h1 class="header">To do</h1>
                            <div class="drag-el" v-for="item in listToDo" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)">
                                <div class="description">
                                    <p>{{ item.name }}</p>
                                    <h6>{{ item.description }}</h6>
                                </div>
                            </div>
                            <div class="flex-1 container">
                                <button id="show-modal" @click="showModal = true" class="border-0">+ Add Task</button>
                            </div>
                        </div>
                        <div class="drop-zone" @drop="onDrop($event, 'in_progress')" @dragover.prevent
                            @dragenter.prevent>
                            <h1 class="header">In Progress</h1>
                            <div class="drag-el" v-for="item in listInProgress" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)">
                                <div class="description">
                                    <p>{{ item.name }}</p>
                                    <h6>{{ item.description }}</h6>
                                </div>
                            </div>
                        </div>
                        <div class="drop-zone" @drop="onDrop($event, 'done')" @dragover.prevent @dragenter.prevent>
                            <h1 class="header">Done</h1>
                            <div class="drag-el" v-for="item in listDone" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)">
                                <div class="description">
                                    <p>{{ item.name }}</p>
                                    <h6>{{ item.description }}</h6>
                                </div>
                            </div>
                        </div>
                        <BaseModalInput :show="showModal" title="Add New Task" @confirm="handleConfirm" />
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import SideBar from '../components/SideBar.vue';
// import { useAuthStore } from '@/stores/auth';
// import api from '@/plugins/api';
// import axios from 'axios';
// import jwtDecode from 'jwt-decode';
// import router from '@/router';
import BaseModalInput from '@/components/common/BaseModalInput.vue';

onMounted(() => {
    // fetchData();
    // isValidToken();
})

let items = ref([]);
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

const startDrag = (evt, item) => {
    evt.dataTransfer.dropEffect = 'move'
    evt.dataTransfer.effectAllowed = 'move'
    evt.dataTransfer.setData('itemID', item.id)
}

const onDrop = (evt, list) => {
    const itemID = evt.dataTransfer.getData('itemID');
    const item = items.value.find((item) => item.id == itemID);
    item.status = list;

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

// const fetchData = async () => {
//     let t0 = axios.defaults.headers.common['Authorization']?.split(' ')[1];

//     let t1 = jwtDecode(t0);
//     api.get(`/tasks/getTaskAllByEmployeeId/${t1.sub}`)
//         .then(response => {
//             let res = response.data.tasks;
//             items.value = res.map((task) => ({
//                 id: task.id,
//                 name: task.name,
//                 description: task.description,
//                 status: task.status
//             }));
//         })
//         .catch(error => {
//             error = "Error fetching data: " + error.message;
//             console.log("Error fetch data: " + error);
//         })
// }


const showModal = ref(false);

const handleConfirm = () => {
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
    background-color: #fff;
    margin-bottom: 10px;
    padding: 5px;
    height: 30%;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>