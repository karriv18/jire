<template>
    <div class="drop-zone d-flex flex-column rounded shadow-sm p-3 mb-5" @drop="props.drop" @dragover.prevent
        @dragenter.prevent>

    </div>
</template>
<script setup lang="ts">
import { defineProps, defineEmits, ref } from 'vue';

const props = defineProps<{
    drop: () => void;
    header: string;
    click: boolean; 

}>();
</script>