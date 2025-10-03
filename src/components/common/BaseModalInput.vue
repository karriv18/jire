<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{
    show: boolean;
    title?: string;
}>();


const emit = defineEmits<{
    close: [];
    confirm: [];
}>();

const close = () => emit("close");

const confirm = () => emit("confirm");

</script>
<template>
    <div v-if="show" class="modal fade show d-block" tabindex="-1" role="dialog" @click.self="close">
        <div class="container">
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-header">
                    <h5 class="modal-title">{{ props.title }}</h5>
                    <button type="button" class="btn-close" aria-label="Close" @click="close"></button>
                </div>
                <div class="modal-body">
                    <slot></slot>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" @click="confirm">
                        Close
                    </button>
                    <button type="button" class="btn btn-primary" @click="confirm">
                        Confirm
                    </button>
                </div>
            </div>
        </div>

    </div>
</template>
<style scoped>
.modal {
    background-color: rgba(0, 0, 0, 0.5);
}
.container {
    background-color: rgb(255,255, 255);
}
</style>