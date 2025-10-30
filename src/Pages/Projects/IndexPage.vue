<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Projects</h5>
                    <button class="btn btn-dark" @click="showModal = true">+ </button>
                </div>
                <div v-if="!listProjects.length" class="d-flex flex-row align-items-center justify-content-center">
                    <p>No Projects yet.</p>
                </div>
                <div v-if="listProjects.length > 0"
                    class="d-flex flex-wrap gap-2 justify-content-center align-items-center">
                    <ProjectCard v-for="project in listProjects" :key="project.id" header="Featured"
                        :status="project.status" :title="project.title" :description="project.description"
                        @click="showSprintModal = true, projectId = project?.id" />
                </div>
            </div>
        </div>
        <CreateProject :show="showModal" header="Create Project" @confirm="handleConfirm" @close="handleClose" />
        <CreateProject :show="showSprintModal" header="Create Sprint" @confirm="handleConfirmSprint"
            @close="handleCloseSprint" />
    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { computed, onMounted, ref } from 'vue';
import api from '@/plugins/api';
import CreateProject from '@/components/projects/CreateProject.vue';


interface ProjectInterface {
    id?: number;
    status: string;
    description: string;
    title: string;
    is_active: boolean;
    name: string;
    start_date: Date;
    expiration_date: Date;
}


onMounted(() => {
    fetchAllProject();
})

const projects = ref<ProjectInterface[]>([]);

const listProjects = computed(() => {

    return projects.value
})


const showModal = ref(false);
const showSprintModal = ref(false);
const projectId = ref(0);

const fetchAllProject = () => {
    api.get('/project', {
    })
        .then(response => {
            let res = response.data;

            projects.value = res.map((project: ProjectInterface) => ({
                id: project.id,
                name: project.name,
                title: project.title,
                description: project.description,
                isActive: project.is_active,
                status: project.status.toUpperCase(),
            }))

        })
        .catch(error => {
            console.error(error)
        })
}

const handleConfirm = async (data: ProjectInterface) => {
    showModal.value = false;

    await api.post('/project/addProject', {
        name: data.name,
        status: 'todo',
        description: data.description,
        title: data.title,
        is_active: 1,
        start_date: data.start_date,
        expiration_date: data.expiration_date,
    })
        .then(response => {
            console.log(response)
        })
        .catch(error => {
            console.log(error)
        })
    await fetchAllProject();

}

const handleClose = () => {
    showModal.value = false;
}

const handleConfirmSprint = async (data: ProjectInterface) => {
    showSprintModal.value = false;

    api.post('/sprint/addSprint', {
        name: data.name,
        status: 'todo',
        description: data.description,
        title: data.title,
        is_active: 1,
        start_date: data.start_date,
        expiration_date: data.expiration_date,
        project_id: projectId.value
    })
        .then(response => {
            console.log(response);
        })
        .catch(error => {
            console.error(error);
        })
}

const handleCloseSprint = () => {
    showSprintModal.value = false;
}
</script>