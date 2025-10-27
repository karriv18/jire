<template>
    <nav class="navbar bg-light border w-100 rounded" @click="props.onClick">
        <div class="container d-flex flex-row align-items-center justify-content-between flex-fill">
            <div class="d-flex flex-column justify-content-center align-items-start w-25">
                <p class="navbar-brand" href="#">{{ props.sprint.title }}</p>
                <div class="d-flex flex-row justify-content-center align-items-center gap-2">
                    <p class="">{{ props.sprint.description }}</p>
                    <p class="badge text-bg-secondary">{{ props.sprint.status }}</p>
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
            <div class="d-flex flex-column align-items-center justify-content-center w-25 flex-fill">
                <div class="d-flex flex-row justify-content-center align-items-start w-full gap-2">
                    <p class="fw-bold">Actions</p>
                </div>
                <div class="d-flex align-items-center justify-content-center align-items-center w-25 gap-2"
                    @click.stop="onEdit">
                    <button class="d-flex flex-row gap-2 border rounded  p-2 bg-warning">
                        <i class="bi bi-pencil-square"></i> Edit
                    </button>
                    <button class="d-flex flex-row gap-2 border rounded p-2 btn btn-primary text-light"
                        @click.stop="onView">
                        <i class="bi bi-eye"></i>
                        View
                    </button>
                    <button class="d-flex flex-row gap-2  p-2 btn btn-outline-danger" @click.stop="onDelete">
                        <i class="bi bi-trash-fill"></i> Delete
                    </button>
                </div>
            </div>

        </div>
    </nav>
</template>
<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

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
    onClick: () => void
}>();

const emit = defineEmits<{
    edit: [sprint: SprintInterface];
    view: [sprint: SprintInterface];
    delete: [sprint: SprintInterface];
}>();

const onEdit = () => emit('edit', props.sprint);
const onView = () => emit('view', props.sprint);
const onDelete = () => emit('delete', props.sprint);

</script>
<style scoped>
nav {
    cursor: pointer;
}
</style>