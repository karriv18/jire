<template>
    <div class="col container shadow-sm bg-white rounded border w-100 h-100 p-2">
        <div class="container d-flex flex-column">
            <h5>{{ title }}</h5>
        </div>
        <div class="container">
            <h2>{{ value }}</h2>
        </div>
        <div class="container">
            <p>{{ description }}</p>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

defineProps({
    title: {
        type: String,
        required: true,
    },
    value: {
        type: [String, Number],
        required: true,
    },
    description: {
        type: String,
        default: '',
    }
})

</script>