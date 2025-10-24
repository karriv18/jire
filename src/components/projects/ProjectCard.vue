<template>
    <div class="w-25 project-card">
        <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
                <h6>{{ props.header }}</h6>
                <div class="d-flex jsutify-content-between align-items-center gap-2">
                    <span class="badge bg-secondary">{{ props.status }}</span>
                    <button class="border-0 dropdown-toggle" type="button" data-bs-toggle="dropdown"
                        aria-expanded="false">
                    </button>
                    <ul class="dropdown-menu">
                        <li>
                            <button class="border-0 w-100 bg-transparent" @click="props.onClick">
                                <a class="dropdown-item" href="#">
                                    Create sprint
                                </a>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="card-body">
                <h5 class="card-title">{{ props.title }}</h5>
                <p class="card-text">{{ props.description }}</p>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

// interface SprintInterface{ 
//     header: string; 
//     status: string; 
//     title: string; 
//     description: string; 
// }

const props = defineProps<{
    header: string;
    status: string;
    title: string;
    description: string;
    onClick: () => void;
}>();
</script>

<style scoped>
.project-card {
    cursor: pointer;
}
</style>