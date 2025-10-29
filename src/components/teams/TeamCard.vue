<template>
    <div class="w-25 team-card" @click="props.onClick">
        <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
                <h6>{{ props.team.name }}</h6>
            </div>
            <div class="card-body">
                <h5 class="card-title">{{ props.team.name }}</h5>
                <p class="card-text">{{ props.team.description }}</p>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

interface TeamInterface {
    name: string;
    description?: string;
}


const props = defineProps<{
    team: TeamInterface;
    onClick: () => void;
}>();


</script>
<style scoped>
.team-card {
    cursor: pointer;
}
</style>