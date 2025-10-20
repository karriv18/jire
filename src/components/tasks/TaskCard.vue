<template>
    <div class="card-body">
        <div class="d-flex flex-row justify-content-between align-items-center">
            <h5 class="card-title">{{ props.item.title }}</h5>
            <p class="card-text">{{ props.item.storyPoints }}</p>
        </div>
        <p class="card-text">{{ props.item.description }}</p>
    </div>
</template>
<script setup lang="ts">
import { onMounted, defineProps } from 'vue';

onMounted(() => {
    
})

interface TaskInterface {
    id: Number;
    title?: String;
    status: String;
    name: String;
    storyPoints: Number;
    description: String;
    days: Number;
    comments?: String;
}
const props = defineProps<{
    item: TaskInterface, 
}>();
</script>
