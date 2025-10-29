<template>
    <div class="navbar bg-light border w-100 rounded">
        <div class="container d-flex flex-row align-items-center justify-content-between flex-fill">
            <!-- <div class="d-flex flex-column justify-content-center align-items-start w-25">
                <p class="navbar-brand">Notification</p>
            </div> -->
            <div class="d-flex flex-column justify-content-center align-items-start w-25">
                <!-- <p class="fw-bold m-0">Sprint Expiration: {{ props.sprint.name }}</p> -->
                <p class="m-0">Expired Sprint -  <span class="fw-bold ">June, 12 2025</span></p>
            </div>
        </div>
        <span
            class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle">
            <span class="visually-hidden">New alerts</span>
        </span>
    </div>
</template>
<script setup lang="ts">
// import { defineProps } from 'vue';

// interface SprintInterface {
//     name: string; 
// }
// const props = defineProps<{
//     sprint: SprintInterface;
// }>();
</script>
<style scoped>
.navbar {
    cursor: pointer;
}
</style>