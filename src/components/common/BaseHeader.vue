<template>
    <div class="d-flex align-items-center mb-3 pb-1">
        <span class="h1 fw-bold mb-0">{{ props.header }}</span>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

const props = defineProps<{
    header: string; 
}>();

</script>