<template>
    <div v-if="show" class="modal fade show d-block" tabindex="-1" role="dialog">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">
                        {{ props.header }}
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"
                        @click="close"></button>
                </div>
                <div class="modal-body">
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <BaseInput type="name" v-model="name" placeholder="Name" label="Name" />
                    </div>
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <BaseInput type="email" v-model="email" placeholder="Email" label="Email" />
                    </div>
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <BaseInput type="position" v-model="position" placeholder="Position" label="Position" />
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-dark" data-bs-dismiss="modal"
                        @click="close">Close</button>
                    <button type="button" class="btn btn-dark" @click="confirm">Save changes</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps, defineEmits, ref } from 'vue';
import BaseInput from '../common/BaseInput.vue';

interface UserInterface {
    name: string;
    email: string;
    position: string;
}

const emit = defineEmits<{
    close: [];
    confirm: [];
}>();

const name = ref("");
const email = ref("");
const position = ref("");

const props = defineProps<{
    show: boolean;
    header: string;
    user: UserInterface;
}>();

const close = () => {
    emit("close");
}

const confirm = () => {
    emit("confirm");
}
</script>
<style scoped>
.modal {
    background-color: rgba(0, 0, 0, 0.5);
}

.container {
    background-color: rgb(255, 255, 255);
}
</style>