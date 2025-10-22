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
                    <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                        <div class="container">
                            <div class="form-floating">
                                <textarea class="form-control" v-model="comments" placeholder="Comments" id="comment"
                                    style="height: 100px"></textarea>
                                <label for="comment">Comments</label>
                            </div>
                        </div>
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
import { defineProps, defineEmits, ref, watch } from 'vue';
import BaseInput from '@/components/common/BaseInput.vue';


const props = defineProps<{
    show: boolean;
    header?: string;
    task?: Partial<TaskInterface> | null;
}>();

const name = ref(props.task?.name);
const title = ref(props.task?.title);
const storyPoints = ref(props.task?.storyPoints);
const description = ref(props.task?.description);
const status = ref(props.task?.status);
const user_type = ref(props.task?.user_type);
const employee_id = ref(props.task?.employee_id);
const comments = ref(props.task?.comments);

interface TaskInterface {
    id: number;
    title?: string;
    status: string;
    name: string;
    storyPoints: number;
    description: string;
    comments?: string;
    user_type?: string;
    employee_id?: number;
}

const emit = defineEmits<{
    close: [];
    confirm: [payload: TaskInterface];
}>();

const close = () => emit("close");

const confirm = () => {
    emit("confirm", {
        id: props.task?.id ?? 0,
        name: name.value ?? "",
        description: description.value ?? "",
        status: status.value ?? "",
        title: title.value ?? "",
        user_type: user_type.value ?? "",
        employee_id: employee_id.value ?? 0,
        storyPoints: storyPoints.value ?? 0,
        comments: comments.value ?? "",
    });
};

watch(
    () => props.task,
    (newTask) => {
        if (newTask) {
            name.value = newTask.name;
            title.value = newTask.title;
            storyPoints.value = newTask.storyPoints;
            description.value = newTask.description;
            status.value = newTask.status;
            user_type.value = newTask.user_type;
            employee_id.value = newTask.employee_id;
            comments.value = newTask.comments;
        }
    },
    { immediate: true }
);

</script>
<style scoped>
.modal {
    background-color: rgba(0, 0, 0, 0.5);
}

.container {
    background-color: rgb(255, 255, 255);
}
</style>