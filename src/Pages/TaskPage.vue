<script setup>
// import axios from 'axios'
import { ref, computed } from 'vue'
import SideBar from '../components/SideBar.vue';

const items = ref([
    {
        id: 0,
        title: 'Item A',
        list: 1,
        status: 'done'
    },
    {
        id: 1,
        title: 'Item B',
        list: 1,
        status: 'in_progress'
    },
    {
        id: 2,
        title: 'Item C',
        list: 2,
        status: 'todo'
    },
]);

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
}
// export default {
//     name: 'TaskPage',
//     components: {
//         SideBar
//     },
//     props: {},
//     mounted() {
//         // this.fetchData();
//     },
//     computed: {
//         listToDo() {
//             return this.items.filter((item) => item.status === 'todo')
//         },
//         listInProgress() {
//             return this.items.filter((item) => item.status === 'in_progress')
//         },
//         listDone() {
//             return this.items.filter((item) => item.status === 'done')
//         },
//     },
//     methods: {
//         startDrag(evt, item) {
//             evt.dataTransfer.dropEffect = 'move'
//             evt.dataTransfer.effectAllowed = 'move'
//             evt.dataTransfer.setData('itemID', item.id)
//         },
//         onDrop(evt, list) {
//             const itemID = evt.dataTransfer.getData('itemID')
//             const item = this.items.find((item) => item.id == itemID)
//             item.status = list
//         },
//         // fetchData() {
//         //     const apiUrl = "http://localhost:5000/api/task";
//         //     axios.get(apiUrl)
//         //         .then(response => {
//         //             let res = response.data.data;
//         //             console.log(res)
//         //             this.items = res.map((task, index) => ({
//         //                 id: task.id,
//         //                 title: task.description,
//         //                 list: index + 1,
//         //                 status: task.status
//         //             }))
//         //         })
//         //         .catch(error => {
//         //             this.error = "Error fetching data: " + error.message;
//         //             console.error("Error fetching data: " + error);
//         //         })
//         // }
//     },
//     data() {
//         return {
//             items: []
//         }
//     },
// }

</script>
<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="d-flex flex-row gap-2 align-items-start justify-content-start h-100">
            <div class="drop-zone" @drop="onDrop($event, 'todo')" @dragover.prevent @dragenter.prevent>
                <h1 class="header">To do</h1>
                <div class="drag-el" v-for="item in listToDo" :key="item.id" draggable="true"
                    @dragstart="startDrag($event, item)">
                    {{ item.title }}
                </div>
            </div>
            <div class="drop-zone" @drop="onDrop($event, 'in_progress')" @dragover.prevent @dragenter.prevent>
                <h1 class="header">In Progress</h1>
                <div class="drag-el" v-for="item in listInProgress" :key="item.id" draggable="true"
                    @dragstart="startDrag($event, item)">
                    {{ item.title }}
                </div>
            </div>
            <div class="drop-zone" @drop="onDrop($event, 'done')" @dragover.prevent @dragenter.prevent>
                <h1 class="header">Done</h1>
                <div class="drag-el" v-for="item in listDone" :key="item.id" draggable="true"
                    @dragstart="startDrag($event, item)">
                    {{ item.title }}
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.drop-zone {
    background-color: #eee;
    margin-bottom: 10px;
    padding: 10px;
    height: 100%;
    width: 27vw;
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