<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{
    id?: string;
    label?: string;
    placeholder: string;
    modelValue: string;
    type: string;
}>();

const emit = defineEmits<{
    "update:modelValue": [value: string];
}>();
</script>
<template>
    <div class="container">
        <div class="form-floating mb-3">
            <input 
                :type="props.type" 
                :id="props.id" 
                :placeholder="props.placeholder" 
                :value="props.modelValue"
                class="form-control bg-transparent shadow-none border-bottom border-0 rounded-0 w-10" 
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
            />
            <label :for="props.id">{{ label }}</label>
        </div>
    </div>
</template>
