<template>
    <div class="container">
        <div class="d-flex justify-content-center align-items-center mx-auto form-floating">
            <input 
                type="date" 
                :id="props.id"
                :value="props.modelValue"
                class="d-flex align-items-center justify-content-start form-control bg-transparent shadow-none w-100"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)" 
                @blur="props.blur"
            />
            <label :for="props.id">{{ label }}</label>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{
    id?: string;
    label?: string;
    modelValue: string;
    blur?: () => void;
}>();

const emit = defineEmits<{
    "update:modelvalue": [value: string];
}>();
</script>