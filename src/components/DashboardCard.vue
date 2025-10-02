<template>
    <div class="col container shadow-sm bg-white rounded border w-100 h-100 p-2">
        <div class="container d-flex flex-column">
            <h5>{{ props.title }}</h5>
        </div>
        <div class="container">
            <h2>{{ props.value }}</h2>
        </div>
        <div class="container">
            <p>{{ props.description }}</p>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

const props = defineProps<{
    title: string;
    value: string | number;
    description: string;
}>();

</script>