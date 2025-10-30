<template>
    <div class="navbar bg-light border w-100 rounded border border-black">
        <div class="container d-flex flex-column align-items-start justify-content-between flex-fill">
            <div class="d-flex flex-column justify-content-center align-items-start w-25">
                <p class="navbar-brand m-0"><span class="fw-bold">Notification</span></p>
            </div>
            <div class="d-flex flex-column justify-content-center align-items-start w-100">
                <p class="">Sprint Expiration: {{ props.notification.message }}</p>
            </div>
        </div>
        <BaseButton class="btn btn-dark m-0" text="Mark as read" @click="props.onClick" />
        <span
            class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle">
            <span class="visually-hidden">New alerts</span>
        </span>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';
import BaseButton from '../common/BaseButton.vue';

interface NotificationInterface {
    id: string;
    project_id?: number;
    data: string;
    message?: string;
}

const props = defineProps<{
    notification: NotificationInterface;
    onClick: () => void;
}>();

</script>
<style scoped>
.navbar {
    cursor: pointer;
}
</style>