<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <h5>Projects</h5>
                <div class="d-flex flex-row flex-wrap gap-2 justify-content-center align-items-center">
                    <!-- <div class="w-25">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <h6>Featured</h6>
                            <span class="badge bg-secondary">Done</span>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title">Special title treatment</h5>
                            <p class="card-text">With supporting text below as a natural lead-in to additional content.
                            </p>
                            <a href="#" class="btn btn-primary">Go somewhere</a>
                        </div>
                    </div>
                </div> -->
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
</script>