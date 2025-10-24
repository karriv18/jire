<template>
    <nav class="navbar bg-light border w-100 rounded">
        <div class="container">
            <div class="d-flex flex-column justify-content-center align-items-start w-25">
                <h2 class="navbar-brand" href="#">{{ props.sprint.title }}</h2>
                <div class="d-flex flex-row justify-content-center align-items-center gap-2">
                    <p class="">{{ props.sprint.description }}</p>
                    <p class="badge text-bg-secondary">{{ props.sprint.status }}</p>
                    <p class="badge text text-danger border border-secondary">Completed</p>
                </div>
            </div>
            <div class="d-flex flex-column justify-content-center align-items-center w-25">
                <p class="fw-bold">Start Date</p>
                <p><i class="bi bi-calendar"></i> {{ props.sprint.start_date }}</p>
            </div>
            <div class="d-flex flex-column justify-content-center align-items-center w-25">
                <p class="fw-bold">Expiration Date</p>
                <p><i class="bi bi-calendar"></i> {{ props.sprint.expiration_date }}</p>
            </div>
            <div class="d-flex align-items-center justify-content-center align-items-center w-25">
                <button class="border-0 p-2 bg-transparent">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button class="border-0 p-2 bg-transparent">
                    <i class="bi bi-eyeglasses"></i>
                </button>
                <button class="border-0 p-2 bg-transparent">
                    <i class="bi bi-trash-fill"></i>
                </button>
            </div>
        </div>
    </nav>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

interface SprintInterface {
    name: string;
    description: string;
    title: string;
    is_active: boolean;
    start_date: string;
    expiration_date: string;
    status: string;
}

const props = defineProps<{
    sprint: SprintInterface;
}>();
</script>
<style scoped></style>