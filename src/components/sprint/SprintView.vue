<template>
    <div v-if="show" class="modal fade show d-block" tabindex="-1" role="dialog" @click.self="close">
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
                    <div class="d-flex align-items-between justify-content-between">
                        <h6>{{ props.item?.title }}</h6>
                        <p class="badge text-bg-secondary">{{ props.item?.status }}</p>
                    </div>
                    <div class="d-flex align-items-between justify-content-between">
                        <p><i class="bi bi-calendar"></i> Start Date </p>
                        <p class="badge text-bg-primary">{{ props.item?.start_date }}</p>
                    </div>
                    <div class="d-flex align-items-between justify-content-between">
                        <p><i class="bi bi-calendar"></i> Expiration Date </p>
                        <p class="badge text-bg-danger">{{ props.item?.expiration_date }}</p>
                    </div>
                    <div class="d-flex flex-column align-items-start">
                        <p>Description</p>
                        <p class="text text-secondary">{{ props.item?.description }}</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-dark" data-bs-dismiss="modal"
                        @click="close">Close</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps, ref, defineEmits } from 'vue';

interface SprintInterface {
    id?: number;
    status: string;
    description: string;
    title: string;
    is_active: boolean;
    name: string;
    start_date: string;
    expiration_date: string;
}

const emit = defineEmits<{
    close: [];
}>();

const props = defineProps<{
    show: boolean;
    header?: string;
    item: Partial<SprintInterface> | null;
}>();

const name = ref(props.item?.name);
const status = ref(props.item?.status);
const description = ref(props.item?.description);
const title = ref(props.item?.title);
const is_active = ref(props.item?.is_active);
const start_date = ref(props.item?.start_date);
const expiration_date = ref(props.item?.expiration_date);

const close = () => {
    name.value = "";
    status.value = "";
    description.value = "";
    title.value = "";
    is_active.value = false;
    start_date.value = "";
    expiration_date.value = "";
    emit("close");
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