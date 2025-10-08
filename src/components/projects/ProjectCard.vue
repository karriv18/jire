<template>
    <div class="w-25">
        <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
                <h6>{{ props.header }}</h6>
                <span class="badge bg-secondary">{{ props.status }}</span>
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

const props = defineProps<{
    header: string;
    status: string;
    title: string;
    description: string;
}>();
</script>