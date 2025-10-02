<template lang="pug">
    <div class="container">
        <button :class="props.class" @click="props.click">{{ props.text }}</button>
    </div>
</template> 
<script setup lang="ts">
import { defineProps } from 'vue';

const props = defineProps<{
    text: string; 
    class: string;
    click: () => void;
}>();
</script>