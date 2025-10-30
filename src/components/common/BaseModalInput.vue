<template>
    <div v-if="show" class="modal fade show d-block" tabindex="-1" role="dialog" @click.self="close">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">{{ props.header }}</h5>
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
                        <BaseInput type="number" v-model="storyPoints" placeholder="Story Points"
                            label="Story Points" />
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
import BaseInput from '@/components/common/BaseInput.vue';

const name = ref("");
const title = ref("");
const storyPoints = ref(0);
const description = ref("");

const props = defineProps<{
    show: boolean;
    header?: string;
    status?: string;
}>();


const emit = defineEmits<{
    close: [];
    confirm: [
        payload: {
            title: string;
            name: string;
            description: string;
            storyPoints: number;
        }
    ];
}>();

const close = () => {
    title.value = "";
    name.value = "";
    description.value = "";
    storyPoints.value = 0;
    emit("close")
};

const confirm = () => {
    emit("confirm", {
        title: title.value,
        name: name.value,
        description: description.value,
        storyPoints: storyPoints.value,
    });
    title.value = "";
    name.value = "";
    description.value = "";
    storyPoints.value = 0;
};


</script>
<style scoped>
.modal {
    background-color: rgba(0, 0, 0, 0.5);
}

.container {
    background-color: rgb(255, 255, 255);
}
</style>