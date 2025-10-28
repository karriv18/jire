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
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <BaseInput type="name" v-model="title" placeholder="Title" label="Title" />
                    </div>
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <BaseInput type="name" v-model="name" placeholder="Name" label="Name" />
                    </div>
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <div class="container">
                            <div class="form-floating">
                                <textarea class="form-control" v-model="description" placeholder="Description"
                                    id="floatingTextarea2" style="height: 100px"></textarea>
                                <label for="floatingTextarea2">Description</label>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex flex-colum justify-content-start align-items-start mb-3">
                        <BaseDateInput label="Start Date" v-model="start_date" />
                    </div>
                    <div class="d-flex flex-colum justify-content-start align-items-start mb-3">
                        <BaseDateInput label="End Date" v-model="expiration_date" />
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
import { defineEmits, defineProps, ref, watch } from 'vue';
import BaseInput from '../common/BaseInput.vue';
import BaseDateInput from '../common/BaseDateInput.vue';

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
    confirm: [payload: SprintInterface];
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

const confirm = () => {
    emit("confirm", {
        id: props.item.id ?? 0,
        name: name.value ?? "",
        status: status.value ?? "",
        description: description.value ?? "",
        title: title.value ?? "",
        is_active: is_active.value ?? false,
        start_date: start_date.value.toString() ?? null,
        expiration_date: expiration_date.value.toString() ?? null,
    });
    name.value = "";
    status.value = "";
    description.value = "";
    title.value = "";
    is_active.value = false;
    start_date.value = "";
    expiration_date.value = "";
};

watch(
    () => props.item,
    (newItem) => {
        if (newItem) {
            name.value = newItem.name;
            title.value = newItem.title;
            description.value = newItem.description;
            status.value = newItem.status;
            is_active.value = newItem.is_active;
            start_date.value = newItem.start_date;
            expiration_date.value = newItem.expiration_date;
        }
    },
    { immediate: true }
)
</script>
<style scoped>
.modal {
    background-color: rgba(0, 0, 0, 0.5);
}

.container {
    background-color: rgb(255, 255, 255);
}
</style>