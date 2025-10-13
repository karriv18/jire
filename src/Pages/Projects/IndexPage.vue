<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1  p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Projects</h5>
                    <button class="btn btn-dark" @click="addProject">+ </button>
                </div>
                <div class="d-flex flex-row flex-wrap gap-2 justify-content-center align-items-center">
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                    <ProjectCard header="Featured" status="Done" title="Special title treatment"
                        description="With supporting text below as a natural lead-in to additional content." />
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { onMounted } from 'vue';

onMounted(() => {
})

const addProject = () => { 
    console.log("con")
}
</script>