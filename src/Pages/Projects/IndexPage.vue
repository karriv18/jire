<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Projects</h5>
                    <button class="btn btn-dark" @click="showModal = true">+ </button>
                </div>
                <div class="d-flex flex-wrap gap-2 justify-content-center align-items-center">
                    <ProjectCard v-for="project in listProjects" :key="project.id" header="Featured"
                        :status="project.status" :title="project.title" :description="project.description" />
                </div>
            </div>
        </div>
        <!-- <BaseModalInput :show="showModal" title="Add new Project" @confirm="handleConfirm" @close="handleClose" /> -->
    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { computed, onMounted, ref } from 'vue';
import api from '@/plugins/api';
// import BaseModalInput from '@/components/common/BaseModalInput.vue';
interface ProjectInterface {
    id: Number;
    title: string;
    name: string;
    status: string;
    isActive: boolean;
    description: string;
}

onMounted(() => {
    fetchAllProject();
})

const projects = ref<ProjectInterface[]>([]);

const listProjects = computed(() => {

    return projects.value
})

// const handleClose = () => {
//     showModal.value = false;
// }

// const handleConfirm = () => {
//     showModal.value = true;
// }
const showModal = ref(false);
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
                isActive: project.isActive,
                status: project.status.toUpperCase(),
            }))

        })
        .catch(error => {
            console.error(error)
        })
}
</script>