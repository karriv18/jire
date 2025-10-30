<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Sprint</h5>
                </div>
            </div>
            <div v-if="!listSprint.length" class="d-flex flex-row align-items-center justify-content-center">
                <p>No Sprint yet.</p>
            </div>
            <div class="scrollable-content p-2">

                <div v-if="listSprint.length > 0"
                    class="bg-white p-2 d-flex flex-wrap gap-2 justify-content-center align-items-center">
                    <SprintCard v-for="sprint in listSprint" :key="sprint.id" :sprint="sprint"
                        @click="getTasksFromSprint(sprint.id), projectId = sprint.id" @edit="handleEditSprint(sprint)"
                        @view="handleViewSprint(sprint)" @delete="handleDeleteSprint(sprint.id)" />
                </div>
            </div>

        </div>
        <UpdateSprint :item="selectedSprint" :show="showUpdateSprint" header="Edit Sprint"
            @confirm="handleConfirmUpdate" @close="handleCloseSprint" />
        <SprintView :item="selectedSprint" :show="showViewSprint" header="View Sprint" @close="hanleCloseSprint" />
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import SprintCard from '@/components/sprint/SprintCard.vue';
import SideBar from '@/components/SideBar.vue';
import api from '@/plugins/api';
import router from '@/router';
import UpdateSprint from '@/components/sprint/UpdateSprint.vue';
import SprintView from '@/components/sprint/SprintView.vue';

interface SprintInterface {
    id?: number;
    status: string;
    description: string;
    title: string;
    is_active: boolean;
    name: string;
    start_date: string;
    expiration_date: string;
}

const projectId = ref(0);

onMounted(() => {
    fetchAllSprint();
})

let sprints = ref<SprintInterface[]>([]);

const showUpdateSprint = ref(false);

const showViewSprint = ref(false);

const selectedSprint = ref<SprintInterface>();

const listSprint = computed(() => {
    return sprints.value;
})

const fetchAllSprint = async () => {
    await api.get('/sprint', {})
        .then(response => {
            let res = response.data;

            sprints.value = res.map((sprint: SprintInterface) => ({
                id: sprint.id,
                name: sprint.name,
                title: sprint.title,
                description: sprint.description,
                isActive: sprint.is_active,
                status: sprint.status.toUpperCase(),
                start_date: sprint.start_date,
                expiration_date: sprint.expiration_date,
            }));
        })
        .catch(error => {
            console.error(error)
        })
}

const getTasksFromSprint = (id: number) => {
    router.push(`/task/${id}`);
}

const handleConfirmUpdate = async (data: SprintInterface) => {
    showUpdateSprint.value = false;

    await api.put(`/sprint/updateSprint/${data?.id}`, {
        description: data.description,
        name: data.name,
        status: data.status,
        title: data.title,
        is_active: data.is_active,
        start_date: data.start_date,
        expiration_date: data.expiration_date,
    })
        .then(response => {
            console.log(response);
        })
        .catch(error => {
            console.error(error)
        })
    fetchAllSprint();
}

const handleEditSprint = (item: SprintInterface) => {
    selectedSprint.value = { ...item };
    showUpdateSprint.value = true;
}

const handleCloseSprint = () => {
    showUpdateSprint.value = false;
}

const handleViewSprint = async (item: SprintInterface) => {
    console.log(item)
    selectedSprint.value = { ...item }
    showViewSprint.value = true;
}

const hanleCloseSprint = async () => {
    showViewSprint.value = false;

}

const handleDeleteSprint = async (id: number) => {

    let isDelete = confirm('Are you sure to delete this sprint? ');
    if (!isDelete) {
        return;
    }

    console.log(isDelete)
    await api.post(`/sprint/deactivateSprint`, {
        id: id,
        is_active: false,
    })
        .then(response => {
            console.log(response);
        })
        .catch(error => {
            console.error(error)
        })

    fetchAllSprint();
}
</script>
<style scoped>
.scrollable-content {
    max-height: 90vh;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 0.5rem;
    border: 1px solid black;
    border-radius: 0.5rem;
}
</style>